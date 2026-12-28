/* Home page: hero, manifesto, map, regions, a day across India, festivals, crafts, quick forms. */
(function () {
  const { $, $$, esc } = DH;

  const REGION_OF = {
    north: ["jammu-kashmir", "ladakh", "himachal-pradesh", "punjab", "chandigarh", "haryana", "uttarakhand", "delhi", "uttar-pradesh"],
    west: ["rajasthan", "gujarat", "dadra-nagar-haveli-daman-diu", "maharashtra", "goa"],
    south: ["karnataka", "kerala", "tamil-nadu", "puducherry", "andhra-pradesh", "telangana"],
    east: ["west-bengal", "odisha", "bihar", "jharkhand"],
    northeast: ["sikkim", "assam", "arunachal-pradesh", "nagaland", "manipur", "mizoram", "tripura", "meghalaya"],
    central: ["madhya-pradesh", "chhattisgarh"],
    islands: ["andaman-nicobar", "lakshadweep"],
  };
  const regionOf = (id) => DH.state(id)?.region || Object.keys(REGION_OF).find((r) => REGION_OF[r].includes(id));

  const REGION_COPY = [
    {
      id: "north",
      sub: "Himalaya, Punjab and the Ganga plain",
      img: "story/ladakh",
      special: "The land climbs from the wheat fields of Punjab and Haryana to the cold desert of Ladakh, with the Ganga crossing Uttar Pradesh below. Varanasi, one of the oldest continuously lived-in cities anywhere, sits on its banks.",
      life: "Delhi runs on its metro and on government jobs, Punjab's villages send their children abroad on student visas, and in Ladakh families still stock barley flour and fuel before the passes close for winter.",
    },
    {
      id: "west",
      sub: "Desert, salt and a long coast",
      img: "story/jaisalmer",
      special: "Rajasthan's hill forts and stepwells, the white salt of the Rann of Kutch, Mumbai's Art Deco seafront and Goa's whitewashed churches all lie within a day or two of each other.",
      life: "Mumbai's local trains carry millions to work every day, and the dabbawalas use them too. Surat cuts and polishes a large share of the world's diamonds, and in Kutch, women still earn a living from mirror-work embroidery.",
    },
    {
      id: "south",
      sub: "Temples, backwaters and spice",
      img: "story/meenakshi",
      special: "Temple towers rise over Madurai and Thanjavur, the boulders of Hampi hold the ruins of an empire, and Kerala's backwaters link villages by canal. Tamil, Telugu, Kannada and Malayalam each have their own script.",
      life: "Bengaluru and Hyderabad fill their tech parks with engineers from every state, Chennai's factories build cars for export, and Kerala runs on Gulf jobs and nurses working abroad. Film stars are taken seriously enough here to have become chief ministers.",
    },
    {
      id: "east",
      sub: "Rivers, rice and old learning",
      img: "story/victoria",
      special: "Bodh Gaya, where the Buddha attained enlightenment, and the ruins of Nalanda are in Bihar. Odisha has the Sun Temple at Konark, and Bengal has Kolkata, Santiniketan and the Sundarbans mangroves.",
      life: "Kolkata had India's first metro and still argues over tea in its addas, Patna's lanes are full of students preparing for government exams, and Odisha's coast has learned to evacuate fast whenever a cyclone comes in.",
    },
    {
      id: "northeast",
      sub: "Eight states between the Himalaya and Myanmar",
      img: "story/root-bridge",
      special: "Khasi villages in Meghalaya grow bridges from living tree roots, Majuli in Assam is a river island of Vaishnavite monasteries, and Nagaland's Hornbill Festival gathers its tribes every December.",
      life: "Shillong is known for its rock bands and football, Mizoram has one of the highest literacy rates in India, and among the Khasi, family property passes through the youngest daughter. Many young people study in Delhi or Bengaluru and come home for Christmas.",
    },
    {
      id: "central",
      sub: "Forests, plateaus and stone",
      img: "story/kanha",
      special: "The rock shelters of Bhimbetka hold paintings thousands of years old, the Great Stupa at Sanchi goes back to Emperor Ashoka, and Khajuraho's temples are covered in carving. Kanha and Bandhavgarh are tiger country.",
      life: "Indore keeps winning India's cleanest city award, Bhopal and Raipur run on government offices, and in Bastar and Mandla, Gond and Baiga families still collect mahua flowers at dawn each spring.",
    },
    {
      id: "islands",
      sub: "Coral, sea and far-off shores",
      img: "story/radhanagar",
      special: "The Andaman and Nicobar Islands lie closer to Myanmar and Indonesia than to the mainland, and Lakshadweep is a scatter of coral atolls off the Kerala coast. Both keep their own languages and ways of life.",
      life: "In Lakshadweep, tuna is caught by pole and line and dried into mas, eaten through the year. Most islanders speak Jeseri, a form of Malayalam, while Minicoy speaks Mahl, written in the Thaana script.",
    },
  ];

  const DAY = [
    { t: "05:30", place: "Varanasi, Uttar Pradesh", img: "story/assi-ghat", h: "Lamps before sunrise", p: "At Assi Ghat, priests begin the morning aarti in the dark with lamps, conch shells and song. Boatmen are already waiting for the first pilgrims.", bg: "#f3cdb8", fg: "#151a3a" },
    { t: "06:30", place: "Madurai, Tamil Nadu", img: "story/kolam", h: "A drawing at every door", p: "Before anyone leaves the house, a kolam is drawn on the doorstep in rice flour. Ants and birds eat it through the day, which is part of the point.", bg: "#f6e2c4", fg: "#151a3a" },
    { t: "10:00", place: "Bagru, Rajasthan", img: "story/bagru", h: "Wood, mud and indigo", p: "Printers press carved wooden blocks onto cotton, using a mud-resist paste called dabu and dyes from indigo and pomegranate rind. The cloth dries in the sun on open ground.", bg: "#e3ecf1", fg: "#151a3a" },
    { t: "12:30", place: "Mumbai, Maharashtra", img: "story/dabbawala", h: "Lunch, on time", p: "Tiffins cooked in homes across the suburbs reach office desks by half past twelve. The dabbawalas sort them by a code painted on each lid and move them by local train.", bg: "#edf1e6", fg: "#151a3a" },
    { t: "14:00", place: "Amritsar, Punjab", img: "story/langar", h: "Anyone may sit down", p: "The langar at the Golden Temple feeds whoever sits on the floor, at any hour, for free. Volunteers roll rotis, stir dal and wash plates in shifts.", bg: "#f3e4b8", fg: "#151a3a" },
    { t: "17:00", place: "Kolkata, West Bengal", img: "story/college-street", h: "Books by the yard", p: "College Street's book stalls run along the pavement by the universities. Second-hand textbooks change hands, and the argument moves upstairs to the Indian Coffee House.", bg: "#eebb8c", fg: "#151a3a" },
    { t: "18:30", place: "Fort Kochi, Kerala", img: "story/chinese-nets", h: "Nets at sunset", p: "Teams of fishermen lower and lift the Chinese fishing nets along the shore, balanced by stone counterweights. Some of the catch is fried at stalls a few steps away.", bg: "#b9493a", fg: "#f6f1ea" },
    { t: "22:00", place: "Hanle, Ladakh", img: "story/hanle", h: "India's first dark sky reserve", p: "On a clear night the Milky Way is plain to the naked eye. The observatory on the hill keeps working while the village sleeps.", bg: "#0e1230", fg: "#eceaf3" },
  ];

  /* ---------------- preloader + hero intro ---------------- */
  function intro() {
    const title = $(".hero__title");
    const lines = $$(".hero__l", title);
    // coming from another Dharohar page, the curtain is the transition; a fresh load or refresh gets the greetings
    const fromCurtain = !!sessionStorage.getItem("dh:curtain");
    const tl = gsap.timeline({ paused: true });
    lines.forEach((l) => {
      const wrap = document.createElement("span");
      wrap.className = "split-line";
      wrap.style.display = "block";
      l.parentNode.insertBefore(wrap, l);
      wrap.appendChild(l);
    });
    tl.from(lines, { yPercent: 115, duration: 1.3, stagger: 0.1, ease: "expo.out" }, 0)
      .fromTo(
        ".hero__frame",
        {
          clipPath: () => {
            const i = DH.heroInsets();
            return DH.heroClip({ ...i, t: $(".hero__pin").clientHeight - i.b });
          },
        },
        { clipPath: () => DH.heroClip(DH.heroInsets()), duration: 1.5, ease: "expo.inOut" },
        0.05
      )
      .fromTo(".hero__slides", { scale: 1.3 }, { scale: 1, duration: 2, ease: "expo.out", clearProps: "transform" }, 0.2)
      .from([".hero__sub", ".hero__cta"], { y: 24, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out" }, 0.45);

    if (fromCurtain || DH.reduced) {
      gsap.delayedCall(DH.reduced ? 0 : 0.45, () => tl.play(0.1));
      return;
    }
    const words = ["नमस्ते", "வணக்கம்", "নমস্কার", "Julley", "ನಮಸ್ಕಾರ", "Khublei", "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", "धरोहर"];
    const el = document.createElement("div");
    el.className = "loader";
    el.innerHTML = `<div class="loader__words"><div class="loader__track">${words.map((w) => `<span>${w}</span>`).join("")}</div></div>
      <div class="loader__foot"><span>A living archive of India</span><span class="loader__count">0</span></div>`;
    document.body.appendChild(el);
    DH.lenis?.stop();
    const track = $(".loader__track", el);
    const n = words.length;
    const count = { v: 0 };
    const lt = gsap.timeline({
      onComplete() {
        el.remove();
        DH.lenis?.start();
      },
    });
    lt.to(count, { v: 100, duration: 2.3, ease: "power2.inOut", onUpdate: () => ($(".loader__count", el).textContent = Math.round(count.v)) }, 0);
    lt.fromTo(track, { yPercent: 100 / n }, { yPercent: 0, duration: 0.5, ease: "power3.out" }, 0);
    for (let i = 1; i < n; i++) lt.to(track, { yPercent: (-100 * i) / n, duration: 0.42, ease: "power3.inOut" }, 0.15 + i * 0.28);
    lt.to(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "+=0.15");
    lt.add(() => tl.play(), "-=0.55");
  }

  /* ---------------- hero: slides + scroll expansion ---------------- */
  function hero() {
    const frame = $(".hero__frame");
    const slides = $$(".hero__slides img");
    const cap = $("[data-hero-caption]");
    let i = 0;
    let visible = true;
    ScrollTrigger.create({ trigger: ".hero", start: "top bottom", end: "bottom top", onToggle: (s) => (visible = s.isActive) });
    setInterval(() => {
      if (!visible || document.hidden) return;
      slides[i].classList.remove("is-on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("is-on");
      const next = slides[i].dataset.caption;
      if (DH.reduced) return void (cap.textContent = next);
      gsap.to(cap, {
        yPercent: -100,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete() {
          cap.textContent = next;
          gsap.fromTo(cap, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "expo.out" });
        },
      });
    }, 3000);

    // insets of the card's grid slot inside the pinned box; offset* ignores transforms, so this stays right mid-scroll
    const pin = $(".hero__pin");
    const slot = $(".hero__slot");
    const copy = $(".hero__copy");
    const insets = () => {
      const t = copy.offsetTop + slot.offsetTop;
      const l = copy.offsetLeft + slot.offsetLeft;
      return { t, l, r: pin.clientWidth - l - slot.offsetWidth, b: pin.clientHeight - t - slot.offsetHeight };
    };
    const clip = (i) => `inset(${Math.round(i.t)}px ${Math.round(i.r)}px ${Math.round(i.b)}px ${Math.round(i.l)}px round 18px)`;
    const startClip = () => clip(insets());
    DH.heroInsets = insets;
    DH.heroClip = clip;
    const i0 = insets();
    gsap.set(frame, { clipPath: clip(i0), "--cr": i0.r + "px", "--cb": i0.b + "px" });
    if (DH.reduced) return;

    const tl = gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "+=150%", pin: true, scrub: 0.9, invalidateOnRefresh: true },
    });
    tl.fromTo(
      frame,
      { clipPath: startClip, "--cr": () => insets().r + "px", "--cb": () => insets().b + "px" },
      { clipPath: "inset(0px 0px 0px 0px round 0px)", "--cr": "0px", "--cb": "0px", ease: "power2.inOut", duration: 1 },
      0
    )
      .to(".hero__copy", { yPercent: -10, opacity: 0, ease: "power1.in", duration: 0.55 }, 0.12)
      .to(".hero__scrim", { opacity: 1, duration: 0.4 }, 0.55)
      .fromTo(".hero__proverb", { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 0.72)
      .to({}, { duration: 0.35 });
  }

  /* ---------------- manifesto + figures + greetings ---------------- */
  function manifesto() {
    const el = $("[data-words]");
    if (!el || DH.reduced || !window.SplitText) return;
    const split = SplitText.create(el, { type: "words", wordsClass: "w" });
    gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 42%", scrub: true } });
  }

  function figures() {
    $$("[data-count]").forEach((n) => {
      const to = +n.dataset.count;
      if (DH.reduced) return;
      const o = { v: 0 };
      n.textContent = "0";
      ScrollTrigger.create({
        trigger: n,
        start: "top 88%",
        once: true,
        onEnter: () => gsap.to(o, { v: to, duration: 1.8, ease: "expo.out", onUpdate: () => (n.textContent = Math.round(o.v)) }),
      });
    });
    const track = $(".greet__track");
    const set = $(".greet__set");
    if (!track || DH.reduced) return;
    const clone = set.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
    const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 46, repeat: -1 });
    ScrollTrigger.create({
      trigger: ".greet",
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        const v = Math.min(Math.abs(self.getVelocity()) / 300, 5);
        gsap.to(loop, { timeScale: (self.direction === -1 ? -1 : 1) * (1 + v), duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: self.direction === -1 ? -1 : 1, duration: 1.2, delay: 0.25, overwrite: false });
      },
    });
  }

  /* ---------------- map ---------------- */
  function map() {
    const svg = $("#india-map");
    if (!svg || !DH.map) return;
    const panel = $(".map__panel");
    const tip = $(".map__tip");
    const canvas = $(".map__canvas");
    const M = DH.map;
    if (window.matchMedia("(pointer: coarse)").matches) $(".map__head .lede").textContent = "Tap a state to meet it. Tap it again to open its page.";
    svg.setAttribute("viewBox", `0 0 ${M.w} ${M.h}`);
    const ids = Object.keys(M.states).sort((a, b) => {
      const A = M.states[a].b, B = M.states[b].b;
      return (B[2] - B[0]) * (B[3] - B[1]) - (A[2] - A[0]) * (A[3] - A[1]);
    });
    const UTS = ["andaman-nicobar", "chandigarh", "dadra-nagar-haveli-daman-diu", "delhi", "jammu-kashmir", "ladakh", "lakshadweep", "puducherry"];
    // small territories get a ring and a name; island groups get a dashed outline so they read as part of the map
    const tiny = [
      ["chandigarh", "Chandigarh", 14, 4, "start"],
      ["delhi", "Delhi", 14, 5, "start"],
      ["puducherry", "Puducherry", 14, 5, "start"],
      ["dadra-nagar-haveli-daman-diu", "Dadra, Daman, Diu", -14, 5, "end"],
    ];
    const isles = [
      ["lakshadweep", "Lakshadweep", "end"],
      ["andaman-nicobar", "Andaman & Nicobar", "end"],
    ];
    const nameOf = (id) => DH.stateName(id);
    const box = (id) => {
      const [x0, y0, x1, y1] = M.states[id].b;
      return { x: x0 - 12, y: y0 - 12, w: x1 - x0 + 24, h: y1 - y0 + 24 };
    };
    svg.innerHTML =
      `<defs><pattern id="ut-hatch" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)"><rect width="7" height="7" fill="#d5d4e0"/><line x1="0" y1="0" x2="0" y2="7" stroke="#b9bbd1" stroke-width="2.4"/></pattern></defs>` +
      isles
        .map(([id, label, side]) => {
          const b = box(id);
          const tx = side === "end" ? b.x - 8 : b.x + b.w + 8;
          return `<g class="isle" data-id="${id}"><rect class="isle-box" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10" data-id="${id}"></rect><text class="map-label" x="${tx}" y="${b.y + 16}" text-anchor="${side}" data-id="${id}">${label}</text></g>`;
        })
        .join("") +
      ids.map((id) => `<path class="st${UTS.includes(id) ? " ut" : ""}" d="${M.states[id].d}" data-id="${id}" tabindex="0" role="link" aria-label="${esc(nameOf(id))}${UTS.includes(id) ? ", union territory" : ""}"></path>`).join("") +
      tiny
        .map(
          ([id, label, dx, dy, anchor]) =>
            `<circle class="ut-ring" cx="${M.states[id].p[0]}" cy="${M.states[id].p[1]}" r="8" data-id="${id}" aria-hidden="true"></circle><text class="map-label map-label--small" x="${M.states[id].p[0] + dx}" y="${M.states[id].p[1] + dy}" text-anchor="${anchor}" data-id="${id}">${label}</text>`
        )
        .join("") +
      `<circle class="ut-ring" cx="${M.states.lakshadweep.p[0]}" cy="${M.states.lakshadweep.p[1]}" r="8" data-id="lakshadweep" aria-hidden="true"></circle>`;
    $(".map__canvas").insertAdjacentHTML(
      "beforeend",
      `<div class="map__legend" aria-hidden="true"><span><i class="lg lg--state"></i>State</span><span><i class="lg lg--ut"></i>Union territory</span><span><i class="lg lg--ring"></i>Small territory</span><span><i class="lg lg--isle"></i>Island group</span></div>`
    );
    const paths = $$(".st", svg);
    let region = "all";
    let selected = null;
    let hoverTimer;

    const idle = () => {
      const counts = Object.fromEntries(Object.entries(REGION_OF).map(([r, l]) => [r, l.length]));
      if (region !== "all") {
        const list = REGION_OF[region];
        return `<div class="mp-idle">
          <p class="mp-idle__big">${DH.regions[region].long}</p>
          <p class="muted">${list.length} ${list.length === 1 ? "place" : "states and territories"}. Hover one to see it here.</p>
          <div class="mp-idle__regions">${list
            .map((id) => `<button data-open="${id}">${esc(nameOf(id))} <span class="native" lang="${esc(DH.state(id)?.nativeLang || "")}">${esc(DH.state(id)?.native || "")}</span></button>`)
            .join("")}</div></div>`;
      }
      return `<div class="mp-idle">
        <p class="mp-idle__big">28 states and 8 union territories. Pick one, or start with a region.</p>
        <div class="mp-idle__regions">${Object.keys(REGION_OF)
          .map((r) => `<button data-region-pick="${r}">${DH.regions[r].long} <span>${counts[r]}</span></button>`)
          .join("")}</div></div>`;
    };

    const card = (id) => {
      const s = DH.state(id);
      if (!s) return `<div class="mp"><p class="mp__native">${esc(nameOf(id))}</p><a class="btn" href="state.html?s=${id}">Open <i class="ph ph-arrow-up-right"></i></a></div>`;
      return `<div class="mp">
        <div class="media mp__media"><img src="${DH.img("states", id)}" alt="${esc(s.name)}"></div>
        <p class="mp__native" lang="${esc(s.nativeLang)}">${esc(s.native)}</p>
        <p class="mp__name"><span>${esc(s.name)}</span><span class="tag">${s.type === "ut" ? "Union territory" : "State"}</span></p>
        <p class="mp__tag">${esc(s.tagline)}</p>
        <dl class="mp__facts">
          <div><dt>Capital</dt><dd>${esc(s.capital)}</dd></div>
          <div><dt>Best time ${DH.whyBest(id, s.bestTime, false)}</dt><dd>${esc(s.bestTime)}</dd></div>
          <div><dt>Languages</dt><dd>${esc(s.languages.slice(0, 2).join(", "))}</dd></div>
          <div><dt>Cities and towns</dt><dd>${DH.places().filter((c) => c.state === id).length || "Coming soon"}</dd></div>
        </dl>
        <a class="btn" href="state.html?s=${id}" data-magnetic>Open ${esc(s.name)} <i class="ph ph-arrow-up-right"></i></a>
      </div>`;
    };

    let shown = "";
    const show = (html, key) => {
      if (key === shown) return;
      shown = key;
      panel.innerHTML = html;
      if (!DH.reduced) gsap.from(panel.firstElementChild.children, { y: 14, opacity: 0, duration: 0.6, stagger: 0.035, ease: "expo.out", clearProps: "transform,opacity" });
      DH.magnetic(panel);
    };
    const paint = (hoverId) => {
      paths.forEach((p) => {
        const id = p.dataset.id;
        const inRegion = region !== "all" && regionOf(id) === region;
        p.classList.toggle("is-region", inRegion);
        p.classList.toggle("is-dim", region !== "all" && !inRegion);
        p.classList.toggle("is-hover", id === hoverId);
        p.classList.toggle("is-active", id === selected);
      });
      // rings, labels and island outlines light up with their territory
      $$(".ut-ring, .map-label, .isle", svg).forEach((el) => el.classList.toggle("is-hover", el.dataset.id === hoverId || el.dataset.id === selected));
    };
    const hover = (id) => {
      clearTimeout(hoverTimer);
      paint(id);
      hoverTimer = setTimeout(() => show(card(id), id), 70);
    };
    const leave = () => {
      clearTimeout(hoverTimer);
      paint(selected);
      hoverTimer = setTimeout(() => (selected ? show(card(selected), selected) : show(idle(), "idle-" + region)), 260);
    };

    let touch = false;
    svg.addEventListener("pointerdown", (e) => (touch = e.pointerType === "touch"));
    const targetId = (e) => e.target.closest("[data-id]")?.dataset.id;
    svg.addEventListener("pointerover", (e) => {
      const id = targetId(e);
      if (id && !touch) hover(id);
    });
    svg.addEventListener("pointerout", (e) => {
      if (!touch && targetId(e) && !e.relatedTarget?.closest?.("[data-id]")) {
        tip.classList.remove("is-on");
        leave();
      }
    });
    svg.addEventListener("pointermove", (e) => {
      const id = targetId(e);
      if (!id || touch) return;
      const r = canvas.getBoundingClientRect();
      tip.style.left = e.clientX - r.left + "px";
      tip.style.top = e.clientY - r.top + "px";
      const s = DH.state(id);
      tip.innerHTML = `${esc(nameOf(id))}${s ? `<span class="n">${esc(s.native)}</span>` : ""}`;
      tip.classList.add("is-on");
    });
    svg.addEventListener("click", (e) => {
      const id = targetId(e);
      if (!id) return;
      if (touch && selected !== id) {
        selected = id;
        paint(id);
        show(card(id), id);
        return;
      }
      DH.go(`state.html?s=${id}`);
    });
    svg.addEventListener("keydown", (e) => {
      const id = e.target.dataset?.id;
      if (id && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        DH.go(`state.html?s=${id}`);
      }
    });
    svg.addEventListener("focusin", (e) => e.target.dataset?.id && hover(e.target.dataset.id));

    const setRegion = (r) => {
      region = r;
      selected = null;
      $$(".map__filters .chip").forEach((c) => c.classList.toggle("is-on", c.dataset.region === r));
      paint(null);
      show(idle(), "idle-" + r);
    };
    $(".map__filters").addEventListener("click", (e) => {
      const b = e.target.closest("[data-region]");
      if (b) setRegion(b.dataset.region);
    });
    panel.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-region-pick]");
      if (pick) setRegion(pick.dataset.regionPick);
      const open = e.target.closest("[data-open]");
      if (open) DH.go(`state.html?s=${open.dataset.open}`);
    });
    panel.addEventListener("pointerover", (e) => {
      const b = e.target.closest("[data-open]");
      if (b) paint(b.dataset.open);
    });
    show(idle(), "idle-all");

    if (!DH.reduced) {
      gsap.set(paths, { opacity: 0, scale: 0.86, transformOrigin: "50% 50%" });
      ScrollTrigger.create({
        trigger: svg,
        start: "top 82%",
        once: true,
        onEnter: () => gsap.to(paths, { opacity: 1, scale: 1, duration: 0.9, ease: "expo.out", stagger: { each: 0.018, from: "random" } }),
      });
    }
  }

  /* ---------------- regions (horizontal) ---------------- */
  function regions() {
    const track = $(".regions__track");
    REGION_COPY.forEach((r) => {
      const meta = DH.regions[r.id];
      const states = REGION_OF[r.id];
      const el = document.createElement("article");
      el.className = "region";
      el.innerHTML = `
        <div class="region__media media"><img src="assets/img/${r.img}.webp" alt="${esc(meta.long)}" loading="lazy"></div>
        <div class="region__text">
          <h3 class="region__name">${meta.long}</h3>
          <p class="region__sub">${esc(r.sub)}</p>
          <div><h4>What stands out</h4><p>${esc(r.special)}</p></div>
          <div><h4>How people live</h4><p>${esc(r.life)}</p></div>
          <div class="region__states">${states.map((id) => `<a class="chip" href="state.html?s=${id}">${esc(DH.stateName(id))}</a>`).join("")}</div>
        </div>`;
      track.appendChild(el);
    });
    if (DH.reduced) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const dist = () => track.scrollWidth - window.innerWidth;
      const pan = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: ".regions", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
      });
      gsap.to(".regions__bar span", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".regions", start: "top top", end: () => "+=" + dist(), scrub: true, invalidateOnRefresh: true } });
      $$(".region", track).forEach((panel) => {
        gsap.fromTo($("img", panel), { xPercent: 6 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: pan, start: "left right", end: "right left", scrub: true } });
        gsap.from($$(".region__text > *", panel), {
          x: 60,
          opacity: 0,
          stagger: 0.06,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: panel, containerAnimation: pan, start: "left 70%", once: true },
        });
      });
    });
  }

  /* ---------------- a day across India ---------------- */
  function day() {
    const pin = $(".day__pin");
    const cards = $(".day__cards");
    const time = $(".day__time");
    const place = $(".day__place");
    const ticks = $(".day__ticks");
    DAY.forEach((d, i) => {
      cards.insertAdjacentHTML(
        "beforeend",
        `<article class="day-card"><div class="media"><img src="assets/img/${d.img}.webp" alt="${esc(d.h)}, ${esc(d.place)}" loading="lazy"></div>
         <div><h3>${esc(d.h)}</h3><p>${esc(d.p)}</p></div></article>`
      );
      time.insertAdjacentHTML("beforeend", `<span>${d.t}</span>`);
      place.insertAdjacentHTML("beforeend", `<span>${esc(d.place)}</span>`);
      ticks.insertAdjacentHTML("beforeend", `<span>${d.t}</span>`);
    });
    const stars = $(".day__stars");
    for (let k = 0; k < 140; k++) {
      const s = document.createElement("i");
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 70 + "%";
      s.style.opacity = (0.25 + Math.random() * 0.75).toFixed(2);
      if (Math.random() > 0.85) s.style.width = s.style.height = "3px";
      stars.appendChild(s);
    }
    const C = $$(".day-card", cards);
    const T = $$("span", time);
    const P = $$("span", place);
    const K = $$("span", ticks);
    const setTick = (i) => K.forEach((k, j) => k.classList.toggle("is-on", j === i));
    gsap.set(pin, { backgroundColor: DAY[0].bg, color: DAY[0].fg });
    gsap.set(C.slice(1), { yPercent: 18, opacity: 0, scale: 0.96 });
    gsap.set(T.slice(1), { yPercent: 105 });
    gsap.set(P.slice(1), { yPercent: 110 });
    setTick(0);
    if (DH.reduced) return;

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: {
        trigger: ".day",
        start: "top top",
        end: () => "+=" + DAY.length * 75 + "%",
        pin: true,
        scrub: 0.8,
        onUpdate: (s) => setTick(Math.min(DAY.length - 1, Math.round(s.progress * (DAY.length - 1)))),
      },
    });
    for (let i = 1; i < DAY.length; i++) {
      const at = i - 1 + 0.35;
      tl.to(C[i - 1], { yPercent: -10, scale: 0.92, opacity: 0, duration: 0.65 }, at)
        .to(C[i], { yPercent: 0, scale: 1, opacity: 1, duration: 0.65 }, at)
        .to(T[i - 1], { yPercent: -105, duration: 0.5 }, at)
        .to(T[i], { yPercent: 0, duration: 0.5 }, at)
        .to(P[i - 1], { yPercent: -110, duration: 0.45 }, at)
        .to(P[i], { yPercent: 0, duration: 0.45 }, at + 0.05)
        .to(pin, { backgroundColor: DAY[i].bg, color: DAY[i].fg, duration: 0.65 }, at);
    }
    tl.to(stars, { opacity: 1, duration: 0.5 }, DAY.length - 2 + 0.5).to({}, { duration: 0.45 });
  }

  /* ---------------- festivals ---------------- */
  function festivals() {
    const row = $(".fest-row");
    const months = $(".months");
    const label = $("[data-fest-month]");
    const list = DH.festivals || [];
    let cur = new Date().getMonth() + 1;
    const drawMonths = () => {
      const mList = DH.getMonths ? DH.getMonths() : DH.months;
      months.innerHTML = mList
        .map((m, i) => `<button class="chip" role="tab" data-m="${i + 1}" aria-selected="${i + 1 === cur}">${DH.lang === "en" ? m.slice(0, 3) : m}</button>`)
        .join("");
    };
    drawMonths();
    const render = (m, animate) => {
      cur = m;
      $$("button", months).forEach((b) => b.setAttribute("aria-selected", String(+b.dataset.m === m)));
      const items = list.filter((f) => f.month === m);
      const swap = () => {
        const mList = DH.getMonths ? DH.getMonths() : DH.months;
        label.textContent = mList[m - 1];
        row.innerHTML = items.length
          ? items
              .map(
                (f) => `<article class="fest">
            <div class="media"><img src="${DH.img("festivals", f.id)}" alt="${esc(f.name)}" loading="lazy" draggable="false"></div>
            <p class="fest__when mono">${esc(f.when)}</p>
            <h3>${esc(f.name)}${f.native ? `<span class="native">${esc(f.native)}</span>` : ""}</h3>
            <p class="fest__where">${esc((f.states || []).map(DH.stateName).join(", "))}</p>
            <p>${esc(f.note)}</p></article>`
              )
              .join("")
          : `<div class="empty fest--empty"><i class="ph ph-calendar-blank"></i><h3>Nothing listed yet</h3><p>We have no festivals recorded for this month. Know one? Add it to the archive.</p><a class="btn btn--sm" href="heritage.html#contribute">Add a festival</a></div>`;
        row.scrollLeft = 0;
        if (animate && !DH.reduced) {
          gsap.from(label, { yPercent: 60, opacity: 0, duration: 0.7, ease: "expo.out" });
          gsap.from(row.children, { x: 60, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" });
        }
      };
      if (animate && !DH.reduced && row.children.length) gsap.to(row.children, { opacity: 0, x: -30, duration: 0.25, stagger: 0.02, ease: "power2.in", onComplete: swap });
      else swap();
    };
    months.addEventListener("click", (e) => {
      const b = e.target.closest("[data-m]");
      if (b && +b.dataset.m !== cur) render(+b.dataset.m, true);
    });
    render(cur, false);
    window.addEventListener("dh:lang", () => {
      drawMonths();
      const mList = DH.getMonths ? DH.getMonths() : DH.months;
      label.textContent = mList[cur - 1];
    });
    if (!DH.reduced) gsap.from(".fest-row", { opacity: 0, y: 40, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".fest-row", start: "top 88%", once: true } });

    // drag to scroll with a mouse
    let down = false, sx = 0, sl = 0, moved = false;
    row.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      moved = false;
      sx = e.clientX;
      sl = row.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 4) {
        moved = true;
        row.classList.add("is-drag");
      }
      row.scrollLeft = sl - dx;
    });
    window.addEventListener("pointerup", () => {
      down = false;
      row.classList.remove("is-drag");
    });
    row.addEventListener("click", (e) => moved && e.preventDefault(), true);
  }

  /* ---------------- crafts ---------------- */
  function crafts() {
    const list = (DH.crafts || []).slice(0, 9);
    const ol = $(".crafts__list");
    const media = $(".crafts__media");
    const detail = $(".crafts__detail");
    if (!list.length) {
      $(".crafts")?.setAttribute("hidden", "");
      return;
    }
    const kind = (k) => ({ textile: "Textile", painting: "Painting", metal: "Metalwork", wood: "Woodwork", pottery: "Pottery", toy: "Toys", weaving: "Weaving" })[k] || "Craft";
    const info = (c) => `
      <h3>${esc(c.name)} ${c.gi ? '<span class="tag tag--accent">GI tagged</span>' : ""}<span class="tag">${kind(c.kind)}</span></h3>
      <p class="small muted">${esc(c.place ? c.place + ", " : "")}${esc(DH.stateName(c.state))}</p>
      <p>${esc(c.how)}</p>
      <p class="risk">${esc(c.risk)}</p>`;
    ol.innerHTML = list
      .map(
        (c, i) => `<li>
        <button class="craft-btn${i === 0 ? " is-on" : ""}" data-i="${i}"><span class="nm">${esc(c.name)}</span><span class="pl">${esc(DH.stateName(c.state))}</span></button>
        <div class="craft-inline"><div class="media"><img src="${DH.img("crafts", c.id)}" alt="${esc(c.name)}" loading="lazy"></div>${info(c)}</div></li>`
      )
      .join("");
    media.innerHTML = list.map((c, i) => `<img src="${DH.img("crafts", c.id)}" alt="${esc(c.name)}" style="opacity:${i ? 0 : 1}" loading="lazy">`).join("");
    const imgs = $$("img", media);
    let cur = 0;
    detail.innerHTML = info(list[0]);
    const set = (i) => {
      if (i === cur) return;
      $$(".craft-btn", ol).forEach((b) => b.classList.toggle("is-on", +b.dataset.i === i));
      const prev = imgs[cur];
      cur = i;
      if (DH.reduced) {
        imgs.forEach((im, j) => (im.style.opacity = j === i ? 1 : 0));
      } else {
        gsap.set(imgs[i], { zIndex: 2, opacity: 1 });
        gsap.set(prev, { zIndex: 1 });
        gsap.fromTo(imgs[i], { clipPath: "inset(100% 0 0 0)", scale: 1.12 }, { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 0.9, ease: "expo.out", onComplete: () => imgs.forEach((im, j) => j !== i && gsap.set(im, { opacity: 0, zIndex: 0 })) });
      }
      detail.innerHTML = info(list[i]);
      if (!DH.reduced) gsap.from(detail.children, { y: 12, opacity: 0, duration: 0.6, stagger: 0.04, ease: "expo.out" });
    };
    ol.addEventListener("pointerover", (e) => {
      const b = e.target.closest(".craft-btn");
      if (b && window.innerWidth > 900) set(+b.dataset.i);
    });
    ol.addEventListener("click", (e) => {
      const b = e.target.closest(".craft-btn");
      if (b) set(+b.dataset.i);
    });
    ol.addEventListener("focusin", (e) => {
      const b = e.target.closest(".craft-btn");
      if (b) set(+b.dataset.i);
    });
    if (!DH.reduced) gsap.from($$(".craft-btn", ol), { y: 30, opacity: 0, stagger: 0.05, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ol, start: "top 85%", once: true } });
  }


  /* ---------------- quiz: guess the state ---------------- */
  function quiz() {
    const states = DH.states || [];
    const card = $("#quiz-card");
    if (!states.length || !card) return;
    const shuffle = (a) => {
      const b = a.slice();
      for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
      }
      return b;
    };
    // only ask about things that belong to exactly one state, so there is one right answer
    const owners = new Map();
    const key = (s) => s.toLowerCase().replace(/[^a-z]/g, "");
    states.forEach((st) => [...st.food, ...st.festivals, ...st.arts].forEach((x) => owners.set(key(x.name), (owners.get(key(x.name)) || new Set()).add(st.id))));
    const unique = (x) => owners.get(key(x.name)).size === 1;
    const makers = [
      (st) => { const f = shuffle(st.food.filter(unique))[0]; return f && { kind: "Food", q: `Where would you sit down to <em>${esc(f.name)}</em>?`, why: f.note }; },
      (st) => { const f = shuffle(st.festivals.filter(unique))[0]; return f && { kind: "Festival", q: `Which state celebrates <em>${esc(f.name)}</em>?`, why: `${f.when}. ${f.note}` }; },
      (st) => { const a = shuffle(st.arts.filter(unique))[0]; return a && { kind: "Art and craft", q: `<em>${esc(a.name)}</em> comes from which state?`, why: a.note }; },
      (st) => ({ kind: "Script", q: `Whose name is written like this?<span class="big native" lang="${esc(st.nativeLang)}">${esc(st.native)}</span>`, why: `That is ${st.name}, written in ${({ hi: "Devanagari", mr: "Devanagari", kok: "Devanagari", ne: "Devanagari", ta: "Tamil", te: "Telugu", kn: "Kannada", ml: "Malayalam", bn: "Bengali", as: "Assamese", or: "Odia", gu: "Gujarati", pa: "Gurmukhi", ur: "Urdu", bo: "Tibetan", mni: "Meitei Mayek" })[st.nativeLang] || "its own script"}.` }),
      (st) => ({ kind: "Fact", q: esc(st.fact.replace(new RegExp(st.name.replace(/[^\w ]/g, ""), "gi"), "this state")), why: st.tagline }),
    ];
    let qs = [], i = 0, score = 0, results = [];
    const build = () => {
      const pool = shuffle(states);
      const out = [];
      const kinds = shuffle([0, 1, 2, 3, 4]);
      for (let k = 0; out.length < 5 && k < 60; k++) {
        const st = pool[k % pool.length];
        const maker = makers[kinds[out.length % kinds.length]];
        if (maker === makers[3] && /^[A-Za-z ]+$/.test(st.native)) continue; // Latin-script names give the answer away
        const q = maker(st);
        if (!q || out.some((x) => x.ans === st.id)) continue;
        const same = shuffle(states.filter((x) => x.region === st.region && x.id !== st.id)).slice(0, 2);
        const other = shuffle(states.filter((x) => x.id !== st.id && !same.includes(x))).slice(0, 3 - same.length);
        out.push({ ...q, ans: st.id, opts: shuffle([st, ...same, ...other]) });
      }
      return out;
    };
    const dots = () => `<div class="quiz__dots">${[0, 1, 2, 3, 4].map((n) => `<span class="${results[n] === true ? "ok" : results[n] === false ? "no" : n === i ? "now" : ""}"></span>`).join("")}</div>`;
    const show = () => {
      $("[data-q-score]").textContent = score;
      if (i >= qs.length) {
        const line = score === 5 ? "You could write this archive yourself." : score >= 3 ? "You know India better than most." : "Every wrong answer is a trip you have not taken yet.";
        card.innerHTML = `<div class="quiz__end"><p class="deva" lang="hi">शाबाश</p><h3 class="display-m">${score} out of 5.</h3><p style="color:var(--on-night-2)">${line}</p><div class="row"><button class="btn btn--light" data-q-again>Play again <i class="ph ph-arrows-clockwise"></i></button><a class="btn btn--ghost-light" href="states.html">Read up on the states</a></div></div>`;
      } else {
        const q = qs[i];
        card.innerHTML = `<div class="quiz__meta"><span>Question ${i + 1} of 5</span>${dots()}</div>
          <p class="quiz__kind">${q.kind}</p><p class="quiz__q${q.q.length > 110 && !q.q.includes("big") ? " is-long" : ""}">${q.q}</p>
          <div class="quiz__opts">${q.opts.map((o) => `<button class="quiz__opt" data-q-opt="${o.id}">${esc(o.name)}</button>`).join("")}</div>
          <div data-q-after></div>`;
      }
      if (!DH.reduced) gsap.from(card.children, { y: 18, opacity: 0, duration: 0.6, stagger: 0.05, ease: "expo.out" });
    };
    const start = () => {
      qs = build();
      i = 0;
      score = 0;
      results = [];
      show();
    };
    card.addEventListener("click", (e) => {
      const opt = e.target.closest("[data-q-opt]");
      if (opt && !opt.disabled) {
        const q = qs[i];
        const right = opt.dataset.qOpt === q.ans;
        results[i] = right;
        if (right) score++;
        $$("[data-q-opt]", card).forEach((b) => {
          b.disabled = true;
          if (b.dataset.qOpt === q.ans) b.classList.add("is-right"), b.insertAdjacentHTML("beforeend", '<i class="ph-fill ph-check-circle"></i>');
          else if (b === opt) b.classList.add("is-wrong"), b.insertAdjacentHTML("beforeend", '<i class="ph-fill ph-x-circle"></i>');
        });
        $("[data-q-score]").textContent = score;
        $(".quiz__dots", card).outerHTML = dots();
        $("[data-q-after]", card).innerHTML = `<p class="quiz__why">${esc(q.why)}</p><div class="row"><button class="btn btn--light btn--sm" data-q-next>${i === 4 ? "See my score" : "Next question"} <i class="ph ph-arrow-right"></i></button><a class="link-arrow" style="color:var(--on-night)" href="state.html?s=${q.ans}">Read about ${esc(DH.stateName(q.ans))} <i class="ph ph-arrow-up-right"></i></a></div>`;
        if (!DH.reduced) {
          gsap.from("[data-q-after] > *", { y: 12, opacity: 0, duration: 0.5, stagger: 0.06, ease: "expo.out" });
          if (!right) gsap.fromTo(opt, { x: -6 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        }
        return;
      }
      if (e.target.closest("[data-q-next]")) {
        i++;
        show();
      }
      if (e.target.closest("[data-q-again]")) start();
    });
    start();
  }

  /* ---------------- quick forms ---------------- */
  function forms() {
    const dest = $("#go-dest");
    const ds = DH.places().slice().sort((a, b) => a.name.localeCompare(b.name));
    dest.innerHTML = ds.length ? ds.map((d) => `<option value="${d.id}"${d.id === "jaipur" ? " selected" : ""}>${esc(d.name)}</option>`).join("") : `<option value="">Loading places</option>`;
    const site = $("#go-site");
    const whs = (DH.sites || []).filter((s) => s.ticket).sort((a, b) => a.name.localeCompare(b.name));
    const asi = (DH.asi || []).slice().sort((a, b) => a.name.localeCompare(b.name));
    site.innerHTML =
      (whs.length ? `<optgroup label="Heritage archive">${whs.map((s) => `<option value="site:${s.id}">${esc(s.name)}</option>`).join("")}</optgroup>` : "") +
      (asi.length ? `<optgroup label="All ASI ticketed monuments">${asi.map((s) => `<option value="asi:${s.id}">${esc(s.name)}</option>`).join("")}</optgroup>` : "");
    const date = $("#go-date");
    const tmr = new Date(Date.now() + 864e5);
    date.value = DH.iso(tmr);
    date.min = DH.iso(new Date());

    const out = $("[data-days]");
    const hidden = $('input[name="n"]');
    $$(".go__tile--plan [data-step]").forEach((b) =>
      b.addEventListener("click", () => {
        const n = Math.max(1, Math.min(21, +out.textContent + +b.dataset.step));
        out.textContent = n;
        hidden.value = n;
        if (!DH.reduced) gsap.fromTo(out, { y: b.dataset.step > 0 ? 10 : -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "expo.out" });
      })
    );
    $$("[data-go-form]").forEach((f) =>
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = new URLSearchParams(new FormData(f));
        for (const [k, v] of [...q]) if (!v) q.delete(k);
        DH.go(f.getAttribute("action") + (q.toString() ? "?" + q : ""));
      })
    );
    $$("[data-site-count]").forEach((el) => DH.sites && (el.textContent = DH.sites.length));
    $$("[data-asi-count]").forEach((el) => DH.asi && (el.textContent = DH.asi.length));
  }

  /* ---------------- contribute swap ---------------- */
  function swapWords() {
    const words = $$(".swap span");
    if (words.length < 2 || DH.reduced) return;
    gsap.set(words.slice(1), { yPercent: 110, opacity: 1 });
    let i = 0;
    setInterval(() => {
      if (document.hidden) return;
      const a = words[i];
      i = (i + 1) % words.length;
      gsap.to(a, { yPercent: -110, duration: 0.6, ease: "expo.inOut" });
      gsap.fromTo(words[i], { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut" });
    }, 1900);
  }

  DH.ready(() => {
    hero();
    intro();
    manifesto();
    figures();
    map();
    regions();
    day();
    festivals();
    crafts();
    quiz();
    forms();
    swapWords();
    DH.parallax();
    DH.magnetic();
  });
})();
