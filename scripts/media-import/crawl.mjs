// Phase 1 (v2): list media from the Wix site pages and the Railway static site. No downloads.
import { writeFileSync } from "node:fs";

const out = process.argv[2];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
const WIX = "https://www.bellviewhotelboutique.com";
const wixPages = ["/", "/lacappellarestaurant", "/bellview-gallery", "/gallery", "/bellview-private-dinner", "/events", "/giftcertificate", "/customerservice"];
const RAIL = "https://bellview-production.up.railway.app";
const railFiles = ["/", "/css/style.css", "/js/main.js"];

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/\\u002F/gi, "/").replace(/\\\//g, "/").replace(/%7E/gi, "~").replace(/%2C/gi, ",");

const wix = new Map(); // id -> { id, ext, pages:Set, alts:Set, w, h, seenWidths:Set }
const rail = new Map(); // path -> { url, pages:Set }
const pdfs = new Set();
const videos = new Set();
const pageStatus = {};

function addWix(id, page, { alt, w, h, seenW } = {}) {
  const e = wix.get(id) ?? { id, pages: new Set(), alts: new Set(), w: 0, h: 0, seenWidths: new Set() };
  e.pages.add(page);
  if (alt && alt.trim()) e.alts.add(alt.trim().slice(0, 100));
  if (w && w > e.w) { e.w = w; e.h = h ?? 0; }
  if (seenW) e.seenWidths.add(seenW);
  wix.set(id, e);
}

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "en" } });
  return { status: res.status, text: await res.text() };
}

for (const p of wixPages) {
  let r;
  try { r = await get(WIX + p); } catch (e) { pageStatus[WIX + p] = `ERR ${e.message}`; continue; }
  pageStatus[WIX + p] = `${r.status} ${r.text.length}b`;
  const html = decode(r.text);
  const page = p;
  // Full media URLs, with optional transform: /media/<id>[/v1/<op>/<params>/<name>]
  for (const m of html.matchAll(/static\.wixstatic\.com\/media\/([0-9a-z]+_[0-9a-f]+~mv2[^/"'\s?)\\]*\.(?:jpg|jpeg|png|webp|gif))(?:\/v1\/(\w+)\/([^/"'\s]+))?/gi)) {
    const seenW = m[3]?.match(/w_(\d+)/)?.[1];
    addWix(m[1], page, { seenW: seenW ? Number(seenW) : undefined });
  }
  // JSON image descriptors: "uri":"<id>", "width":N, "height":N, "alt"/"title"/"name"
  for (const m of html.matchAll(/\{[^{}]{0,600}?"uri":"([0-9a-z]+_[0-9a-f]+~mv2[^"]*?\.(?:jpg|jpeg|png|webp|gif))"[^{}]{0,600}?\}/gi)) {
    const o = m[0];
    addWix(m[1], page, {
      w: Number(o.match(/"width":(\d+)/)?.[1] ?? 0),
      h: Number(o.match(/"height":(\d+)/)?.[1] ?? 0),
      alt: o.match(/"alt":"([^"]+)"/)?.[1] ?? o.match(/"title":"([^"]+)"/)?.[1] ?? o.match(/"name":"([^"]+)"/)?.[1],
    });
  }
  // <img alt> pairs
  for (const m of html.matchAll(/<img[^>]*>/g)) {
    const tag = m[0];
    const id = tag.match(/media\/([0-9a-z]+_[0-9a-f]+~mv2[^/"'\s]*?\.(?:jpg|jpeg|png|webp|gif))/i)?.[1];
    const alt = tag.match(/alt="([^"]*)"/)?.[1];
    if (id) addWix(id, page, { alt });
  }
  for (const m of html.matchAll(/https:\/\/video\.wixstatic\.com\/video\/[^"'\s)\\]+/g)) videos.add(`wix:${m[0]}`);
  for (const m of html.matchAll(/"videoId":"([^"]+)"/g)) videos.add(`wix-id:${m[1]}`);
  for (const m of html.matchAll(/https?:\/\/[^"'\s]+\.pdf/g)) pdfs.add(m[0]);
}

for (const f of railFiles) {
  let r;
  try { r = await get(RAIL + f); } catch (e) { pageStatus[RAIL + f] = `ERR ${e.message}`; continue; }
  pageStatus[RAIL + f] = `${r.status} ${r.text.length}b`;
  for (const m of r.text.matchAll(/(?:\.\.\/|\/)?((?:img|video|images|media)\/[A-Za-z0-9_\-./]+\.(?:jpg|jpeg|png|webp|gif|mp4|webm|mov))/g)) {
    const path = m[1].replace(/^\.\.\//, "");
    const e = rail.get(path) ?? { url: `${RAIL}/${path}`, pages: new Set() };
    e.pages.add(f);
    rail.set(path, e);
  }
  for (const m of r.text.matchAll(/https?:\/\/[^"'\s)]+\.pdf/g)) pdfs.add(m[0]);
  // Context around each PDF link (to learn which menu it is)
  for (const m of r.text.matchAll(/<a[^>]+href="([^"]+\.pdf)"[^>]*>([\s\S]{0,160}?)<\/a>/g)) pdfs.add(`${m[1]} :: ${m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()}`);
}

const result = {
  pageStatus,
  wix: [...wix.values()].map((e) => ({ ...e, pages: [...e.pages], alts: [...e.alts], seenWidths: [...e.seenWidths].sort((a, b) => b - a) })),
  rail: [...rail.entries()].map(([path, e]) => ({ path, url: e.url, pages: [...e.pages] })),
  pdfs: [...pdfs],
  videos: [...videos],
};
writeFileSync(out, JSON.stringify(result, null, 1));
console.log(JSON.stringify(pageStatus, null, 1));
console.log(`wix images: ${result.wix.length} | railway media: ${result.rail.length} | pdfs: ${result.pdfs.length} | videos: ${result.videos.length}`);
