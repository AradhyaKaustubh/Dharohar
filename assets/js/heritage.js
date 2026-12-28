/* Heritage archive: searchable site records, the team's ASI list, and community contributions. */
(function () {
  const { $, $$, esc } = DH;
  const sites = DH.sites || [];
  // the team's larger monument list; the ASI online-ticket ones are marked ticketed
  const asi = DH.monuments || DH.asi || [];
  const regionOfState = (id) => DH.state(id)?.region;
  const kindName = (k) => String(k || "").replace(/^\w/, (c) => c.toUpperCase());
  let tab = DH.qs("tab") === "community" ? "community" : DH.qs("tab") === "asi" ? "asi" : "sites";
  let cat = "";
  let asiLimit = 36;
  const records = () => DH.store.get("records", []);

  const hay = new Map(
    sites.map((s) => [s.id, [s.name, s.native, s.place, DH.stateName(s.state), s.period, s.builtBy, s.kind, s.era, s.summary, s.ref].join(" ").toLowerCase()])
  );

  /* ---------- list rendering ---------- */
  function draw(animate) {
    const q = $("#q").value.trim().toLowerCase();
    const region = $("#region").value;
    $$("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
    $("#cats").hidden = tab !== "sites";
    const list = $("#list");
    let html = "";
    let line = "";
    if (tab === "sites") {
      const res = sites.filter(
        (s) =>
          (!q || hay.get(s.id).includes(q)) &&
          (!region || s.region === region) &&
          (!cat || (cat === "unesco" ? s.unesco : s.category === cat || (cat === "natural" && s.category === "mixed")))
      );
      line = res.length === sites.length ? `${sites.length} records` : `${res.length} of ${sites.length} records`;
      html = res.length
        ? `<div class="grid-cards">${res
            .map(
              (s) => `<button class="card" data-site="${s.id}">
            <div class="media" data-rm><img src="${DH.img("sites", s.id)}" alt="${esc(s.name)}" loading="lazy"></div>
            <div class="card__meta"><span class="mono">${esc(s.ref)}</span>${s.unesco ? `<span class="tag tag--accent">UNESCO ${s.unesco}</span>` : `<span class="tag">${kindName(s.category)}</span>`}</div>
            <h3>${esc(s.name)}</h3>
            <p>${esc(s.place)}, ${esc(DH.stateName(s.state))}</p>
            <div class="tags"><span class="tag">${kindName(s.kind)}</span>${s.period ? `<span class="tag">${esc(s.period)}</span>` : ""}</div></button>`
            )
            .join("")}</div>`
        : empty("No record matches that search", "Try a dynasty like Chola, a kind of place like stepwell, or a state.");
    } else if (tab === "asi") {
      const res = asi.filter((a) => (!q || `${a.name} ${a.circle} ${DH.stateName(a.state)}`.toLowerCase().includes(q)) && (!region || regionOfState(a.state) === region));
      line = `${res.length} monuments, ${res.filter((a) => a.ticketed).length} of them with online entry tickets`;
      html = res.length
        ? `<div class="asi-grid">${res
            .slice(0, asiLimit)
            .map(
              (a) => `<a class="asi-card" href="${a.ticketed ? `book.html?site=asi:${a.id}` : `state.html?s=${a.state}`}">
            <div class="media${a.img ? "" : " img-missing"}" data-initial="${esc(DH.initial(a.name))}">${a.img ? `<img src="assets/img/${a.img}" alt="${esc(a.name)}" loading="lazy">` : ""}</div>
            <h3>${esc(a.name)}</h3><p>${esc(DH.stateName(a.state))}</p>
            <span class="tag${a.ticketed ? " tag--accent" : ""}" style="justify-self:start">${a.ticketed ? "Book entry online" : "Pay at the gate or free"}</span></a>`
            )
            .join("")}</div>${res.length > asiLimit ? `<div class="load-more"><button class="btn btn--ghost" data-more>Show more (${res.length - asiLimit} left)</button></div>` : ""}`
        : empty("No monument matches", "Try a town name such as Bidar or Mandu.");
    } else {
      const res = records().filter((r) => !q || `${r.title} ${r.place} ${r.desc} ${DH.stateName(r.state)}`.toLowerCase().includes(q));
      line = res.length ? `${res.length} community ${res.length === 1 ? "record" : "records"}, saved in this browser` : "";
      html = res.length
        ? `<div class="grid-cards">${res
            .map(
              (r) => `<article class="cr-card">
            ${r.photo ? `<div class="media"><img src="${r.photo}" alt="${esc(r.title)}"></div>` : ""}
            <div class="card__meta"><span class="mono">${esc(r.id)}</span><span class="tag tag--accent">${esc(r.status)}</span></div>
            <h3>${esc(r.title)}</h3>
            <p class="small muted">${esc(r.type)}, ${esc(r.place)}, ${esc(DH.stateName(r.state))}</p>
            <p>${esc(r.desc)}</p>
            <p class="small muted">Added by ${esc(r.name || "an anonymous contributor")} on ${DH.fmtDate(r.created, { day: "numeric", month: "short", year: "numeric" })}</p></article>`
            )
            .join("")}</div>`
        : `<div class="empty"><i class="ph ph-users-three"></i><h3>No community records yet</h3><p>Know a place, recipe or festival that is missing? Be the first to add one.</p><a class="btn btn--accent btn--sm" href="#contribute">Add a record</a></div>`;
    }
    // the archive's records are not the only places: every city lists what to see, so search those too
    const spots =
      tab !== "community" && q.length >= 3
        ? DH.places()
            .filter((c) => !region || regionOfState(c.state) === region)
            .flatMap((c) =>
              [...c.attractions, ...(c.dayTrips || [])]
                .filter((a) => `${a.name} ${c.name}`.toLowerCase().includes(q))
                .map((a) => ({ a, c }))
            )
            .slice(0, 12)
        : [];
    if (spots.length) {
      const block = `<div class="spots"><h3 class="spots__title">Found in cities and towns</h3><div class="place-grid">${spots
        .map(
          ({ a, c }) => `<a class="place-card" href="state.html?s=${c.state}&c=${c.id}#cities">
            <h4>${esc(a.name)}</h4><p>${esc(a.note)}</p>
            <div class="place-card__meta"><span class="tag tag--accent">${esc(c.name)}, ${esc(DH.stateName(c.state))}</span></div></a>`
        )
        .join("")}</div></div>`;
      const nothing = html.includes('class="empty"');
      html = nothing ? block : html + block;
      line = nothing ? `No archive record yet, but ${spots.length === 12 ? "12+" : spots.length} ${spots.length === 1 ? "place" : "places"} in cities and towns match` : line;
    }
    $("#count").textContent = line;
    list.innerHTML = html;
    if (animate && !DH.reduced) gsap.from(list.querySelectorAll(".card, .asi-card, .cr-card, .empty, .place-card"), { y: 26, opacity: 0, duration: 0.8, stagger: 0.025, ease: "expo.out" });
    $$("[data-count]").forEach((el) => (el.textContent = { sites: sites.length, asi: asi.length, community: records().length }[el.dataset.count]));
    ScrollTrigger.refresh();
    DH.revealMedia(list);
  }
  const empty = (h, p) => `<div class="empty"><i class="ph ph-magnifying-glass"></i><h3>${h}</h3><p>${p}</p><button class="btn btn--sm" data-clear>Clear filters</button></div>`;

  /* ---------- record drawer ---------- */
  function openSite(id) {
    const s = DH.site(id);
    if (!s) return;
    const near = DH.places()
      .filter((d) => d.state === s.state)
      .sort((a, b) => Math.hypot(a.lat - s.lat, a.lng - s.lng) - Math.hypot(b.lat - s.lat, b.lng - s.lng))[0];
    const t = s.ticket;
    const entry = t ? `${DH.inr(t.indian)} Indian, ${DH.inr(t.foreign)} foreign` : "Free";
    const lat = `${Math.abs(s.lat).toFixed(4)}° ${s.lat >= 0 ? "N" : "S"}, ${Math.abs(s.lng).toFixed(4)}° ${s.lng >= 0 ? "E" : "W"}`;
    $("#drawer-body").innerHTML = `
      <div class="media rec__hero"><img src="${DH.img("sites", s.id)}" alt="${esc(s.name)}"></div>
      <article class="rec rec__body">
        <div class="rec__top">
          <div class="rec__ref mono"><span>${esc(s.ref)}</span><span>${lat}</span></div>
          <h2>${esc(s.name)}</h2>
          ${s.native ? `<p class="rec__native">${esc(s.native)}</p>` : ""}
          <div class="row">${s.unesco ? `<span class="tag tag--accent">UNESCO World Heritage, ${s.unesco}</span>` : ""}<span class="tag">${kindName(s.category)}</span><span class="tag">${kindName(s.kind)}</span>${s.period ? `<span class="tag">${esc(s.period)}</span>` : ""}</div>
        </div>
        <p class="rec__summary">${esc(s.summary)}</p>
        <div><h4 class="h-label">History</h4><p>${esc(s.story)}</p></div>
        <dl class="rec__visit">
          <div><dt>Built</dt><dd>${esc(s.era)}</dd></div>
          <div><dt>By</dt><dd>${esc(s.builtBy || "Not recorded")}</dd></div>
          <div><dt>Where</dt><dd>${esc(s.place)}, ${esc(DH.stateName(s.state))}</dd></div>
          <div><dt>Open</dt><dd>${esc(s.hours)}</dd></div>
          <div><dt>Closed</dt><dd>${esc(s.closed || "Open every day")}</dd></div>
          <div><dt>Entry</dt><dd>${entry}</dd></div>
        </dl>
        <div><h4 class="h-label">What to look for</h4><ul class="rec__look">${(s.look || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="rec__care"><strong>What is wearing it down</strong><p>${esc(s.care)}</p></div>
        <div class="rec__actions">
          ${t ? `<a class="btn btn--accent" href="book.html?site=site:${s.id}">Book entry <i class="ph ph-ticket"></i></a>` : ""}
          ${near ? `<a class="btn btn--ghost" href="plan.html?d=${near.id}&n=${near.idealDays}">Plan ${esc(near.name)} <i class="ph ph-arrow-right"></i></a>` : ""}
          <a class="btn btn--ghost" href="https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}" target="_blank" rel="noopener">Open in Maps <i class="ph ph-arrow-up-right"></i></a>
          <a class="link-arrow" href="state.html?s=${s.state}" style="align-self:center;margin-left:6px">More on ${esc(DH.stateName(s.state))} <i class="ph ph-arrow-up-right"></i></a>
        </div>
      </article>`;
    $("#drawer-body").scrollTop = 0;
    DH.open($("#drawer"));
    history.replaceState(null, "", `heritage.html?site=${s.id}`);
    if (!DH.reduced) {
      gsap.fromTo(".rec__hero img", { scale: 1.15 }, { scale: 1, duration: 1.4, ease: "expo.out" });
      gsap.fromTo(".rec__body > *", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.05, ease: "expo.out", delay: 0.15 });
    }
  }
  $("#drawer").addEventListener("dh:closed", () => history.replaceState(null, "", "heritage.html"));

  /* ---------- contribution form ---------- */
  let photo = "";
  function setupForm() {
    $("#c-state").innerHTML += (DH.states || []).map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join("");
    let type = "Place";
    DH.segmented($("#ctype"), (v) => (type = v));
    const desc = $("#c-desc");
    desc.addEventListener("input", () => ($("#c-len").textContent = desc.value.length));
    const drop = $("#drop");
    const file = $("#c-photo");
    const showPhoto = () => {
      drop.querySelectorAll("img, .drop__clear").forEach((n) => n.remove());
      if (!photo) return;
      drop.insertAdjacentHTML("beforeend", `<img src="${photo}" alt="Your photo"><button type="button" class="btn btn--light btn--sm drop__clear">Remove</button>`);
    };
    const readFile = (f) => {
      if (!f || !f.type.startsWith("image/")) return DH.toast("That file is not an image.", "ph-warning");
      const img = new Image();
      img.onload = () => {
        // shrink on the device so a phone photo fits in browser storage
        const scale = Math.min(1, 900 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        photo = c.toDataURL("image/jpeg", 0.78);
        URL.revokeObjectURL(img.src);
        showPhoto();
      };
      img.src = URL.createObjectURL(f);
    };
    file.addEventListener("change", () => readFile(file.files[0]));
    ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => (e.preventDefault(), drop.classList.add("is-over"))));
    ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, () => drop.classList.remove("is-over")));
    drop.addEventListener("drop", (e) => {
      e.preventDefault();
      readFile(e.dataTransfer.files[0]);
    });
    drop.addEventListener("click", (e) => {
      if (e.target.closest(".drop__clear")) {
        e.preventDefault();
        photo = "";
        file.value = "";
        showPhoto();
      }
    });
    $("#cf").addEventListener("input", (e) => e.target.closest("[data-f]")?.classList.remove("has-error"));
    $("#cf").addEventListener("change", (e) => e.target.closest("[data-f]")?.classList.remove("has-error"));
    $("#cf").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = {
        title: $("#c-title").value.trim(),
        state: $("#c-state").value,
        place: $("#c-place").value.trim(),
        desc: desc.value.trim(),
        name: $("#c-name").value.trim(),
      };
      const checks = { title: v.title.length >= 3, state: !!v.state, place: v.place.length >= 2, desc: v.desc.length >= 60, ok: $("#c-ok").checked };
      Object.entries(checks).forEach(([k, ok]) => $(`[data-f="${k}"]`).classList.toggle("has-error", !ok));
      if (!Object.values(checks).every(Boolean)) {
        $("#cf .has-error input, #cf .has-error select, #cf .has-error textarea")?.focus();
        return;
      }
      const all = records();
      const rec = { id: "DH-C-" + String(all.length + 1).padStart(4, "0"), type, ...v, photo, created: new Date().toISOString(), status: "Awaiting review" };
      all.unshift(rec);
      if (!DH.store.set("records", all)) return;
      $("#contrib-slot").innerHTML = `<div class="success"><i class="ph-fill ph-seal-check"></i><h3 class="display-s">Thank you. ${esc(rec.title)} is in the archive.</h3>
        <p>It is saved as ${esc(rec.id)} and marked as awaiting review. You can see it under Community records.</p>
        <div class="row"><button class="btn btn--light btn--sm" data-see>See it in the archive</button><button class="btn btn--ghost-light btn--sm" data-another>Add another</button></div></div>`;
      if (!DH.reduced) gsap.from(".success > *", { y: 20, opacity: 0, stagger: 0.07, duration: 0.8, ease: "expo.out" });
      stats();
      if (tab === "community") draw(true);
      $$("[data-count]").forEach((el) => el.dataset.count === "community" && (el.textContent = records().length));
    });
  }

  function stats(animate) {
    const vals = { sites: sites.length, unesco: sites.filter((s) => s.unesco).length, asi: asi.length, community: records().length };
    $$("[data-stat]").forEach((el) => {
      const to = vals[el.dataset.stat];
      if (!animate || DH.reduced) return void (el.textContent = to);
      const o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.8, ease: "expo.out", delay: DH.enterDelay + 0.3, onUpdate: () => (el.textContent = Math.round(o.v)) });
    });
  }

  DH.ready(() => {
    $("#region").innerHTML += Object.entries(DH.regions)
      .map(([k, v]) => `<option value="${k}">${v.long}</option>`)
      .join("");
    if (DH.qs("q")) $("#q").value = DH.qs("q");
    stats(true);
    draw(false);
    setupForm();
    let t;
    $("#q").addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => draw(true), 160);
    });
    $("#region").addEventListener("change", () => draw(true));
    $("#cats").addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      cat = b.dataset.cat;
      $$("#cats .chip").forEach((c) => c.classList.toggle("is-on", c === b));
      draw(true);
    });
    $(".tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]");
      if (!b || b.dataset.tab === tab) return;
      tab = b.dataset.tab;
      draw(true);
    });
    document.addEventListener("click", (e) => {
      const card = e.target.closest("[data-site]");
      if (card) return openSite(card.dataset.site);
      if (e.target.closest("[data-more]")) {
        asiLimit += 36;
        return draw(false);
      }
      if (e.target.closest("[data-clear]")) {
        $("#q").value = "";
        $("#region").value = "";
        cat = "";
        $$("#cats .chip").forEach((c) => c.classList.toggle("is-on", !c.dataset.cat));
        return draw(true);
      }
      if (e.target.closest("[data-see]")) {
        tab = "community";
        draw(true);
        return DH.scrollTo($(".tabs"), -100);
      }
      if (e.target.closest("[data-another]")) location.reload();
    });
    if (DH.qs("site")) setTimeout(() => openSite(DH.qs("site")), 450);
    window.addEventListener("dh:lang", () => draw(false));
  });
})();
