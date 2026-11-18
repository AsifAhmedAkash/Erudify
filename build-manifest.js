// Run: node build-manifest.js   (after adding or removing paper folders)
// Scans papers/<chapter>/<topic>/<paper folder>/ for qp.* and ms.* images
// and writes papers/manifest.json, which the website reads.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, 'papers'), out = {};
const dirs = d => fs.readdirSync(d, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
const img = (d, base) => fs.readdirSync(d).find(f => new RegExp(`^${base}\\.(png|jpe?g|webp)$`, 'i').test(f));
for (const ch of dirs(root)) {
  out[ch] = {};
  for (const topic of dirs(path.join(root, ch))) {
    const list = [];
    for (const name of dirs(path.join(root, ch, topic))) {
      const d = path.join(root, ch, topic, name), qp = img(d, 'qp'), ms = img(d, 'ms');
      if (!qp) { console.warn('skipped (no qp image):', d); continue; }
      list.push({ name, qp, ms: ms || null });
    }
    list.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    out[ch][topic] = list;
  }
}
fs.writeFileSync(path.join(root, 'manifest.json'), JSON.stringify(out, null, 2));
console.log('manifest.json written');
