// Phase 2: download originals into an empty staging dir. Usage: node download.mjs crawl2.json <stagingDir>
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const [, , crawlFile, dir] = process.argv;
if (existsSync(dir) && readdirSync(dir).length) throw new Error("staging dir not empty");
mkdirSync(join(dir, "wix"), { recursive: true });
mkdirSync(join(dir, "rail"), { recursive: true });
const r = JSON.parse(readFileSync(crawlFile, "utf8"));
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 Safari/537.36";
const OK_TYPES = /^(image\/(jpeg|png|webp|gif)|video\/mp4)$/;
const log = [];

async function dl(url, file) {
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    const type = (res.headers.get("content-type") || "").split(";")[0];
    if (!res.ok || !OK_TYPES.test(type)) return log.push({ url, file, status: res.status, type, ok: false });
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(file, buf);
    log.push({ url, file, status: res.status, type, bytes: buf.length, ok: true });
  } catch (e) {
    log.push({ url, file, ok: false, error: e.message });
  }
}

// Skip tiny UI icons (social glyphs, logos of third parties) — seen only <= 350 px wide and PNG.
const tasks = [];
for (const w of r.wix) {
  const maxSeen = w.seenWidths[0] ?? 0;
  if (/\.png$/.test(w.id) && maxSeen > 0 && maxSeen <= 350 && !/michelin|crest/i.test(w.alts.join(" "))) continue;
  const safe = w.id.replace(/[^A-Za-z0-9_.~-]/g, "_").replace(/~/g, "-");
  tasks.push([`https://static.wixstatic.com/media/${w.id}`, join(dir, "wix", safe)]);
}
for (const x of r.rail) tasks.push([x.url, join(dir, "rail", x.path.replace(/\//g, "__"))]);

for (let i = 0; i < tasks.length; i += 6) await Promise.all(tasks.slice(i, i + 6).map(([u, f]) => dl(u, f)));
writeFileSync(join(dir, "..", "download-log.json"), JSON.stringify(log, null, 1));
console.log(`ok ${log.filter((l) => l.ok).length} / ${log.length}`);
for (const l of log.filter((l) => !l.ok)) console.log("FAIL", l.status, l.type, l.url, l.error ?? "");
