import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const webpPath = path.join(root, "assets", "images", "sreya-hero-v2.webp");
const pngPath = path.join(root, "assets", "images", "sreya-hero-v2.png");

function verifyDecodedPortrait(filePath) {
  const probe = spawnSync(
    "ffprobe",
    ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,pix_fmt", "-of", "json", filePath],
    { encoding: "utf8" }
  );
  assert.equal(probe.status, 0, probe.stderr || "ffprobe could not decode portrait");
  const [stream] = JSON.parse(probe.stdout).streams;
  assert.deepEqual([stream.width, stream.height], [1200, 1600]);
  assert.match(stream.pix_fmt, /a/, "decoded portrait must expose an alpha channel");

  const decoded = spawnSync(
    "python",
    [
      "-c",
      "from PIL import Image, ImageFilter; import sys; image=Image.open(sys.argv[1]).convert('RGBA'); alpha=image.getchannel('A'); transparent=alpha.point(lambda a: 255 if a==0 else 0); boundary=transparent.filter(ImageFilter.MaxFilter(15)); corners=[image.getpixel(point)[3] for point in ((0,0),(image.width-1,0),(0,image.height-1),(image.width-1,image.height-1))]; spill=sum(1 for (r,g,b,a),near in zip(image.getdata(),boundary.getdata()) if a>0 and near>0 and g>=r-8 and g>b+12); print(image.width, image.height, *alpha.getextrema(), *corners, spill)",
      filePath
    ],
    { encoding: "utf8" }
  );
  assert.equal(decoded.status, 0, decoded.stderr || "Pillow could not decode portrait");
  const [decodedWidth, decodedHeight, minimum, maximum, ...edgeValues] = decoded.stdout.trim().split(/\s+/).map(Number);
  const cornerAlpha = edgeValues.slice(0, 4);
  const [greenSpillCandidates] = edgeValues.slice(4);
  assert.deepEqual([decodedWidth, decodedHeight], [1200, 1600]);
  assert.equal(minimum, 0, "portrait must contain fully transparent pixels");
  assert.equal(maximum, 255, "portrait must contain fully opaque pixels");
  assert.deepEqual(cornerAlpha, [0, 0, 0, 0], "all portrait corners must be fully transparent");
  assert.equal(greenSpillCandidates, 0, "soft matte must not retain green fringe candidates");
}

function findPublishedHeic(directory) {
  const ignored = new Set([".git", ".superpowers", "tmp"]);
  const matches = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) matches.push(...findPublishedHeic(entryPath));
    if (entry.isFile() && /\.hei[cf]$/i.test(entry.name)) matches.push(entryPath);
  }
  return matches;
}

test("publishes both portrait formats at useful file sizes", () => {
  assert.equal(fs.existsSync(webpPath), true, "sreya-hero-v2.webp must exist");
  assert.equal(fs.existsSync(pngPath), true, "sreya-hero-v2.png must exist");
  assert.ok(fs.statSync(webpPath).size > 30_000, "WebP must contain a real portrait");
  assert.ok(fs.statSync(pngPath).size > 50_000, "PNG must contain a real portrait");
});

test("portrait files have valid WebP and PNG signatures", () => {
  assert.ok(
    fs.existsSync(webpPath) && fs.existsSync(pngPath),
    "portrait assets must exist before signature checks"
  );
  const webp = fs.readFileSync(webpPath);
  const png = fs.readFileSync(pngPath);
  assert.equal(webp.subarray(0, 4).toString("ascii"), "RIFF");
  assert.equal(webp.subarray(8, 12).toString("ascii"), "WEBP");
  assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  const pngColorType = png[25];
  const hasAlpha = [4, 6].includes(pngColorType) || png.includes(Buffer.from("tRNS", "ascii"));
  assert.equal(hasAlpha, true, "PNG must carry transparency");
});

test("both portrait formats decode at 1200 by 1600 with real transparency", () => {
  verifyDecodedPortrait(pngPath);
  verifyDecodedPortrait(webpPath);
});

test("the published workspace does not ship the source HEIC", () => {
  assert.deepEqual(findPublishedHeic(root), []);
});
