/* About page: live counts from the data, and a credit line for every photo used. */
(function () {
  const { $, $$, esc } = DH;
  DH.ready(() => {
    const all = DH.places();
    const n = { states: (DH.states || []).length, sites: (DH.sites || []).length, asi: (DH.asi || []).length, mon: (DH.monuments || []).length, dest: all.length, cities: all.length, spots: all.reduce((k, c) => k + c.attractions.length + (c.dayTrips || []).length, 0).toLocaleString("en-IN") };
    $$("[data-n]").forEach((el) => n[el.dataset.n] && (el.textContent = n[el.dataset.n]));
    const items = [
      ...Object.entries(DH.credits || {}).map(([k, c]) => ({ title: c.title, artist: c.artist, license: c.license, page: c.page })),
      ...[...(DH.asi || []), ...(DH.monuments || [])].filter((a) => a.credit).map((a) => ({ title: a.name, artist: a.credit.artist, license: a.credit.license, page: a.credit.page })),
    ];
    const seen = new Set();
    $("#photo-credits").innerHTML = items
      .filter((c) => c.page && !seen.has(c.page) && seen.add(c.page))
      .sort((a, b) => a.title.localeCompare(b.title))
      .map((c) => `<li><a href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.title)}</a>, ${esc(c.artist || "unknown author")}, ${esc(c.license || "see file page")}</li>`)
      .join("");
  });
})();
