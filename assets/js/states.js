/* Explore page: every state and union territory, filterable by region and searchable. */
(function () {
  const { $, esc } = DH;

  DH.ready(() => {
    const all = DH.states || [];
    const grid = $("#grid");
    const q = $("#q");
    const count = $("#count");
    const regionsEl = $("#regions");
    let region = DH.qs("r") && DH.regions[DH.qs("r")] ? DH.qs("r") : "all";

    regionsEl.innerHTML =
      `<button class="chip" data-r="all">All</button>` + Object.entries(DH.regions).map(([k, v]) => `<button class="chip" data-r="${k}">${v.name}</button>`).join("");

    // search looks inside food, festivals, arts and places too, so "pashmina" finds Kashmir
    const hay = (s) =>
      [s.name, s.native, s.capital, s.tagline, ...s.languages, ...s.food.map((f) => f.name), ...s.festivals.map((f) => f.name), ...s.arts.map((a) => a.name), ...s.places.map((p) => p.name),
        ...DH.places().filter((c) => c.state === s.id).flatMap((c) => [c.name, ...c.attractions.map((a) => a.name), ...(c.dayTrips || []).map((a) => a.name)])]
        .join(" ")
        .toLowerCase();
    const index = all.map((s) => [s, hay(s)]);

    const draw = (animate) => {
      const term = q.value.trim().toLowerCase();
      regionsEl.querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-on", c.dataset.r === region));
      const list = index.filter(([s, h]) => (region === "all" || s.region === region) && (!term || h.includes(term))).map(([s]) => s);
      count.textContent = list.length === all.length ? `${all.length} states and union territories` : `${list.length} of ${all.length} shown`;
      grid.innerHTML = list.length
        ? list
            .map(
              (s) => `<a class="state-card" href="state.html?s=${s.id}">
            <div class="media" data-rm><img src="${DH.img("states", s.id)}" alt="${esc(s.name)}" loading="lazy"></div>
            <p class="state-card__native" lang="${esc(s.nativeLang)}">${esc(s.native)}</p>
            <p class="state-card__name"><span>${esc(s.name)}</span><span class="tag">${s.type === "ut" ? "Union territory" : DH.regions[s.region].name}</span></p>
            <p>${esc(s.tagline)}</p>
            <p class="state-card__count">${DH.places().filter((c) => c.state === s.id).length} cities and towns</p></a>`
            )
            .join("")
        : `<div class="empty" style="grid-column:1/-1"><i class="ph ph-magnifying-glass"></i><h3>Nothing matches "${esc(q.value)}"</h3><p>Try a state, a dish like dhokla, or a festival like Onam.</p><button class="btn btn--sm" data-clear>Clear search</button></div>`;
      if (animate && !DH.reduced) gsap.from(grid.children, { y: 30, opacity: 0, duration: 0.8, stagger: 0.035, ease: "expo.out" });
      ScrollTrigger.refresh();
      DH.revealMedia(grid);
    };

    regionsEl.addEventListener("click", (e) => {
      const b = e.target.closest("[data-r]");
      if (!b) return;
      region = b.dataset.r;
      history.replaceState(null, "", region === "all" ? "states.html" : `states.html?r=${region}`);
      draw(true);
    });
    let t;
    q.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => draw(true), 160);
    });
    grid.addEventListener("click", (e) => {
      if (e.target.closest("[data-clear]")) {
        q.value = "";
        region = "all";
        draw(true);
      }
    });
    draw(false);
    window.addEventListener("dh:lang", () => draw(false));
    if (!DH.reduced) gsap.from(grid.children, { y: 60, opacity: 0, duration: 1.2, stagger: 0.05, ease: "expo.out", delay: DH.enterDelay + 0.25 });
  });
})();
