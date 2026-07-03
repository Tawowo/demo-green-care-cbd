/**
 * Vérifie que toutes les URLs d'images (IMAGES dans src/lib/data.ts)
 * répondent bien en HTTP 200. Usage : npm run check-images
 */
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/lib/data.ts", import.meta.url), "utf8");
const ids = [...src.matchAll(/u\("([^"]+)"/g)].map((m) => m[1]);
const urls = [...new Set(ids)].map(
  (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=200&q=60`
);

let failures = 0;
for (const url of urls) {
  try {
    const res = await fetch(url, { method: "HEAD" });
    const ok = res.ok;
    if (!ok) failures++;
    console.log(`${ok ? "✅" : "❌"} ${res.status}  ${url.split("/")[3].split("?")[0]}`);
  } catch (e) {
    failures++;
    console.log(`❌ ERREUR  ${url}  (${e.message})`);
  }
}
console.log(failures === 0 ? "\nToutes les images répondent ✅" : `\n${failures} image(s) à remplacer dans src/lib/data.ts ❌`);
process.exit(failures === 0 ? 0 : 1);
