/* Itinerary planner: splits days across stops, adds real travel legs, fills each day from the
   destination's attractions, experiences, day trips and food, and lets you swap any stop. */
(function () {
  const { $, $$, esc } = DH;

  const INTERESTS = [
    ["heritage", "Heritage", "ph-bank"],
    ["spiritual", "Spiritual", "ph-flower-lotus"],
    ["nature", "Nature", "ph-tree"],
    ["food", "Food", "ph-bowl-food"],
    ["art", "Art and craft", "ph-paint-brush"],
    ["adventure", "Adventure", "ph-mountains"],
    ["wildlife", "Wildlife", "ph-paw-print"],
    ["beach", "Beaches", "ph-waves"],
    ["markets", "Markets", "ph-storefront"],
  ];
  const PRESETS = [
    ["Golden Triangle", ["delhi", "agra", "jaipur"], 6, ["heritage", "food"]],
    ["Desert Rajasthan", ["jodhpur", "jaisalmer", "udaipur"], 7, ["heritage", "markets"]],
    ["Slow Kerala", ["kochi", "munnar", "alappuzha"], 6, ["nature", "food"]],
    ["Temple south", ["mahabalipuram", "puducherry", "madurai"], 6, ["heritage", "spiritual"]],
    ["Northeast hills", ["shillong", "kaziranga"], 5, ["nature", "wildlife"]],
    ["Ladakh", ["leh"], 5, ["adventure", "spiritual"]],
  ];
  // per-pace windows (24h clock) and how many things fit in each part of the day
  const PACE = {
    relaxed: { start: 9.5, m: [9.5, 13], a: [14.5, 17.5], e: [18.5, 21], cap: { m: 1, a: 1, e: 1 } },
    balanced: { start: 9, m: [9, 13], a: [14, 17.5], e: [18, 21], cap: { m: 2, a: 2, e: 1 } },
    packed: { start: 8, m: [8, 13], a: [14, 18], e: [18.5, 21.5], cap: { m: 3, a: 2, e: 1 } },
  };
  // rough per-person daily spend (stay + food + local transport), rupees
  const DAILY = { shoestring: 1900, comfort: 5600, splurge: 14500 };
  const HILLS = ["leh", "manali", "darjeeling", "gangtok", "shillong", "munnar", "srinagar", "rishikesh"];
  const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const st = {
    stops: [],
    days: 5,
    trav: 2,
    start: DH.iso(Date.now() + 14 * 864e5),
    interests: [],
    pace: "balanced",
    budget: "comfort",
  };
  let plan = null;

  /* ---------- engine ---------- */
  const fmt = (h) => {
    const hh = Math.floor(h);
    const mm = Math.round((h - hh) * 60);
    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  };
  const dur = (h) => (h >= 1 ? `${+h.toFixed(1)} h` : `${Math.round(h * 60)} min`);
  const km = (a, b) => {
    const R = 6371, r = Math.PI / 180;
    const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  };
  function leg(a, b) {
    const air = km(a, b);
    const hilly = HILLS.includes(a.id) || HILLS.includes(b.id);
    const road = air * (hilly ? 1.65 : 1.3);
    if (a.id === "andaman" || b.id === "andaman" || air > 600) return { mode: "flight", km: Math.round(air), hrs: Math.round((air / 650 + 3) * 2) / 2 };
    if (air < 240 || hilly) return { mode: "road", km: Math.round(road), hrs: Math.max(1, Math.round((road / (hilly ? 38 : 56)) * 2) / 2) };
    return { mode: "train", km: Math.round(road), hrs: Math.round((road / 66 + 0.5) * 2) / 2 };
  }
  function allocate(stops, n) {
    const a = stops.map(() => 1);
    let left = n - stops.length;
    while (left-- > 0) {
      let best = 0, bestGap = -Infinity;
      stops.forEach((s, i) => {
        const gap = s.idealDays - a[i];
        const score = gap > 0 ? gap + 10 : -a[i] / s.idealDays;
        if (score > bestGap) {
          bestGap = score;
          best = i;
        }
      });
      a[best]++;
    }
    return a;
  }
  const score = (item, slot) => {
    const hits = (item.tags || []).filter((t) => st.interests.includes(t)).length;
    return 1 + hits * 3 + (item.slot === slot ? 1.5 : 0) - (item._i || 0) * 0.06;
  };
  const slotOk = (item, slot) => item.slot === "any" || item.slot === slot;
  const closedOn = (item, date) => item.closed && String(item.closed).includes(WEEK[new Date(date).getDay()]);

  function poolFor(d) {
    return [
      ...d.attractions.map((x, i) => ({ ...x, kind: "act", _i: i })),
      ...d.experiences.map((x, i) => ({ ...x, kind: "exp", cost: 0, _i: i + 2 })),
    ];
  }

  function build() {
    const stops = st.stops.map(DH.dest).filter(Boolean);
    const alloc = allocate(stops, st.days);
    const P = PACE[st.pace];
    const used = new Set();
    const days = [];
    const legs = [];
    const warnings = [];
    const skipped = new Map();
    let dayNo = 0;
    stops.forEach((d, si) => {
      const pool = poolFor(d);
      let foodI = 0;
      let tripI = 0;
      for (let k = 0; k < alloc[si]; k++) {
        const date = new Date(new Date(st.start).getTime() + dayNo * 864e5);
        const items = [];
        let t = P.start;
        if (si > 0 && k === 0) {
          const L = leg(stops[si - 1], d);
          legs.push({ from: stops[si - 1].id, to: d.id, ...L });
          items.push({ type: "travel", start: t, end: t + L.hrs, mode: L.mode, name: `${L.mode === "flight" ? "Fly" : L.mode === "train" ? "Train" : "Drive"} to ${d.name}`, note: travelNote(L, stops[si - 1], d) });
          t += L.hrs + 0.75;
        }
        const fill = (slotKey, slotName) => {
          const [s0, s1] = P[slotKey];
          let cur = Math.max(t, s0);
          let n = 0;
          while (n < P.cap[slotKey] && s1 - cur >= 0.75) {
            const room = s1 - cur + 0.5;
            pool.forEach((x) => x.kind === "act" && x._i < 3 && !used.has(x.name) && closedOn(x, date) && skipped.set(x.name, { day: WEEK[date.getDay()], stop: d.name }));
            const cands = pool.filter((x) => !used.has(x.name) && slotOk(x, slotName) && x.hrs <= room && !closedOn(x, date));
            if (!cands.length) break;
            cands.sort((x, y) => score(y, slotName) - score(x, slotName));
            const pick = cands[0];
            used.add(pick.name);
            items.push({ type: pick.kind, start: cur, end: cur + pick.hrs, name: pick.name, note: pick.note, tags: pick.tags, cost: pick.cost || 0, hrs: pick.hrs, slot: slotName });
            cur += pick.hrs + 0.5;
            n++;
          }
          t = Math.max(t, cur);
          return n;
        };
        const before = items.length;
        const mDone = fill("m", "morning");
        // a stop that has run out of sights gets a day trip instead
        if (!mDone && t <= P.m[0] + 0.01 && d.dayTrips[tripI]) {
          const trip = d.dayTrips[tripI++];
          items.push({ type: "trip", start: 8.5, end: 8.5 + trip.hrs, name: trip.name, note: trip.note, tags: trip.tags, cost: 0, hrs: trip.hrs });
          t = 8.5 + trip.hrs + 0.75;
        }
        if (t < 14) {
          const f = d.food[foodI++ % d.food.length];
          items.push({ type: "food", start: 13, end: 14, name: `Lunch: ${f.name}`, note: `${f.where}. ${f.note}` });
          t = Math.max(t, 14);
        }
        fill("a", "afternoon");
        fill("e", "evening");
        if (items.length === before + (items.some((x) => x.type === "food") ? 1 : 0)) {
          items.push({ type: "free", start: Math.max(t, 15), end: Math.max(t, 15) + 3, name: `Unplanned time in ${d.name}`, note: "Go back to the place you liked most, or walk a market with no list. Some of the best days are the empty ones." });
        }
        const fd = d.food[foodI++ % d.food.length];
        items.push({ type: "food", start: 20.5, end: 21.5, name: `Dinner: ${fd.name}`, note: `${fd.where}. ${fd.note}` });
        items.sort((x, y) => x.start - y.start);
        days.push({ n: dayNo + 1, date: DH.iso(date), stop: d.id, items });
        dayNo++;
      }
    });
    const last = days[days.length - 1];
    const lastStop = DH.dest(last.stop);
    last.items.push({ type: "note", start: 22, end: 22, name: "Heading home", note: lastStop.arrive });

    // indicative cost
    const entries = days.reduce((s, d) => s + d.items.reduce((a, x) => a + (x.cost || 0), 0), 0) * st.trav;
    const stay = DAILY[st.budget] * st.days * st.trav;
    const travel = legs.reduce((s, L) => s + (L.mode === "flight" ? 5600 : L.mode === "train" ? L.km * 1.6 : L.km * (st.budget === "shoestring" ? 4 : 9)), 0) * st.trav;
    const total = entries + stay + travel;
    if (stops.some((s, i) => alloc[i] < Math.max(1, s.idealDays - 1))) warnings.push("Some stops get less time than they need. Add a day or two, or drop a stop, for a calmer trip.");
    skipped.forEach((v, name) => !used.has(name) && warnings.push(`${name} is closed on ${v.day}, the day you are in ${v.stop}. Move your dates by a day to fit it in.`));
    if (legs.some((L) => L.hrs >= 7)) warnings.push("One of the travel legs takes most of a day. An overnight train or a flight would save daylight.");
    return {
      id: plan?.id && plan.params?.d?.join() === st.stops.join() ? plan.id : DH.uid("PL"),
      created: new Date().toISOString(),
      params: { d: [...st.stops], n: st.days, s: st.start, i: [...st.interests], p: st.pace, b: st.budget, t: st.trav },
      title: `${st.days} ${st.days === 1 ? "day" : "days"}: ${joinNames(stops.map((s) => s.name))}`,
      alloc,
      legs,
      days,
      cost: { entries, stay, travel, total },
      warnings,
    };
  }
  function travelNote(L, a, b) {
    if (L.mode === "flight") return `About ${dur(L.hrs)} door to door, including the airport. ${b.arrive}`;
    if (L.mode === "train") return `About ${L.km} km and ${dur(L.hrs)}. Book early on IRCTC, and pick a morning train so you arrive in daylight.`;
    return `About ${L.km} km by road, roughly ${dur(L.hrs)}${HILLS.includes(a.id) || HILLS.includes(b.id) ? " on mountain roads, so start early" : ""}.`;
  }
  const joinNames = (n) => (n.length < 2 ? n.join("") : n.slice(0, -1).join(", ") + " and " + n[n.length - 1]);

  function swap(dayIdx, itemIdx) {
    const day = plan.days[dayIdx];
    const it = day.items[itemIdx];
    const d = DH.dest(day.stop);
    const inPlan = new Set(plan.days.flatMap((x) => x.items.map((y) => y.name)));
    const pool = poolFor(d).filter((x) => !inPlan.has(x.name) && (slotOk(x, it.slot) || x.slot === "any") && Math.abs(x.hrs - (it.hrs || 2)) <= 1.5 && !closedOn(x, day.date));
    if (!pool.length) return DH.toast(`No other ${it.slot || ""} options left in ${d.name}.`, "ph-info");
    pool.sort((x, y) => score(y, it.slot) - score(x, it.slot));
    const p = pool[0];
    day.items[itemIdx] = { ...it, type: p.kind, name: p.name, note: p.note, tags: p.tags, cost: p.cost || 0, hrs: p.hrs, end: it.start + p.hrs };
    plan.cost.entries += ((p.cost || 0) - (it.cost || 0)) * st.trav;
    plan.cost.total += ((p.cost || 0) - (it.cost || 0)) * st.trav;
    render(false, { dayIdx, itemIdx });
  }

  /* ---------- rendering ---------- */
  const out = $("#out");
  const modeIcon = { flight: "ph-airplane-tilt", train: "ph-train", road: "ph-car" };
  const rangeText = (t) => `${DH.inr(Math.round((t * 0.88) / 500) * 500)} to ${DH.inr(Math.round((t * 1.15) / 500) * 500)}`;

  function render(animate = true, focus) {
    const p = plan;
    const stops = p.params.d.map(DH.dest);
    const end = p.days[p.days.length - 1].date;
    out.innerHTML = `
      <div class="plan-sum">
        <h2>${esc(p.title)}</h2>
        <div class="plan-sum__meta">
          <span><strong>${DH.fmtDate(p.params.s, { weekday: "short", day: "numeric", month: "short" })}</strong> to <strong>${DH.fmtDate(end, { weekday: "short", day: "numeric", month: "short" })}</strong></span>
          <span><strong>${p.params.t}</strong> ${p.params.t === 1 ? "traveller" : "travellers"}</span>
          <span><strong>${p.params.p[0].toUpperCase() + p.params.p.slice(1)}</strong> pace</span>
          <span>About <strong>${rangeText(p.cost.total)}</strong> in all</span>
        </div>
        <div class="route" aria-label="Route">
          <span class="route__line"></span>
          ${stops.map((s, i) => `<div class="route__stop"><span class="route__dot"></span><strong>${esc(s.name)}</strong><small>${p.alloc[i]} ${p.alloc[i] === 1 ? "day" : "days"}</small></div>`).join("")}
        </div>
        <div class="plan-sum__actions">
          <button class="btn btn--light btn--sm" data-act="save"><i class="ph ph-bookmark-simple"></i> Save to my trips</button>
          <button class="btn btn--ghost-light btn--sm" data-act="share"><i class="ph ph-share-network"></i> Copy link</button>
          <button class="btn btn--ghost-light btn--sm" data-act="print"><i class="ph ph-printer"></i> Print</button>
        </div>
      </div>
      ${p.warnings.map((w) => `<p class="warn" style="margin-top:12px"><i class="ph ph-warning-circle"></i>${esc(w)}</p>`).join("")}
      <div class="days">
        ${p.days.map((d, di) => dayCard(d, di)).join("")}
      </div>
      <p class="small muted" style="margin-top:20px">Costs are rough estimates for planning, not quotes: ${DH.inr(p.cost.stay)} for stays, food and local travel, ${DH.inr(p.cost.travel)} between cities and ${DH.inr(p.cost.entries)} in the entry fees we know of. Some smaller sites charge a little more at the gate, and opening days change, so check before you go.</p>`;
    if (!DH.reduced && animate) {
      gsap.from(".plan-sum", { y: 30, opacity: 0, duration: 0.9, ease: "expo.out" });
      gsap.from(".route__line", { scaleX: 0, duration: 1.4, ease: "expo.inOut", delay: 0.2 });
      gsap.from(".route__stop", { y: 14, opacity: 0, stagger: 0.12, duration: 0.8, ease: "expo.out", delay: 0.35 });
      gsap.from(".dayc", { y: 40, opacity: 0, stagger: 0.07, duration: 0.9, ease: "expo.out", delay: 0.25 });
    }
    if (focus && !DH.reduced) {
      const row = $(`.dayc[data-d="${focus.dayIdx}"] .slot[data-i="${focus.itemIdx}"]`);
      if (row) gsap.fromTo(row, { backgroundColor: "#f6ddd5" }, { backgroundColor: "rgba(0,0,0,0)", duration: 1.6, ease: "power2.out" });
    }
    ScrollTrigger.refresh();
  }

  function dayCard(d, di) {
    const dest = DH.dest(d.stop);
    const travel = d.items.some((x) => x.type === "travel");
    const trip = d.items.some((x) => x.type === "trip");
    return `<article class="dayc" data-d="${di}">
      <header class="dayc__head">
        <div><h3>Day ${d.n}, ${esc(dest.name)}</h3><p>${DH.fmtDate(d.date, { weekday: "long", day: "numeric", month: "long" })}</p></div>
        ${travel ? '<span class="tag tag--accent">Travel day</span>' : trip ? '<span class="tag">Day trip</span>' : ""}
      </header>
      <div class="slots-list">${d.items.map((x, ii) => slotRow(x, ii)).join("")}</div>
    </article>`;
  }

  function slotRow(x, ii) {
    if (x.type === "travel")
      return `<div class="slot slot--travel" data-i="${ii}"><span class="slot__time">${fmt(x.start)}<br>${dur(x.end - x.start)}</span><div><h4><i class="ph ${modeIcon[x.mode]}"></i>${esc(x.name)}</h4><p>${esc(x.note)}</p></div><span></span></div>`;
    if (x.type === "food")
      return `<div class="slot slot--food" data-i="${ii}"><span class="slot__time">${fmt(x.start)}</span><div><h4><i class="ph ph-bowl-food"></i> ${esc(x.name)}</h4><p>${esc(x.note)}</p></div><span></span></div>`;
    if (x.type === "note")
      return `<div class="slot slot--food" data-i="${ii}"><span class="slot__time">Last day</span><div><h4><i class="ph ph-suitcase-rolling"></i> ${esc(x.name)}</h4><p>${esc(x.note)}</p></div><span></span></div>`;
    const tags = (x.tags || []).map((t) => `<span class="tag">${esc((INTERESTS.find((i) => i[0] === t) || [t, t])[1])}</span>`).join("");
    // a fee we know is shown; an unknown one is not claimed as free
    const cost = x.type === "act" && x.cost ? `<span class="tag">${DH.inr(x.cost)} entry</span>` : "";
    const canSwap = x.type === "act" || x.type === "exp";
    return `<div class="slot" data-i="${ii}">
      <span class="slot__time">${fmt(x.start)}<br>${dur(x.hrs || x.end - x.start)}</span>
      <div><h4>${esc(x.name)}</h4><p>${esc(x.note)}</p><div class="slot__tags">${x.type === "trip" ? '<span class="tag tag--ink">Day trip</span>' : x.type === "exp" ? '<span class="tag tag--ink">Local experience</span>' : ""}${tags}${cost}</div></div>
      ${canSwap ? `<button class="swap-btn" data-swap="${ii}" aria-label="Swap ${esc(x.name)} for something else" title="Swap for something else"><i class="ph ph-arrows-clockwise"></i></button>` : "<span></span>"}
    </div>`;
  }

  function skeleton() {
    out.innerHTML = `<div class="plan-sum" style="min-height:240px"><div class="skel" style="height:44px;width:60%;opacity:.25"></div><div class="skel" style="height:16px;width:80%;opacity:.15"></div><div class="skel" style="height:16px;width:40%;opacity:.15"></div></div>
      <div class="days">${[0, 1, 2].map(() => `<div class="dayc" style="padding:24px;display:grid;gap:14px"><div class="skel" style="height:26px;width:40%"></div><div class="skel" style="height:14px;width:90%"></div><div class="skel" style="height:14px;width:75%"></div><div class="skel" style="height:14px;width:82%"></div></div>`).join("")}</div>`;
  }

  /* ---------- form ---------- */
  function setupForm() {
    const dests = DH.places().slice().sort((a, b) => a.name.localeCompare(b.name));
    const input = $("#dest-q");
    const list = $("#dest-list");
    const picker = $("#picker");
    const picked = $("#picked");
    let hi = 0;
    let shown = [];

    const drawList = () => {
      const q = input.value.trim().toLowerCase();
      shown = dests.filter((d) => !q || d.name.toLowerCase().includes(q) || DH.stateName(d.state).toLowerCase().includes(q));
      hi = Math.min(hi, Math.max(0, shown.length - 1));
      list.innerHTML = shown.length
        ? shown
            .map(
              (d, i) =>
                `<button type="button" role="option" data-id="${d.id}" class="${i === hi ? "is-hi" : ""}" ${st.stops.includes(d.id) ? "disabled" : ""}><span>${esc(d.name)} <small>${esc(DH.stateName(d.state))}</small></span><small>${d.idealDays} days</small></button>`
            )
            .join("")
        : `<p class="small muted" style="padding:12px">No place called "${esc(input.value)}" yet.</p>`;
    };
    const open = (v) => {
      picker.classList.toggle("is-open", v);
      input.setAttribute("aria-expanded", String(v));
    };
    const add = (id) => {
      if (!id || st.stops.includes(id)) return;
      if (st.stops.length >= 5) return DH.toast("Five stops is the most one plan can hold.", "ph-info");
      st.stops.push(id);
      const need = st.stops.reduce((s, x) => s + DH.dest(x).idealDays, 0);
      if (st.days < st.stops.length) st.days = st.stops.length;
      if (st.stops.length > 1 && st.days < need - 1) st.days = Math.min(21, need - 1);
      input.value = "";
      drawPicked();
      syncSteppers();
      $("#f-dest").classList.remove("has-error");
    };
    const drawPicked = () => {
      picked.innerHTML = st.stops
        .map((id, i) => `${i ? '<i class="ph ph-arrow-right"></i>' : ""}<span class="chip">${esc(DH.dest(id).name)}<button type="button" data-remove="${id}" aria-label="Remove ${esc(DH.dest(id).name)}"><i class="ph ph-x"></i></button></span>`)
        .join("");
    };
    input.addEventListener("focus", () => {
      drawList();
      open(true);
    });
    input.addEventListener("input", () => {
      hi = 0;
      drawList();
      open(true);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        hi = (hi + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % Math.max(1, shown.length);
        drawList();
        list.querySelector(".is-hi")?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (shown[hi]) add(shown[hi].id);
        drawList();
      } else if (e.key === "Escape") open(false);
    });
    list.addEventListener("mousedown", (e) => e.preventDefault());
    list.addEventListener("click", (e) => {
      const b = e.target.closest("[data-id]");
      if (b && !b.disabled) {
        add(b.dataset.id);
        drawList();
      }
    });
    document.addEventListener("click", (e) => !picker.contains(e.target) && open(false));
    picked.addEventListener("click", (e) => {
      const b = e.target.closest("[data-remove]");
      if (!b) return;
      st.stops = st.stops.filter((x) => x !== b.dataset.remove);
      drawPicked();
    });

    $("#presets").innerHTML = PRESETS.map((p, i) => `<button type="button" class="chip" data-preset="${i}">${p[0]}</button>`).join("");
    $("#presets").addEventListener("click", (e) => {
      const b = e.target.closest("[data-preset]");
      if (!b) return;
      const [, stops, days, ints] = PRESETS[+b.dataset.preset];
      st.stops = [...stops];
      st.days = days;
      st.interests = [...ints];
      drawPicked();
      syncSteppers();
      drawInterests();
      go();
    });

    const drawInterests = () => {
      $("#interests").innerHTML = INTERESTS.map(([k, l, ic]) => `<button type="button" class="chip" data-int="${k}" aria-pressed="${st.interests.includes(k)}"><i class="ph ${ic}"></i>${l}</button>`).join("");
    };
    $("#interests").addEventListener("click", (e) => {
      const b = e.target.closest("[data-int]");
      if (!b) return;
      const k = b.dataset.int;
      st.interests = st.interests.includes(k) ? st.interests.filter((x) => x !== k) : [...st.interests, k];
      b.setAttribute("aria-pressed", String(st.interests.includes(k)));
    });

    const syncSteppers = () => {
      $("#days").textContent = st.days;
      $("#trav").textContent = st.trav;
      $$('[data-step="days"]')[0].disabled = st.days <= 1;
      $$('[data-step="days"]')[1].disabled = st.days >= 21;
      $$('[data-step="trav"]')[0].disabled = st.trav <= 1;
      $$('[data-step="trav"]')[1].disabled = st.trav >= 12;
    };
    $$("[data-step]").forEach((b) =>
      b.addEventListener("click", () => {
        const key = b.dataset.step;
        const by = +b.dataset.by;
        if (key === "days") st.days = Math.max(1, Math.min(21, st.days + by));
        else st.trav = Math.max(1, Math.min(12, st.trav + by));
        syncSteppers();
        $("#f-days").classList.remove("has-error");
      })
    );
    const start = $("#start");
    start.min = DH.iso(Date.now());
    start.addEventListener("change", () => (st.start = start.value || st.start));

    DH.segmented($("#pace"), (v) => (st.pace = v));
    DH.segmented($("#budget"), (v) => (st.budget = v));

    $("#pf").addEventListener("submit", (e) => {
      e.preventDefault();
      go();
    });

    // prefill from the URL: ?d=jaipur,udaipur&n=5&s=2026-12-20&i=heritage,food&p=relaxed&b=comfort&t=2, or ?load=<saved id>
    const saved = DH.qs("load") && DH.store.get("plans", []).find((x) => x.id === DH.qs("load"));
    const q = new URLSearchParams(location.search);
    const fromUrl = saved
      ? saved.params
      : { d: (q.get("d") || "").split(",").filter(DH.dest), n: +q.get("n") || 0, s: q.get("s"), i: (q.get("i") || "").split(",").filter(Boolean), p: q.get("p"), b: q.get("b"), t: +q.get("t") || 0 };
    if (fromUrl.d.length) st.stops = fromUrl.d.slice(0, 5);
    if (fromUrl.n) st.days = Math.max(st.stops.length || 1, Math.min(21, fromUrl.n));
    else if (st.stops.length) st.days = Math.min(21, st.stops.reduce((s, x) => s + DH.dest(x).idealDays, 0));
    if (fromUrl.s && fromUrl.s >= DH.iso(Date.now())) st.start = fromUrl.s;
    if (fromUrl.i?.length) st.interests = fromUrl.i.filter((x) => INTERESTS.some((i) => i[0] === x));
    if (PACE[fromUrl.p]) st.pace = fromUrl.p;
    if (DAILY[fromUrl.b]) st.budget = fromUrl.b;
    if (fromUrl.t) st.trav = Math.min(12, fromUrl.t);
    $$("#pace button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === st.pace)));
    $$("#budget button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === st.budget)));
    $$("#pace button, #budget button").forEach((b) => b.getAttribute("aria-pressed") === "true" && b.click());
    start.value = st.start;
    drawPicked();
    drawInterests();
    syncSteppers();
    if (saved) {
      plan = saved;
      render();
    } else if (st.stops.length) go(true);
  }

  function go(quiet) {
    let bad = false;
    if (!st.stops.length) {
      $("#f-dest").classList.add("has-error");
      bad = true;
    }
    if (st.days < st.stops.length) {
      $("#f-days").classList.add("has-error");
      bad = true;
    }
    if (bad) return;
    skeleton();
    if (!quiet && window.innerWidth < 1081) DH.scrollTo(out, -90);
    setTimeout(
      () => {
        plan = build();
        render();
      },
      DH.reduced ? 0 : 650
    );
  }

  /* ---------- actions ---------- */
  out.addEventListener("click", async (e) => {
    const sw = e.target.closest("[data-swap]");
    if (sw) return swap(+sw.closest(".dayc").dataset.d, +sw.dataset.swap);
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "save") {
      const plans = DH.store.get("plans", []).filter((x) => x.id !== plan.id);
      plans.unshift(plan);
      if (DH.store.set("plans", plans.slice(0, 30))) {
        DH.updateTripCount();
        DH.toast("Saved to My trips");
      }
    } else if (act === "share") {
      const p = plan.params;
      const url = `${location.origin}${location.pathname}?d=${p.d.join(",")}&n=${p.n}&s=${p.s}&i=${p.i.join(",")}&p=${p.p}&b=${p.b}&t=${p.t}`;
      try {
        await navigator.clipboard.writeText(url);
        DH.toast("Link copied. Anyone with it sees this plan.");
      } catch (err) {
        history.replaceState(null, "", url);
        DH.toast("Copy the link from the address bar.", "ph-info");
      }
    } else if (act === "print") window.print();
  });

  DH.ready(() => {
    setupForm();
    window.addEventListener("dh:lang", () => {
      if (plan) render();
    });
  });
})();
