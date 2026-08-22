// Fetches matching food photos via the Openverse API (CC-licensed images).
// Usage: node scripts/fetch-menu-images.mjs
import { mkdir, writeFile } from "node:fs/promises";

const OUT_DIR = "public/images/menu";
const UA = "KarachiNaseebBiryaniSiteBuilder/1.0";

// slug -> ordered search queries (first successful jpeg wins)
const WANT = {
  "chicken-biryani": ["chicken biryani", "biryani"],
  "beef-biryani": ["beef biryani", "biryani"],
  "masala-biryani": ["hyderabadi biryani", "biryani"],
  "egg-biryani": ["egg biryani", "biryani"],
  "chicken-pulao": ["chicken pulao", "pulao"],
  "beef-pulao": ["beef pulao", "pulao"],
  "yakhni-pulao": ["yakhni pulao", "pulao rice"],
  raita: ["raita yogurt", "raita"],
  salad: ["kachumber salad", "kachumber", "indian salad"],
  chutney: ["green chutney", "coriander chutney", "mint chutney"],
  aloo: ["bombay potatoes", "aloo masala", "potato curry"],
  coke: ["coca-cola bottle", "coca cola"],
  sprite: ["sprite bottle drink", "sprite soft drink"],
  water: ["bottled water bottle"],
};

async function search(query) {
  const url =
    "https://api.openverse.org/v1/images/?page_size=12&extension=jpg&q=" +
    encodeURIComponent(query);
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`search HTTP ${res.status}`);
  const data = await res.json();
  return (data?.results ?? [])
    .filter((r) => r.url && (!r.width || r.width >= 500))
    .sort((a, b) => (b.width ?? 0) - (a.width ?? 0));
}

async function download(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get("content-type") ?? "";
  if (!type.startsWith("image/")) throw new Error(`not image (${type})`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 15000) throw new Error("too small");
  return buf;
}

await mkdir(OUT_DIR, { recursive: true });

for (const [slug, queries] of Object.entries(WANT)) {
  let ok = false;
  for (const q of queries) {
    try {
      const results = await search(q);
      for (const r of results.slice(0, 5)) {
        try {
          const buf = await download(r.url);
          await writeFile(`${OUT_DIR}/${slug}.jpg`, buf);
          console.log(
            `OK   ${slug}.jpg  ("${q}")  ${(buf.length / 1024).toFixed(0)} KB  ${r.foreign_landing_url ?? ""}`
          );
          ok = true;
          break;
        } catch (e) {
          console.log(`skip ${slug}: ${e.message}`);
        }
      }
    } catch (e) {
      console.log(`err  ${slug} query "${q}": ${e.message}`);
    }
    if (ok) break;
  }
  if (!ok) console.log(`FAIL ${slug} — no image found`);
  await new Promise((r) => setTimeout(r, 250));
}
console.log("done");
