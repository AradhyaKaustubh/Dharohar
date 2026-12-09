"""Merge the per-region city files in assets/js/data/cities/ into one assets/js/data/cities.js."""
import glob, os, subprocess, json
here = os.path.dirname(os.path.abspath(__file__))
data = os.path.join(here, "..", "assets", "js", "data")
parts = sorted(glob.glob(os.path.join(data, "cities", "*.js")))
body = "window.DH = window.DH || {};\nDH.cities = DH.cities || [];\n" + "\n".join(open(p).read() for p in parts)
open(os.path.join(data, "cities.js"), "w").write(body)
# sanity: load it, drop duplicates of the main destinations, report counts
check = subprocess.run(["node", "-e", """
global.window=global; require('%s'); require('%s');
const dest=new Set(DH.destinations.map(d=>d.id)); const seen=new Set(); const dup=[];
for (const c of DH.cities) { if (dest.has(c.id)||seen.has(c.id)) dup.push(c.id); seen.add(c.id); }
const by={}; DH.cities.forEach(c=>by[c.state]=(by[c.state]||0)+1);
console.log(JSON.stringify({files:%d, cities:DH.cities.length, places:DH.cities.reduce((n,c)=>n+c.attractions.length+(c.dayTrips||[]).length,0), dup, by}));
""" % (os.path.join(data, "destinations.js"), os.path.join(data, "cities.js"), len(parts))], capture_output=True, text=True)
print(check.stdout or check.stderr)
