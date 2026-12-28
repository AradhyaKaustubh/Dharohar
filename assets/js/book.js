/* Monument ticket booking: monument, date and entry time, visitors, details, demo payment, QR e-ticket. */
(function () {
  const { $, $$, esc } = DH;
  const STEPS = ["Monument", "Date", "Visitors", "Details", "Pay"];
  const ADDONS = [
    { id: "audio", icon: "ph-headphones", name: "Audio guide", note: "₹150 per visitor, in Hindi or English", price: (n) => 150 * n },
    { id: "guide", icon: "ph-user-sound", name: "Licensed guide", note: "₹950 for your group, about 2 hours", price: () => 950 },
    { id: "video", icon: "ph-video-camera", name: "Video camera", note: "₹25, required for filming inside", price: () => 25 },
  ];
  const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z]/g, "");

  /* ---------- catalogue: archive sites with tickets, then the team's ASI list ---------- */
  const sites = (DH.sites || []).filter((s) => s.ticket);
  const alias = {};
  const asi = (DH.asi || []).filter((a) => {
    const hit = sites.find((s) => norm(a.name) === norm(s.name) || norm(a.name).startsWith(norm(s.name)));
    if (hit) alias["asi:" + a.id] = "site:" + hit.id;
    return !hit;
  });
  const CAT = [
    ...sites.map((s) => ({ key: "site:" + s.id, name: s.name, state: s.state, place: s.place, img: DH.img("sites", s.id), ticket: s.ticket, closed: s.closed, hours: s.hours, whs: !!s.unesco })),
    ...asi.map((a) => ({ key: "asi:" + a.id, name: a.name, state: a.state, place: `${a.circle} circle`, img: a.img ? "assets/img/" + a.img : "", ticket: { indian: 25, saarc: 25, foreign: 300 }, closed: null, hours: "Sunrise to sunset", whs: false })),
  ];
  const byKey = Object.fromEntries(CAT.map((c) => [c.key, c]));
  const find = (k) => byKey[alias[k] || k];

  const B = { step: 0, site: null, date: null, slot: null, vis: { indian: 1, saarc: 0, foreign: 0, child: 0 }, addons: {}, lead: { name: "", email: "", phone: "", idType: "Aadhaar", idLast4: "" }, pay: "upi", ticket: null };
  let monQuery = "";
  let monState = "";
  let monLimit = 24;
  let calMonth = null;

  /* ---------- pricing ---------- */
  const priceOf = (who) => (who === "child" ? 0 : who === "saarc" ? B.site.ticket.saarc ?? B.site.ticket.indian : B.site.ticket[who] ?? 0);
  const people = () => B.vis.indian + B.vis.saarc + B.vis.foreign + B.vis.child;
  const totals = () => {
    if (!B.site) return { tickets: 0, extras: 0, total: 0 };
    const tickets = ["indian", "saarc", "foreign"].reduce((s, k) => s + B.vis[k] * priceOf(k), 0);
    const extras = ADDONS.reduce((s, a) => s + (B.addons[a.id] ? a.price(people()) : 0), 0);
    return { tickets, extras, total: tickets + extras };
  };

  /* ---------- crowd guess for a slot: weekends and late mornings are busier ---------- */
  const crowd = (date, slot) => {
    const wk = [0, 6].includes(new Date(date).getDay()) ? 1 : 0;
    const lvl = Math.min(2, slot.base + wk);
    return [
      ["quiet", "Usually quiet"],
      ["steady", "Usually steady"],
      ["busy", "Usually busy"],
    ][lvl];
  };
  const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const isClosed = (d) => B.site?.closed && String(B.site.closed).includes(WEEK[d.getDay()]);

  /* ---------- steps ---------- */
  const can = (i) => (i === 0 ? true : i === 1 ? !!B.site : i === 2 ? !!(B.site && B.date && B.slot) : i === 3 ? can(2) && people() > 0 && people() - B.vis.child > 0 : i === 4 ? can(3) && validLead(true) : false);
  function drawSteps() {
    $("#steps").innerHTML = STEPS.map(
      (s, i) => `<button class="${i === B.step ? "is-on" : i < B.step ? "is-done" : ""}" data-go="${i}" ${i < B.step && B.step < 5 ? "" : "disabled"}><span class="n">${i < B.step ? '<i class="ph ph-check"></i>' : i + 1}</span>${s}</button>`
    ).join("");
  }
  function go(i) {
    B.step = i;
    drawSteps();
    drawStep();
    drawSummary();
    if (window.scrollY > 300) DH.scrollTo($("#steps"), -100);
  }
  $("#steps").addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b && !b.disabled) go(+b.dataset.go);
  });

  const nav = (back, nextLabel, ok) =>
    `<div class="step-nav">${back ? `<button class="btn btn--ghost" data-back><i class="ph ph-arrow-left"></i> Back</button>` : "<span></span>"}${
      nextLabel ? `<button class="btn${ok ? "" : " is-disabled"}" data-next ${ok ? "" : 'aria-disabled="true"'}>${nextLabel} <i class="ph ph-arrow-right"></i></button>` : ""
    }</div>`;

  function drawStep() {
    const el = $("#step");
    const html = [stepMonument, stepDate, stepVisitors, stepDetails, stepPay, stepDone][B.step]();
    el.innerHTML = `<div class="step">${html}</div>`;
    if (!DH.reduced) gsap.from([...$(".step", el).children].filter((c) => !c.classList.contains("eticket")), { y: 18, opacity: 0, duration: 0.7, stagger: 0.05, ease: "expo.out" });
    afterDraw[B.step]?.();
  }

  function stepMonument() {
    const states = [...new Set(CAT.map((c) => c.state))].sort((a, b) => DH.stateName(a).localeCompare(DH.stateName(b)));
    return `<h2>Choose a monument</h2><p class="muted">${CAT.length} places, World Heritage Sites first. Search by name, town or state.</p>
      <div class="toolbar">
        <label class="search"><span class="sr-only">Search monuments</span><i class="ph ph-magnifying-glass"></i><input class="input" id="mq" value="${esc(monQuery)}" placeholder="Taj Mahal, Hampi, Golconda"></label>
        <label class="sr-only" for="ms">State</label>
        <select class="input" id="ms"><option value="">All states</option>${states.map((s) => `<option value="${s}" ${s === monState ? "selected" : ""}>${esc(DH.stateName(s))}</option>`).join("")}</select>
      </div>
      <div class="mon-list" id="mons"></div>
      <div class="load-more" id="more"></div>`;
  }
  function drawMons() {
    const q = monQuery.trim().toLowerCase();
    const list = CAT.filter((c) => (!monState || c.state === monState) && (!q || `${c.name} ${c.place} ${DH.stateName(c.state)}`.toLowerCase().includes(q)));
    $("#mons").innerHTML = list.length
      ? list
          .slice(0, monLimit)
          .map(
            (c) => `<button class="mon${B.site?.key === c.key ? " is-on" : ""}" data-key="${c.key}">
          <div class="media">${c.img ? `<img src="${c.img}" alt="" loading="lazy">` : ""}</div>
          <div><h3>${esc(c.name)}</h3><p>${esc(DH.stateName(c.state))}${c.whs ? " · World Heritage" : ""}</p></div>
          <span class="price">${DH.inr(c.ticket.indian)}</span></button>`
          )
          .join("")
      : `<div class="empty" style="grid-column:1/-1"><i class="ph ph-magnifying-glass"></i><h3>No monument found</h3><p>Try another spelling, or clear the state filter.</p></div>`;
    $$("#mons .media").forEach((m) => !m.querySelector("img") && (m.classList.add("img-missing"), (m.dataset.initial = DH.initial(m.nextElementSibling.textContent))));
    $("#more").innerHTML = list.length > monLimit ? `<button class="btn btn--ghost btn--sm" id="more-btn">Show ${Math.min(24, list.length - monLimit)} more of ${list.length - monLimit}</button>` : "";
  }

  function stepDate() {
    return `<h2>Pick a day and entry time</h2><p class="muted">${esc(B.site.name)} is open ${esc(B.site.hours.charAt(0).toLowerCase() + B.site.hours.slice(1))}${B.site.closed ? `, closed on ${esc(B.site.closed)}` : ""}.</p>
      <div class="date-pane"><div class="cal" id="cal"></div><div class="slot-opts" id="slots"></div></div>
      ${nav(true, "Continue", can(2))}`;
  }
  function drawCal() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const max = new Date(today.getTime() + 90 * 864e5);
    const m = calMonth;
    const first = new Date(m.getFullYear(), m.getMonth(), 1);
    const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7;
    const dow = DH.getDow ? DH.getDow() : ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
    const months = DH.getMonths ? DH.getMonths() : DH.months;
    let cells = dow.map((d) => `<span class="cal__dow">${d}</span>`).join("");
    cells += "<span></span>".repeat(lead);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(m.getFullYear(), m.getMonth(), d);
      const iso = DH.iso(dt);
      const closed = isClosed(dt);
      const off = dt < today || dt > max || closed;
      cells += `<button class="cal__day${iso === B.date ? " is-on" : ""}${iso === DH.iso(today) ? " is-today" : ""}${closed ? " is-closed" : ""}" data-date="${iso}" ${off ? "disabled" : ""} ${closed ? `title="Closed on ${WEEK[dt.getDay()]}s"` : ""}>${d}</button>`;
    }
    const prevOk = m > new Date(today.getFullYear(), today.getMonth(), 1);
    const nextOk = new Date(m.getFullYear(), m.getMonth() + 1, 1) <= max;
    $("#cal").innerHTML = `<div class="cal__head"><button data-cal="-1" aria-label="Previous month" ${prevOk ? "" : "disabled"}><i class="ph ph-caret-left"></i></button><strong>${months[m.getMonth()]} ${m.getFullYear()}</strong><button data-cal="1" aria-label="Next month" ${nextOk ? "" : "disabled"}><i class="ph ph-caret-right"></i></button></div>
      <div class="cal__grid">${cells}</div><p class="cal-note">Tickets open 90 days ahead.${B.site.closed ? ` Struck-out days are closures.` : ""}</p>`;
  }
  function drawSlots() {
    $("#slots").innerHTML = B.date
      ? `<span class="field-label">Entry time on ${DH.fmtDate(B.date, { weekday: "long", day: "numeric", month: "long" })}</span>` +
        DH.SLOTS.map((s) => {
          const [k, label] = crowd(B.date, s);
          return `<button class="opt${B.slot === s.id ? " is-on" : ""}" data-slot="${s.id}"><span><strong>${s.label}</strong><small>Enter any time in this window</small></span><span class="crowd crowd--${k}">${label}</span></button>`;
        }).join("")
      : `<div class="empty" style="padding:40px 20px"><i class="ph ph-calendar-dots"></i><p>Pick a day to see entry times.</p></div>`;
  }

  function stepVisitors() {
    const rows = [
      ["indian", "Indian citizens", "With any government photo ID"],
      ["saarc", "SAARC and BIMSTEC visitors", "Nepal, Bhutan, Bangladesh and others"],
      ["foreign", "Foreign nationals", "Show your passport at the gate"],
      ["child", "Children under 15", "Free for every nationality"],
    ];
    return `<h2>Who is coming</h2><p class="muted">Up to 10 tickets in one booking. At least one adult has to come along.</p>
      <div class="vis">${rows
        .map(
          ([k, l, h]) => `<div class="vis__row"><div><strong>${l}</strong><small>${h}${k !== "child" ? `, ${DH.inr(priceOf(k))} each` : ""}</small></div>
        <div class="stepper"><button type="button" data-vis="${k}" data-by="-1" aria-label="One fewer" ${B.vis[k] <= 0 ? "disabled" : ""}><i class="ph ph-minus"></i></button><output>${B.vis[k]}</output><button type="button" data-vis="${k}" data-by="1" aria-label="One more" ${people() >= 10 ? "disabled" : ""}><i class="ph ph-plus"></i></button></div></div>`
        )
        .join("")}</div>
      <h3 style="font-size:1.4rem;margin-top:36px">Add to your visit</h3>
      <div class="addons">${ADDONS.map(
        (a) => `<label class="addon"><input type="checkbox" data-addon="${a.id}" ${B.addons[a.id] ? "checked" : ""}><i class="ph ${a.icon}"></i><strong>${a.name}</strong><small>${a.note}</small></label>`
      ).join("")}</div>
      ${people() - B.vis.child === 0 && people() > 0 ? '<p class="warn" style="margin-top:16px"><i class="ph ph-warning-circle"></i>Children need an adult with them. Add at least one adult ticket.</p>' : ""}
      ${nav(true, "Continue", can(3))}`;
  }

  const LEAD_RULES = {
    name: (v) => v.trim().length >= 3 || "Enter the name on your ID.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter an email address like name@example.com.",
    phone: (v) => /^[6-9]\d{9}$/.test(v.replace(/\D/g, "").slice(-10)) || "Enter a 10-digit Indian mobile number.",
    idLast4: (v) => /^\d{4}$/.test(v.trim()) || "Enter the last four digits of the ID you will carry.",
  };
  function validLead(silent) {
    let ok = true;
    for (const [k, rule] of Object.entries(LEAD_RULES)) {
      const r = rule(B.lead[k] || "");
      if (r !== true) {
        ok = false;
        if (!silent) {
          const f = $(`[data-field="${k}"]`);
          f?.classList.add("has-error");
          f && ($(".error", f).textContent = r);
        }
      }
    }
    if (!silent && !$("#agree")?.checked) {
      ok = false;
      $("#agree-f")?.classList.add("has-error");
    }
    return ok && (silent || $("#agree").checked);
  }
  function stepDetails() {
    const f = (k, label, type, auto, help = "", extra = "") => `<div class="field" data-field="${k}"><label for="l-${k}">${label}</label><input class="input" id="l-${k}" name="${k}" type="${type}" autocomplete="${auto}" value="${esc(B.lead[k])}" ${extra}>${help ? `<p class="help">${help}</p>` : ""}<p class="error"></p></div>`;
    return `<h2>Lead visitor</h2><p class="muted">The tickets are issued in this name. Bring the same ID to the gate.</p>
      <form class="form-card" id="lead" novalidate>
        ${f("name", "Full name", "text", "name")}
        <div class="form-2">${f("email", "Email", "email", "email", "The e-ticket goes here.")}${f("phone", "Mobile number", "tel", "tel-national", "10 digits, no country code.", 'inputmode="numeric" maxlength="14"')}</div>
        <div class="form-2">
          <div class="field"><label for="l-idType">ID you will carry</label><select class="input" id="l-idType" name="idType">${["Aadhaar", "Passport", "Driving licence", "Voter ID", "PAN card"].map((x) => `<option ${x === B.lead.idType ? "selected" : ""}>${x}</option>`).join("")}</select></div>
          ${f("idLast4", "Last four digits of that ID", "text", "off", "Only the last four digits are kept, to match you at the gate.", 'inputmode="numeric" maxlength="4"')}
        </div>
        <div class="field" id="agree-f"><label class="check"><input type="checkbox" id="agree" ${B.agree ? "checked" : ""}> I will follow the site's rules: no touching carvings, no drones, no litter.</label><p class="error">Please agree to the visitor rules to continue.</p></div>
      </form>
      ${nav(true, "Continue to payment", true)}`;
  }

  function stepPay() {
    const t = totals();
    return `<h2>Pay ${DH.inr(t.total)}</h2>
      <p class="demo-note"><i class="ph ph-shield-check"></i><span>This is a demo payment for the project. No money moves and nothing you type here leaves this page.</span></p>
      <div class="segmented" id="paym" style="margin-bottom:20px"><button type="button" data-value="upi" aria-pressed="${B.pay === "upi"}">UPI</button><button type="button" data-value="card" aria-pressed="${B.pay === "card"}">Card</button></div>
      <form class="form-card" id="payf" novalidate>
        <div data-pane="upi" ${B.pay === "upi" ? "" : "hidden"}>
          <div class="field" data-field="upi"><label for="upi">UPI ID</label><input class="input" id="upi" placeholder="yourname@okbank" autocomplete="off"><p class="help">You would approve the request in your UPI app.</p><p class="error">Enter a UPI ID like name@bank.</p></div>
        </div>
        <div data-pane="card" ${B.pay === "card" ? "" : "hidden"} style="display:grid;gap:16px">
          <div class="field" data-field="cname"><label for="cname">Name on card</label><input class="input" id="cname" autocomplete="off"><p class="error">Enter the name on the card.</p></div>
          <div class="field" data-field="cnum"><label for="cnum">Card number</label><input class="input" id="cnum" inputmode="numeric" placeholder="4111 1111 1111 1111" autocomplete="off" maxlength="23"><p class="error">That card number does not look right.</p></div>
          <div class="form-2">
            <div class="field" data-field="cexp"><label for="cexp">Expiry</label><input class="input" id="cexp" placeholder="MM/YY" inputmode="numeric" maxlength="5" autocomplete="off"><p class="error">Enter a future date as MM/YY.</p></div>
            <div class="field" data-field="ccvv"><label for="ccvv">CVV</label><input class="input" id="ccvv" inputmode="numeric" maxlength="4" autocomplete="off"><p class="error">Three or four digits.</p></div>
          </div>
        </div>
        <button class="btn btn--accent btn--block" type="submit" data-magnetic>Pay ${DH.inr(t.total)} <i class="ph ph-lock-simple"></i></button>
      </form>
      ${nav(true, "", true)}`;
  }

  function stepDone() {
    const t = B.ticket;
    return `<div class="done-head"><i class="ph-fill ph-check-circle"></i><h2>You are booked.</h2><p class="muted">A copy is saved in My trips. Booking ${esc(t.id)} for ${esc(t.lead.email)}.</p>
      <div class="row"><button class="btn" data-print><i class="ph ph-printer"></i> Print or save as PDF</button><a class="btn btn--ghost" href="trips.html">Open My trips</a><button class="btn btn--ghost" data-again>Book another</button></div></div>
      ${DH.ticketHTML(t)}`;
  }

  /* ---------- per-step wiring ---------- */
  const afterDraw = {
    0() {
      drawMons();
      $("#mq").addEventListener("input", (e) => {
        monQuery = e.target.value;
        monLimit = 24;
        drawMons();
      });
      $("#ms").addEventListener("change", (e) => {
        monState = e.target.value;
        monLimit = 24;
        drawMons();
      });
    },
    1() {
      const d = B.date ? new Date(B.date) : new Date();
      calMonth = calMonth || new Date(d.getFullYear(), d.getMonth(), 1);
      drawCal();
      drawSlots();
    },
    3() {
      $("#lead").addEventListener("input", (e) => {
        const k = e.target.name;
        if (k) {
          B.lead[k] = e.target.value;
          e.target.closest(".field")?.classList.remove("has-error");
        }
      });
      $("#l-idType").addEventListener("change", (e) => (B.lead.idType = e.target.value));
      $("#agree").addEventListener("change", (e) => {
        B.agree = e.target.checked;
        $("#agree-f").classList.remove("has-error");
      });
    },
    4() {
      DH.segmented($("#paym"), (v) => {
        B.pay = v;
        $$("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== v));
      });
      const num = $("#cnum");
      num.addEventListener("input", () => (num.value = num.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim()));
      const exp = $("#cexp");
      exp.addEventListener("input", () => {
        const v = exp.value.replace(/\D/g, "").slice(0, 4);
        exp.value = v.length > 2 ? v.slice(0, 2) + "/" + v.slice(2) : v;
      });
      $("#payf").addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("has-error"));
      $("#payf").addEventListener("submit", (e) => {
        e.preventDefault();
        if (!checkPay()) return;
        pay();
      });
      DH.magnetic($("#step"));
    },
  };

  const luhn = (n) => {
    let s = 0;
    [...n].reverse().forEach((d, i) => {
      let x = +d;
      if (i % 2) {
        x *= 2;
        if (x > 9) x -= 9;
      }
      s += x;
    });
    return n.length >= 13 && s % 10 === 0;
  };
  function checkPay() {
    const bad = (k, cond) => {
      $(`[data-field="${k}"]`).classList.toggle("has-error", !cond);
      return cond;
    };
    if (B.pay === "upi") return bad("upi", /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test($("#upi").value.trim()));
    const [mm, yy] = $("#cexp").value.split("/").map(Number);
    const now = new Date();
    const expOk = mm >= 1 && mm <= 12 && yy >= 0 && new Date(2000 + yy, mm, 0) >= new Date(now.getFullYear(), now.getMonth(), 1);
    return [bad("cname", $("#cname").value.trim().length >= 2), bad("cnum", luhn($("#cnum").value.replace(/\D/g, ""))), bad("cexp", expOk), bad("ccvv", /^\d{3,4}$/.test($("#ccvv").value))].every(Boolean);
  }

  function pay() {
    $("#step").innerHTML = `<div class="paying"><span class="paying__ring"></span><h2 class="display-s">Confirming with ${B.pay === "upi" ? "your UPI app" : "your bank"}</h2><p class="muted">Demo mode, so this takes a moment and charges nothing.</p></div>`;
    setTimeout(
      () => {
        const t = totals();
        B.ticket = {
          id: "DH-" + Date.now().toString(36).toUpperCase().slice(-6),
          key: B.site.key,
          name: B.site.name,
          img: B.site.img,
          state: B.site.state,
          date: B.date,
          slot: B.slot,
          vis: { ...B.vis },
          addons: Object.keys(B.addons).filter((k) => B.addons[k]),
          total: t.total,
          lead: { name: B.lead.name.trim(), email: B.lead.email.trim(), idType: B.lead.idType, idLast4: B.lead.idLast4 },
          pay: B.pay,
          created: new Date().toISOString(),
          status: "confirmed",
        };
        const all = DH.store.get("tickets", []);
        all.unshift(B.ticket);
        DH.store.set("tickets", all);
        DH.updateTripCount();
        go(5);
        if (!DH.reduced) {
          gsap.fromTo(".eticket", { y: 60, rotate: -2, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay: 0.15 });
          gsap.fromTo(".eticket__qr", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.6)", delay: 0.6 });
        }
      },
      DH.reduced ? 200 : 1900
    );
  }

  /* ---------- clicks across steps ---------- */
  $("#step").addEventListener("click", (e) => {
    const t = e.target;
    const mon = t.closest("[data-key]");
    if (mon) {
      const site = find(mon.dataset.key);
      if (B.site?.key !== site.key) {
        B.site = site;
        B.date = null;
        B.slot = null;
        calMonth = null;
      }
      return go(1);
    }
    if (t.closest("#more-btn")) {
      monLimit += 24;
      return drawMons();
    }
    const cal = t.closest("[data-cal]");
    if (cal) {
      calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + +cal.dataset.cal, 1);
      return drawCal();
    }
    const day = t.closest("[data-date]");
    if (day && !day.disabled) {
      B.date = day.dataset.date;
      drawCal();
      drawSlots();
      if (!DH.reduced) gsap.from("#slots .opt", { x: 20, opacity: 0, stagger: 0.05, duration: 0.6, ease: "expo.out" });
      refreshNext();
      return drawSummary();
    }
    const slot = t.closest("[data-slot]");
    if (slot) {
      B.slot = slot.dataset.slot;
      drawSlots();
      refreshNext();
      return drawSummary();
    }
    const vis = t.closest("[data-vis]");
    if (vis && !vis.disabled) {
      const k = vis.dataset.vis;
      B.vis[k] = Math.max(0, Math.min(10, B.vis[k] + +vis.dataset.by));
      if (people() > 10) B.vis[k]--;
      drawStep();
      return drawSummary();
    }
    if (t.closest("[data-back]")) return go(B.step - 1);
    if (t.closest("[data-next]")) {
      if (B.step === 3) {
        if (!validLead(false)) return DH.toast("A few details need fixing.", "ph-warning");
        return go(4);
      }
      if (can(B.step + 1)) return go(B.step + 1);
      return;
    }
    if (t.closest("[data-print]")) return window.print();
    if (t.closest("[data-again]")) {
      Object.assign(B, { site: null, date: null, slot: null, vis: { indian: 1, saarc: 0, foreign: 0, child: 0 }, addons: {}, ticket: null });
      return go(0);
    }
  });
  $("#step").addEventListener("change", (e) => {
    const a = e.target.closest("[data-addon]");
    if (a) {
      B.addons[a.dataset.addon] = a.checked;
      drawSummary();
    }
  });
  function refreshNext() {
    const n = $("[data-next]");
    if (!n) return;
    const ok = can(B.step + 1);
    n.classList.toggle("is-disabled", !ok);
    n.toggleAttribute("aria-disabled", !ok);
  }

  /* ---------- summary ---------- */
  function drawSummary() {
    const s = B.site;
    const el = $("#summary");
    if (!s) {
      el.innerHTML = `<div class="summary__empty"><i class="ph ph-ticket" style="font-size:1.8rem"></i><p style="margin-top:8px">Pick a monument and your booking builds up here.</p></div>`;
      return;
    }
    const t = totals();
    const slot = DH.SLOTS.find((x) => x.id === B.slot);
    el.innerHTML = `<div class="media">${s.img ? `<img src="${s.img}" alt="${esc(s.name)}">` : ""}</div>
      <div class="summary__body">
        <div><h3>${esc(s.name)}</h3><p class="small muted">${esc(DH.stateName(s.state))}</p></div>
        <dl>
          <div><dt>Date</dt><dd>${B.date ? DH.fmtDate(B.date) : "Not picked"}</dd></div>
          <div><dt>Entry</dt><dd>${slot ? slot.label : "Not picked"}</dd></div>
          ${
            B.step >= 2
              ? ["indian", "saarc", "foreign", "child"]
                  .filter((k) => B.vis[k])
                  .map((k) => `<div><dt>${{ indian: "Indian adult", saarc: "SAARC/BIMSTEC adult", foreign: "Foreign adult", child: "Child under 15" }[k]} × ${B.vis[k]}</dt><dd>${k === "child" ? "Free" : DH.inr(B.vis[k] * priceOf(k))}</dd></div>`)
                  .join("") + ADDONS.filter((a) => B.addons[a.id]).map((a) => `<div><dt>${a.name}</dt><dd>${DH.inr(a.price(people()))}</dd></div>`).join("")
              : ""
          }
        </dl>
        ${
          B.step >= 2
            ? `<div class="summary__total"><span class="muted">Total</span><strong>${DH.inr(t.total)}</strong></div>`
            : `<dl class="fee-table"><p>Entry fee per person</p>
                <div><dt>Indian citizens</dt><dd>${DH.inr(priceOf("indian"))}</dd></div>
                <div><dt>SAARC and BIMSTEC</dt><dd>${DH.inr(priceOf("saarc"))}</dd></div>
                <div><dt>Foreign nationals</dt><dd>${DH.inr(priceOf("foreign"))}</dd></div>
                <div><dt>Children under 15</dt><dd>Free</dd></div></dl>
              <div class="summary__total summary__total--wait"><span class="muted">Total</span><strong>Choose visitors next</strong></div>`
        }
        <p class="small muted">Fees follow the ASI's published rates and are shown for planning.${s.ticket.extra ? " " + esc(s.ticket.extra) + "." : ""}</p>
      </div>`;
    const m = $(".media", el);
    if (!s.img) {
      m.classList.add("img-missing");
      m.dataset.initial = DH.initial(s.name);
    }
  }

  DH.ready(() => {
    const pre = DH.qs("site") && find(DH.qs("site"));
    if (pre) {
      B.site = pre;
      const d = DH.qs("date");
      if (d && d >= DH.iso(new Date()) && !isClosed(new Date(d))) B.date = d;
      B.step = 1;
    }
    drawSteps();
    drawStep();
    drawSummary();
    window.addEventListener("dh:lang", () => {
      drawSteps();
      drawStep();
      drawSummary();
    });
  });
})();
