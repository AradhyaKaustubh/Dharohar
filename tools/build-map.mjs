import fs from 'node:fs';
import { geoConicConformal, geoPath, geoCentroid, geoArea } from 'd3-geo';
import { merge } from 'topojson-client';
import { presimplify, simplify, quantile } from 'topojson-simplify';

const rename = {
  'andaman-and-nicobar-islands': 'andaman-nicobar',
  'dnh-and-dd': 'dadra-nagar-haveli-daman-diu',
  'jammu-and-kashmir': 'jammu-kashmir',
};
const files = fs.readdirSync('topo').filter(f => f.endsWith('.json'));
const feats = [];
for (const f of files) {
  const slug = f.replace('.json', '');
  const id = rename[slug] || slug;
  let topo = JSON.parse(fs.readFileSync('topo/' + f, 'utf8'));
  const key = Object.keys(topo.objects)[0];
  topo = presimplify(topo);
  // small UTs keep their detail, big states get simplified harder
  const q = ['chandigarh', 'delhi', 'puducherry', 'goa', 'dadra-nagar-haveli-daman-diu', 'lakshadweep', 'sikkim', 'tripura'].includes(id) ? 0.02 : 0.25;
  topo = simplify(topo, quantile(topo, q));
  const geom = merge(topo, topo.objects[key].geometries);
  // keep exterior rings only: the holes are slivers between districts, and real enclaves get drawn on top anyway
  let polys = geom.coordinates.map(p => [p[0]]);
  const area = p => geoArea({ type: 'Polygon', coordinates: p });
  const biggest = Math.max(...polys.map(area));
  const islands = ['andaman-nicobar', 'lakshadweep', 'puducherry', 'dadra-nagar-haveli-daman-diu', 'goa'];
  if (!islands.includes(id)) polys = polys.filter(p => area(p) > biggest * 0.004);
  feats.push({ type: 'Feature', id, properties: {}, geometry: { type: 'MultiPolygon', coordinates: polys } });
}
const fc = { type: 'FeatureCollection', features: feats };
const W = 1000, H = 1100;
const proj = geoConicConformal().parallels([12, 30]).rotate([-82, 0]).fitExtent([[20, 20], [W - 20, H - 20]], fc);
const path = geoPath(proj).digits(1);
const out = {};
for (const ft of feats) {
  const c = proj(geoCentroid(ft));
  const [[x0, y0], [x1, y1]] = path.bounds(ft);
  // pin = centre of the largest piece, so split territories like Puducherry get a sensible marker
  const polys = ft.geometry.coordinates.map(p => ({ type: 'Polygon', coordinates: p }));
  polys.sort((a, b) => geoArea(b) - geoArea(a));
  const p = proj(geoCentroid(polys[0]));
  out[ft.id] = { d: path(ft), c: [Math.round(c[0]), Math.round(c[1])], p: [Math.round(p[0]), Math.round(p[1])], b: [x0, y0, x1, y1].map(Math.round) };
}
const js = `window.DH = window.DH || {};\nDH.map = ${JSON.stringify({ w: W, h: H, states: out })};\n`;
fs.writeFileSync('../assets/js/data/map.js', js);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 0 ${H} ${H}" width="${H}" height="${H}"><rect width="100%" height="100%" fill="#fff"/>` +
  Object.entries(out).map(([id, s]) => `<path d="${s.d}" fill="#c9cfe0" stroke="#1d2547" stroke-width="1"/>`).join('') + '</svg>';
fs.writeFileSync('preview.svg', svg);
console.log(feats.length, 'states', (js.length / 1024).toFixed(1) + 'KB');
