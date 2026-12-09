/* State / union territory page, rendered from DH.states plus linked sites, destinations and ASI monuments. */
(function () {
  const { $, $$, esc } = DH;

  const kindIcon = { craft: "ph-hand-palm", dance: "ph-person-simple-tai-chi", music: "ph-music-notes", painting: "ph-paint-brush", textile: "ph-scissors", theatre: "ph-mask-happy" };
  const kindName = { craft: "Craft", dance: "Dance", music: "Music", painting: "Painting", textile: "Textile", theatre: "Theatre" };
  const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z]/g, "");

  function render() {
    const main = $("#state");
    const list = DH.states || [];
    const s = DH.state(DH.qs("s")) || DH.state("rajasthan");
    if (!s) {
      main.innerHTML = `<div class="wrap page-head"><div class="empty"><i class="ph ph-map-trifold"></i><h3>State data did not load</h3><p>Open the site from its folder so the data files sit next to this page.</p><a class="btn" href="states.html">See all states</a></div></div>`;
      return;
    }
    document.title = `${s.name} · Dharohar`;
    const i = list.indexOf(s);
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    const sites = (DH.sites || []).filter((x) => x.state === s.id);
    const dests = (DH.destinations || []).filter((d) => d.state === s.id);
    const cities = DH.places().filter((d) => d.state === s.id);
    const asi = (DH.asi || []).filter((a) => a.state === s.id && !sites.some((x) => norm(a.name).includes(norm(x.name)) || norm(x.name).includes(norm(a.name))));
    const bookable = [
      ...sites.filter((x) => x.ticket).map((x) => ({ key: "site:" + x.id, name: x.name, price: x.ticket.indian })),
      ...asi.map((a) => ({ key: "asi:" + a.id, name: a.name, price: 25 })),
    ].slice(0, 7);
    const same = (name) => norm(s.wiki).includes(norm(name)) || norm(name).includes(norm(s.wiki)) || norm(s.wiki).includes(norm(name).slice(0, 6));
    const lifeCand = [...dests.map((d) => ({ src: DH.img("places", d.id), name: d.name, wiki: d.wiki })), ...sites.map((x) => ({ src: DH.img("sites", x.id), name: x.name, wiki: x.wiki }))].find(
      (c) => !same(c.name) && !same(c.wiki || "")
    );
    const lifeImg = lifeCand ? lifeCand.src : DH.img("states", s.id);
    const region = DH.regions[s.region];

    main.innerHTML = `
    <section class="sp-hero">
      <img class="sp-hero__img" src="${DH.img("states", s.id)}" alt="${esc(s.name)}">
      <div class="wrap sp-hero__inner">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="states.html">Explore</a><i class="ph ph-caret-right"></i><a href="states.html?r=${s.region}">${region?.name || ""}</a><i class="ph ph-caret-right"></i><span aria-current="page">${esc(s.name)}</span></nav>
        <div class="sp-hero__row">
          <div class="sp-hero__title">
            <div style="overflow:hidden;padding-bottom:.12em"><p class="sp-native" lang="${esc(s.nativeLang)}">${esc(s.native)}</p></div>
            <h1 class="sp-name">${esc(s.name)} <span class="sp-type">${s.type === "ut" ? "Union territory" : "State"}</span></h1>
            <p class="sp-tagline">${esc(s.tagline)}</p>
          </div>
          <dl class="sp-facts">
            <div><dt>Capital</dt><dd>${esc(s.capital)}</dd></div>
            <div><dt>Region</dt><dd>${esc(region?.full || "")}</dd></div>
            <div><dt>Languages</dt><dd>${esc(s.languages.join(", "))}</dd></div>
            <div><dt>Best time to go ${DH.whyBest(s.id, s.bestTime, true)}</dt><dd>${esc(s.bestTime)}</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="section wrap sp-intro">
      <p class="sp-intro__text" data-reveal>${esc(s.intro)}</p>
      <aside class="sp-fact" data-reveal>
        <i class="ph ph-lightbulb"></i>
        <p>${esc(s.fact)}</p>
        <small>Worth knowing about ${esc(s.name)}</small>
      </aside>
    </section>

    ${cities.length ? `<section class="section--tight wrap sp-cities" id="cities">
      <div class="sp-cities__head">
        <h2 class="display-m" data-split>Cities and towns</h2>
        <p class="muted" data-reveal>${cities.length} ${cities.length === 1 ? "place" : "places"} to base yourself, ${cities.reduce((n, c) => n + c.attractions.length + (c.dayTrips || []).length, 0)} things to see. Pick one.</p>
      </div>
      <div class="city-tabs" role="tablist" aria-label="Cities and towns" data-reveal>${cities
        .map((c, i) => `<button class="chip" role="tab" data-city="${c.id}" aria-selected="${i === 0}">${esc(c.name)}</button>`)
        .join("")}</div>
      <div class="city-panel" id="city-panel" aria-live="polite"></div>
    </section>` : ""}

    <section class="section--tight wrap sp-life">
      <div class="media" data-rm><img data-parallax="8" class="parallax-img" src="${lifeImg}" alt="${esc(dests[0]?.name || s.name)}"></div>
      <div>
        <h2 class="display-m" data-split>How people <em>live here</em></h2>
        <p class="sp-life__text" data-reveal>${esc(s.life)}</p>
      </div>
    </section>

    <section class="section wrap">
      <h2 class="display-m" data-split>What to eat</h2>
      <div class="food-grid">${s.food
        .map((f) => {
          const pic = DH.foodImg && DH.foodImg[`${s.id}|${f.name}`];
          return `<article class="food food--pic" data-reveal>${
            pic
              ? `<div class="food__img media"><img src="assets/img/${pic}" alt="${esc(f.name)}" loading="lazy"></div>`
              : `<div class="food__img food__img--none" aria-hidden="true"><span>${esc(DH.initial(f.name))}</span></div>`
          }<div><h3>${esc(f.name)}</h3><p>${esc(f.note)}</p></div></article>`;
        })
        .join("")}</div>
    </section>

    <section class="section--tight wrap sp-cols">
      <div>
        <h2 class="display-m" data-split>Festivals</h2>
        <ul class="list-rich">${s.festivals
          .map((f) => `<li data-reveal><span class="k">${esc(f.when)}</span><div><h3>${esc(f.name)}</h3><p>${esc(f.note)}</p></div></li>`)
          .join("")}</ul>
      </div>
      <div>
        <h2 class="display-m" data-split>Arts and crafts</h2>
        <ul class="list-rich">${s.arts
          .map((a) => `<li data-reveal><span class="k"><i class="ph ${kindIcon[a.kind] || "ph-sparkle"}"></i> ${kindName[a.kind] || "Art"}</span><div><h3>${esc(a.name)}</h3><p>${esc(a.note)}</p></div></li>`)
          .join("")}</ul>
      </div>
    </section>

    <section class="section wrap">
      <h2 class="display-m" data-split>Places worth the trip</h2>
      <ul class="places">${s.places.map((p) => `<li data-reveal><h3>${esc(p.name)}</h3><p>${esc(p.note)}</p></li>`).join("")}</ul>
    </section>



    ${
      sites.length
        ? `<section class="section--tight wrap">
      <h2 class="display-m" data-split>In the heritage archive</h2>
      <div class="row-scroll">${sites
        .map(
          (x) => `<a class="card" href="heritage.html?site=${x.id}">
          <div class="media" data-rm><img src="${DH.img("sites", x.id)}" alt="${esc(x.name)}" loading="lazy"></div>
          <div class="card__meta"><span class="mono">${esc(x.ref)}</span>${x.unesco ? `<span class="tag tag--accent">UNESCO ${x.unesco}</span>` : ""}</div>
          <h3>${esc(x.name)}</h3><p>${esc(x.place)}</p></a>`
        )
        .join("")}</div>
    </section>`
        : ""
    }

    <section class="section--tight wrap sp-go">
      <div class="sp-go__plan" data-reveal>
        <h2 class="display-s">Plan days in ${esc(s.name)}</h2>
        ${
          dests.length
            ? `<p style="color:var(--on-night-2)">Pick a base and the planner fills in the days, the food and the evenings.</p>
               <div class="chips">${dests.map((d) => `<a class="chip" href="plan.html?d=${d.id}&n=${d.idealDays}">${esc(d.name)} <span style="opacity:.6">${d.idealDays} days</span></a>`).join("")}</div>`
            : `<p style="color:var(--on-night-2)">The planner does not cover ${esc(s.name)} yet. You can still plan the nearest hub.</p><a class="btn btn--light btn--sm" href="plan.html">Open the planner <i class="ph ph-arrow-right"></i></a>`
        }
      </div>
      <div class="sp-go__book" data-reveal>
        <h2 class="display-s">Book a monument here</h2>
        ${
          bookable.length
            ? `<div class="mini-list">${bookable.map((b) => `<a href="book.html?site=${b.key}">${esc(b.name)}<span>from ${DH.inr(b.price)}</span></a>`).join("")}</div>`
            : `<p class="muted">No ticketed ASI monuments are listed for ${esc(s.name)}. Many sites here are free or run by local bodies.</p><a class="btn btn--sm" href="book.html">See all monuments <i class="ph ph-arrow-right"></i></a>`
        }
      </div>
    </section>

    <nav class="wrap sp-next" aria-label="More states">
      <a href="state.html?s=${prev.id}"><small><i class="ph ph-arrow-left"></i> Previous</small><strong>${esc(prev.name)}</strong></a>
      <a href="state.html?s=${next.id}"><small>Next <i class="ph ph-arrow-right"></i></small><strong>${esc(next.name)}</strong></a>
    </nav>`;

    if (DH.reduced) return;
    const img = $(".sp-hero__img");
    const d = DH.enterDelay;
    gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 2.4, ease: "expo.out", delay: d * 0.5 });
    gsap.from(".sp-native", { yPercent: 105, duration: 1.4, ease: "expo.out", delay: d + 0.1 });
    gsap.from([".crumbs", ".sp-name", ".sp-tagline", ".sp-facts"], { y: 30, opacity: 0, duration: 1.2, stagger: 0.09, ease: "expo.out", delay: d + 0.3, clearProps: "transform,opacity" });
    gsap.to(img, { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".sp-hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".sp-hero__inner", { yPercent: -12, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".sp-hero", start: "top top", end: "bottom top", scrub: true } });
  }

  const TAG = { heritage: "Heritage", spiritual: "Spiritual", nature: "Nature", food: "Food", art: "Art", adventure: "Adventure", wildlife: "Wildlife", beach: "Beach", markets: "Markets" };
  const hrs = (h) => (h >= 1 ? `${h} h` : `${Math.round(h * 60)} min`);
  function cityPanel(c) {
    const place = (a, kind) => `<article class="place-card">
        <h4>${esc(a.name)}</h4><p>${esc(a.note)}</p>
        <div class="place-card__meta">${(a.tags || []).map((t) => `<span class="tag">${TAG[t] || t}</span>`).join("")}<span class="tag">${hrs(a.hrs)}</span>${
          kind === "act" && a.cost ? `<span class="tag">${DH.inr(a.cost)} entry</span>` : ""
        }${a.closed ? `<span class="tag">Closed ${esc(a.closed)}</span>` : ""}</div></article>`;
    return `<div class="city-head">
        <div class="city-head__text">
          <h3>${esc(c.name)} <span class="native">${esc(c.native || "")}</span></h3>
          <p class="body-copy">${esc(c.blurb)}</p>
          <dl class="city-facts"><div><dt>Best time</dt><dd>${esc(c.bestTime)}</dd></div><div><dt>Give it</dt><dd>${c.idealDays} ${c.idealDays === 1 ? "day" : "days"}</dd></div><div><dt>Getting there</dt><dd>${esc(c.arrive)}</dd></div></dl>
          <div class="row"><a class="btn btn--accent" href="plan.html?d=${c.id}&n=${c.idealDays}" data-magnetic>Plan ${c.idealDays} ${c.idealDays === 1 ? "day" : "days"} in ${esc(c.name)} <i class="ph ph-arrow-right"></i></a></div>
        </div>
        <div class="media city-head__media" data-optional><img src="${DH.img("places", c.id)}" alt="${esc(c.name)}"></div>
      </div>
      <h4 class="h-label">What to see in ${esc(c.name)}</h4>
      <div class="place-grid">${c.attractions.map((a) => place(a, "act")).join("")}</div>
      <div class="city-more">
        ${(c.dayTrips || []).length ? `<div><h4 class="h-label">Day trips from ${esc(c.name)}</h4><div class="place-grid place-grid--2">${c.dayTrips.map((a) => place(a, "trip")).join("")}</div></div>` : ""}
        <div><h4 class="h-label">Eat</h4><ul class="eat-list">${c.food.map((f) => `<li><strong>${esc(f.name)}</strong><span>${esc(f.where)}</span><p>${esc(f.note)}</p></li>`).join("")}</ul>
        ${(c.experiences || []).length ? `<h4 class="h-label" style="margin-top:28px">Do</h4><ul class="eat-list">${c.experiences.map((x) => `<li><strong>${esc(x.name)}</strong><p>${esc(x.note)}</p></li>`).join("")}</ul>` : ""}
        <p class="small muted" style="margin-top:20px">${esc(c.getAround)}</p></div>
      </div>`;
  }
  function wireCities() {
    const panel = $("#city-panel");
    if (!panel) return;
    const show = (id, animate) => {
      const c = DH.dest(id);
      if (!c) return;
      $$("[data-city]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.city === id)));
      panel.innerHTML = cityPanel(c);
      DH.magnetic(panel);
      if (animate && !DH.reduced) {
        gsap.fromTo(".city-head > *", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: "expo.out" });
        gsap.fromTo(".place-card", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.025, ease: "expo.out", delay: 0.1 });
      }
      ScrollTrigger.refresh();
    };
    $(".city-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-city]");
      if (!b || b.getAttribute("aria-selected") === "true") return;
      show(b.dataset.city, true);
      history.replaceState(null, "", `state.html?s=${DH.qs("s") || ""}&c=${b.dataset.city}#cities`);
    });
    const want = DH.qs("c");
    show(want && $(`[data-city="${want}"]`) ? want : $("[data-city]").dataset.city, false);
  }

  DH.ready(() => {
    render();
    wireCities();
  });
})();
