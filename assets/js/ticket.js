/* E-ticket rendering shared by the booking page and My trips. Uses qrcode-generator for a real, scannable QR. */
(function () {
  const DH = window.DH;
  const { esc } = DH;

  DH.qrSvg = (text) => {
    if (!window.qrcode) return "";
    const qr = window.qrcode(0, "M");
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  };

  DH.SLOTS = [
    { id: "early", label: "Opening to 10:00", base: 0 },
    { id: "late", label: "10:00 to 13:00", base: 2 },
    { id: "noon", label: "13:00 to 16:00", base: 1 },
    { id: "eve", label: "16:00 to closing", base: 1 },
  ];

  DH.visitorLine = (v) =>
    [
      [v.indian, "Indian"],
      [v.saarc, "SAARC/BIMSTEC"],
      [v.foreign, "foreign"],
      [v.child, v.child === 1 ? "child" : "children"],
    ]
      .filter(([n]) => n)
      .map(([n, l]) => `${n} ${l}`)
      .join(", ");

  DH.ticketHTML = (t) => {
    const slot = DH.SLOTS.find((s) => s.id === t.slot);
    const count = t.vis.indian + t.vis.saarc + t.vis.foreign + t.vis.child;
    return `<article class="eticket${t.status === "cancelled" ? " is-cancelled" : ""}" data-ticket="${esc(t.id)}">
      ${t.status === "cancelled" ? '<span class="stamp">Cancelled</span>' : ""}
      <div class="eticket__main">
        <div class="eticket__band">${t.img ? `<img src="${esc(t.img)}" alt="">` : ""}<h3>${esc(t.name)}</h3></div>
        <dl class="eticket__info">
          <div><dt>Date</dt><dd>${DH.fmtDate(t.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</dd></div>
          <div><dt>Entry</dt><dd>${esc(slot ? slot.label : t.slot)}</dd></div>
          <div><dt>Visitors</dt><dd>${count}</dd></div>
          <div><dt>Lead visitor</dt><dd>${esc(t.lead.name)}</dd></div>
          <div><dt>Tickets</dt><dd>${esc(DH.visitorLine(t.vis))}</dd></div>
          <div><dt>Paid</dt><dd>${DH.inr(t.total)}</dd></div>
        </dl>
      </div>
      <div class="eticket__stub">
        <div class="eticket__qr" role="img" aria-label="QR code for booking ${esc(t.id)}">${DH.qrSvg(`DHAROHAR|${t.id}|${t.key}|${t.date}|${t.slot}|${count}`)}</div>
        <span class="eticket__id">${esc(t.id)}</span>
        <small class="muted">Show this at the gate with your ${esc(t.lead.idType)}</small>
      </div>
    </article>`;
  };
})();
