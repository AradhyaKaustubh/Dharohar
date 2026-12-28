/* My trips: tickets (with cancel), saved plans (open or delete), and the visitor's own archive records. */
(function () {
  const { $, $$, esc } = DH;
  let tab = ["tickets", "plans", "records"].includes(DH.qs("tab")) ? DH.qs("tab") : "tickets";
  let pending = null;

  const data = () => ({ tickets: DH.store.get("tickets", []), plans: DH.store.get("plans", []), records: DH.store.get("records", []) });

  function draw(animate) {
    const d = data();
    $$("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
    $$("[data-count]").forEach((el) => (el.textContent = d[el.dataset.count].length || ""));
    const pane = $("#pane");
    if (tab === "tickets") {
      const upcoming = d.tickets.filter((t) => t.status !== "cancelled" && t.date >= DH.iso(new Date()));
      const rest = d.tickets.filter((t) => !upcoming.includes(t));
      pane.innerHTML = d.tickets.length
        ? `<div class="trip-list">${[...upcoming, ...rest]
            .map(
              (t) => `<div>${DH.ticketHTML(t)}
              <div class="trip-actions">
                <button class="btn btn--sm" data-print="${esc(t.id)}"><i class="ph ph-printer"></i> Print</button>
                ${t.status !== "cancelled" && t.date >= DH.iso(new Date()) ? `<button class="btn btn--ghost btn--sm" data-cancel="${esc(t.id)}">Cancel booking</button>` : ""}
                ${t.status === "cancelled" ? `<button class="btn btn--ghost btn--sm" data-remove-ticket="${esc(t.id)}">Remove from list</button>` : ""}
              </div></div>`
            )
            .join("")}</div>`
        : emptyState("ph-ticket", "No tickets yet", "Book entry to a monument and the e-ticket lands here, ready to show at the gate.", "book.html", "Book a ticket");
    } else if (tab === "plans") {
      pane.innerHTML = d.plans.length
        ? `<div class="plan-cards">${d.plans
            .map(
              (p) => `<article class="plan-card">
              <p class="mono muted">${DH.fmtDate(p.params.s, { day: "numeric", month: "short", year: "numeric" })}, ${p.params.t} ${p.params.t === 1 ? "traveller" : "travellers"}</p>
              <h3>${esc(p.title)}</h3>
              <p>${p.days.length} days, ${p.days.reduce((n, x) => n + x.items.filter((i) => i.type === "act" || i.type === "exp").length, 0)} stops planned, ${p.params.p} pace.</p>
              <div class="trip-actions"><a class="btn btn--sm" href="plan.html?load=${esc(p.id)}">Open plan <i class="ph ph-arrow-right"></i></a><button class="btn btn--ghost btn--sm" data-del-plan="${esc(p.id)}">Delete</button></div>
            </article>`
            )
            .join("")}</div>`
        : emptyState("ph-map-trifold", "No saved plans", "Build a plan, press Save, and it waits here for you.", "plan.html", "Plan a trip");
    } else {
      pane.innerHTML = d.records.length
        ? `<div class="grid-cards" style="margin-top:28px">${d.records
            .map(
              (r) => `<article class="cr-card">${r.photo ? `<div class="media"><img src="${r.photo}" alt="${esc(r.title)}"></div>` : ""}
              <div class="card__meta"><span class="mono">${esc(r.id)}</span><span class="tag tag--accent">${esc(r.status)}</span></div>
              <h3>${esc(r.title)}</h3><p class="small muted">${esc(r.type)}, ${esc(r.place)}, ${esc(DH.stateName(r.state))}</p><p>${esc(r.desc)}</p></article>`
            )
            .join("")}</div>`
        : emptyState("ph-users-three", "You have not added anything yet", "Add a place, festival, craft or recipe you know to the archive.", "heritage.html#contribute", "Add a record");
    }
    if (animate && !DH.reduced) gsap.from(pane.children[0]?.children || [], { y: 26, opacity: 0, duration: 0.8, stagger: 0.06, ease: "expo.out" });
    ScrollTrigger.refresh();
  }
  const emptyState = (icon, h, p, href, cta) =>
    `<div class="empty" style="margin-top:28px"><i class="ph ${icon}"></i><h3>${h}</h3><p>${p}</p><a class="btn btn--sm" href="${href}">${cta} <i class="ph ph-arrow-right"></i></a></div>`;

  function ask(title, body, yes, fn) {
    $("#confirm-h").textContent = title;
    $("#confirm-p").textContent = body;
    $("#confirm-yes").textContent = yes;
    pending = fn;
    DH.open($("#confirm"));
  }

  DH.ready(() => {
    draw(false);
    window.addEventListener("dh:lang", () => draw(false));
    $(".tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]");
      if (!b || b.dataset.tab === tab) return;
      tab = b.dataset.tab;
      history.replaceState(null, "", `trips.html?tab=${tab}`);
      draw(true);
    });
    $("#confirm-yes").addEventListener("click", () => {
      const fn = pending;
      pending = null;
      DH.close();
      fn?.();
    });
    $("#pane").addEventListener("click", (e) => {
      const c = e.target.closest("[data-cancel]");
      if (c) {
        const t = data().tickets.find((x) => x.id === c.dataset.cancel);
        return ask(`Cancel ${t.name}?`, `Booking ${t.id} for ${DH.fmtDate(t.date)} will be cancelled and the QR code will stop working. This cannot be undone.`, "Cancel booking", () => {
          const all = data().tickets.map((x) => (x.id === t.id ? { ...x, status: "cancelled" } : x));
          DH.store.set("tickets", all);
          DH.updateTripCount();
          draw(false);
          DH.toast("Booking cancelled. In a real system the refund would start now.", "ph-info");
        });
      }
      const r = e.target.closest("[data-remove-ticket]");
      if (r) {
        DH.store.set("tickets", data().tickets.filter((x) => x.id !== r.dataset.removeTicket));
        return draw(true);
      }
      const dp = e.target.closest("[data-del-plan]");
      if (dp) {
        const p = data().plans.find((x) => x.id === dp.dataset.delPlan);
        return ask("Delete this plan?", `"${p.title}" will be removed from this browser.`, "Delete plan", () => {
          DH.store.set("plans", data().plans.filter((x) => x.id !== p.id));
          DH.updateTripCount();
          draw(true);
        });
      }
      const pr = e.target.closest("[data-print]");
      if (pr) {
        // print only the chosen ticket
        const keep = pr.closest(".trip-list > div");
        $$(".trip-list > div").forEach((d) => d !== keep && d.classList.add("no-print"));
        window.print();
        $$(".trip-list > div").forEach((d) => d.classList.remove("no-print"));
      }
    });
  });
})();
