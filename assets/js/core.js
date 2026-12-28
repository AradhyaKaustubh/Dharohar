/* Dharohar shared runtime: nav, footer, page curtain, smooth scroll, reveals, storage, small UI helpers.
   Plain scripts on purpose so the site opens straight from the file system. */
(function () {
  const DH = (window.DH = window.DH || {});
  const root = document.documentElement;
  const savedTheme = (() => {
    try {
      return JSON.parse(localStorage.getItem("dh:theme"));
    } catch {
      return null;
    }
  })();
  if (savedTheme === "dark") root.dataset.theme = "dark";
  const savedLang = (() => {
    try {
      return JSON.parse(localStorage.getItem("dh:lang"));
    } catch {
      return null;
    }
  })();
  DH.lang = savedLang && DH.LANGS?.some((l) => l.id === savedLang) ? savedLang : "en";
  if (DH.getLangMeta) root.lang = DH.getLangMeta(DH.lang).lang;
  DH.t = (s) => (DH.trText ? DH.trText(s) : s);
  // Addresses drop ".html" only when the server can resolve /states to states.html (tools/serve.py, Vercel,
  // GitHub Pages). Opened from a folder, or from a plain static server, the site keeps .html links.
  const httpish = /^https?:$/.test(location.protocol);
  const lastSeg = location.pathname.split("/").pop();
  if (httpish && lastSeg && !lastSeg.includes(".")) sessionStorage.setItem("dh:clean", "1"); // we were served at a clean address, so it works
  DH.cleanUrls = httpish && sessionStorage.getItem("dh:clean") === "1";
  DH.cleanUrl = (u) => {
    if (!DH.cleanUrls || /^[a-z]+:/i.test(u)) return u;
    const out = String(u)
      .replace(/(^|\/)index\.html(?=$|[?#])/, "$1")
      .replace(/\.html(?=$|[?#])/, "");
    return out === "" || /^[?#]/.test(out) ? "./" + out : out;
  };
  // a scroll story should start at its beginning; restoring mid-page skipped the intro and confused the nav
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) window.scrollTo(0, 0);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  DH.reduced = reduced;
  root.classList.add("js");
  if (reduced) root.classList.add("reduced");

  /* ---------- helpers ---------- */
  DH.$ = (s, r = document) => r.querySelector(s);
  DH.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  DH.esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  DH.inr = (n) => "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");
  DH.img = (folder, id) => `assets/img/${folder}/${id}.webp`;
  DH.qs = (k) => new URLSearchParams(location.search).get(k);
  DH.initial = (s) => (String(s || "?").trim()[0] || "?").toUpperCase();
  DH.fmtDate = (d, o = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) => {
    const loc = DH.lang && DH.lang !== "en" && DH.getLangMeta ? DH.getLangMeta(DH.lang).lang + "-IN" : "en-IN";
    try {
      return new Date(d).toLocaleDateString(loc, o);
    } catch {
      return new Date(d).toLocaleDateString("en-IN", o);
    }
  };
  DH.iso = (d) => {
    const x = new Date(d);
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  };
  // split by what a reader sees as one letter, so Devanagari vowel signs stay on their consonant
  DH.graphemes = (str) =>
    window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter("hi", { granularity: "grapheme" }).segment(str), (x) => x.segment) : Array.from(str);
  DH.months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  DH.regions = {
    north: { name: "North", long: "The North", full: "North India" },
    west: { name: "West", long: "The West", full: "West India" },
    south: { name: "South", long: "The South", full: "South India" },
    east: { name: "East", long: "The East", full: "East India" },
    northeast: { name: "Northeast", long: "The Northeast", full: "Northeast India" },
    central: { name: "Central", long: "Central India", full: "Central India" },
    islands: { name: "Islands", long: "The Islands", full: "Island territories" },
  };

  const index = (list, key = "id") => Object.fromEntries((list || []).map((x) => [x[key], x]));
  let _st, _si, _de;
  DH.places = () => [...(DH.destinations || []), ...(DH.cities || [])];
  DH.state = (id) => (_st ||= index(DH.states))[id];
  DH.site = (id) => (_si ||= index(DH.sites))[id];
  DH.dest = (id) => (_de && _de.__n === DH.places().length ? _de : (_de = Object.assign(index(DH.places()), { __n: DH.places().length })))[id];
  DH.stateName = (id) => DH.state(id)?.name || String(id || "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  /* ---------- best time: months from text like "March to June, September to November" ---------- */
  DH.monthsFrom = (text) => {
    const names = DH.months.map((m) => m.toLowerCase());
    const out = new Set();
    String(text || "")
      .toLowerCase()
      .split(/,| and /)
      .forEach((part) => {
        const found = names.map((n, i) => [part.indexOf(n), i + 1]).filter(([at]) => at >= 0).sort((a, b) => a[0] - b[0]).map(([, m]) => m);
        if (found.length === 1) out.add(found[0]);
        if (found.length >= 2) for (let m = found[0], k = 0; k < 12; k++, m = (m % 12) + 1) { out.add(m); if (m === found[1]) break; }
      });
    return out;
  };
  DH.whyBest = (stateId, bestTime, up) => {
    const why = DH.seasons && DH.seasons[stateId];
    if (!why) return "";
    const good = DH.monthsFrom(bestTime);
    const strip = DH.months.map((m, i) => `<span class="${good.has(i + 1) ? "is-good" : ""}" title="${m}">${m[0]}</span>`).join("");
    return `<span class="why${up ? " why--up" : ""}"><button type="button" class="why__btn" aria-label="Why ${DH.esc(bestTime)}?"><i class="ph ph-question"></i></button>
      <span class="why__pop" role="tooltip"><strong>Why ${DH.esc(bestTime)}</strong><span class="why__strip" aria-hidden="true">${strip}</span><span class="why__text">${DH.esc(why)}</span></span></span>`;
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".why__btn");
    document.querySelectorAll(".why.is-open").forEach((w) => w !== b?.parentElement && w.classList.remove("is-open"));
    if (b) b.parentElement.classList.toggle("is-open");
  });

  /* ---------- storage ---------- */
  DH.store = {
    get(k, d) {
      try {
        const v = localStorage.getItem("dh:" + k);
        return v ? JSON.parse(v) : d;
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem("dh:" + k, JSON.stringify(v));
        return true;
      } catch (e) {
        DH.toast("Your browser storage is full, so this was not saved.", "ph-warning");
        return false;
      }
    },
  };
  DH.uid = (prefix) => prefix + "-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();

  /* ---------- nav + footer ---------- */
  const last = location.pathname.split("/").pop().toLowerCase();
  const page = !last ? "index.html" : /\.html$/.test(last) ? last : last + ".html";
  const links = [
    ["states.html", "Explore", "खोजें"],
    ["heritage.html", "Heritage", "धरोहर"],
    ["plan.html", "Plan a trip", "यात्रा"],
    ["book.html", "Book tickets", "टिकट"],
    ["about.html", "About", "परिचय"],
  ];
  const current = (href) => (page === href || (href === "states.html" && page === "state.html") ? ' aria-current="page"' : "");

  function applyTheme(mode) {
    const isDark = mode === "dark";
    if (isDark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#17110d" : "#151a3a");
    DH.$$("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark brown mode");
      btn.title = isDark ? "Light mode" : "Dark brown mode";
      const icon = btn.querySelector("i");
      if (icon) icon.className = isDark ? "ph ph-sun" : "ph ph-moon";
    });
  }
  DH.toggleTheme = () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    DH.store.set("theme", next);
    applyTheme(next);
  };

  function renderNav() {
    const host = DH.$("#site-nav");
    if (!host) return;
    const light = document.body.dataset.nav === "light";
    const isDark = root.dataset.theme === "dark";
    host.outerHTML = `
      <header class="nav${light ? " nav--light" : ""}" id="nav">
        <div class="wrap nav__inner">
          <a class="brand" href="index.html" aria-label="Dharohar home"><span class="brand__mark" aria-hidden="true">ध</span>Dharohar</a>
          <nav class="nav__links" aria-label="Main">${links.map(([h, l]) => `<a href="${h}"${current(h)}>${l}</a>`).join("")}</nav>
          <div class="nav__end">
            <button class="nav__lang" type="button" data-lang-open aria-label="Choose language or local dialect" title="Language / Local dialect"><i class="ph ph-translate"></i><span data-lang-label>${DH.esc(DH.lang === "en" ? "EN" : DH.getLangMeta ? DH.getLangMeta(DH.lang).native.split("·")[0].trim() : DH.lang.toUpperCase())}</span></button>
            <button class="nav__theme" type="button" data-theme-toggle aria-pressed="${isDark}" aria-label="${isDark ? "Switch to light mode" : "Switch to dark brown mode"}" title="${isDark ? "Light mode" : "Dark brown mode"}"><i class="ph ${isDark ? "ph-sun" : "ph-moon"}"></i></button>
            <button class="nav__search" data-palette aria-label="Search everything (press /)" title="Search everything (/)"><i class="ph ph-magnifying-glass"></i></button>
            <a class="nav__trips" href="trips.html"${current("trips.html")}><i class="ph ph-ticket"></i><span class="label">My trips</span><span class="nav__count" data-trip-count></span></a>
            <button class="nav__burger" aria-label="Open menu" aria-expanded="false" data-menu-open><i class="ph ph-list"></i></button>
          </div>
        </div>
      </header>
      <div class="menu" id="menu" aria-hidden="true">
        <button class="menu__close" aria-label="Close menu" data-menu-close><i class="ph ph-x"></i></button>
        <a class="menu__link" href="index.html">Home <span>मुखपृष्ठ</span></a>
        ${links.map(([h, l, n]) => `<a class="menu__link" href="${h}">${l} <span>${n}</span></a>`).join("")}
        <a class="menu__link" href="trips.html">My trips <span>मेरी यात्राएँ</span></a>
        <button type="button" class="menu__link" data-lang-open style="width:100%;text-align:left">Language &amp; dialects <span data-no-i18n>${DH.esc(DH.getLangMeta ? DH.getLangMeta(DH.lang).native : "English")}</span></button>
      </div>`;
    applyTheme(isDark ? "dark" : "light");
    DH.$("[data-theme-toggle]")?.addEventListener("click", DH.toggleTheme);
  }

  function renderFooter() {
    const host = DH.$("#site-footer");
    if (!host) return;
    host.outerHTML = `
      <footer class="footer">
        <div class="wrap">
          <div class="footer__top">
            <p class="footer__pitch">A record of India's places and the people who keep them going.</p>
            <div><h4>Explore</h4><ul>
              <li><a href="states.html">States and territories</a></li>
              <li><a href="heritage.html">Heritage archive</a></li>
              <li><a href="index.html#festivals">Festival calendar</a></li>
              <li><a href="index.html#crafts">Living crafts</a></li></ul></div>
            <div><h4>Travel</h4><ul>
              <li><a href="plan.html">Plan a trip</a></li>
              <li><a href="book.html">Book tickets</a></li>
              <li><a href="trips.html">My trips</a></li>
              <li><a href="heritage.html#contribute">Add to the archive</a></li></ul></div>
            <div><h4>Project</h4><ul>
              <li><a href="about.html">About Dharohar</a></li>
              <li><a href="about.html#credits">Sources and credits</a></li></ul></div>
          </div>
        </div>
        <div class="footer__word" aria-hidden="true">${DH.graphemes("धरोहर").map((c) => `<span>${c}</span>`).join("")}</div>
        <div class="wrap footer__base">
          <span>Dharohar, a VTU IPBL project on digital heritage preservation.</span>
          <span>Photos from Wikimedia Commons, under each author's licence.</span>
        </div>
      </footer>`;
  }

  /* ---------- trips badge ---------- */
  DH.updateTripCount = () => {
    const n = DH.store.get("tickets", []).filter((t) => t.status !== "cancelled").length + DH.store.get("plans", []).length;
    DH.$$("[data-trip-count]").forEach((el) => (el.textContent = n ? String(n) : ""));
  };

  /* ---------- toasts ---------- */
  DH.toast = (msg, icon = "ph-check-circle") => {
    let host = DH.$(".toasts");
    if (!host) {
      host = document.createElement("div");
      host.className = "toasts";
      host.setAttribute("role", "status");
      document.body.appendChild(host);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<i class="ph-fill ${icon}"></i><span>${DH.esc(msg)}</span>`;
    host.appendChild(t);
    if (window.gsap) {
      gsap.fromTo(t, { y: 24, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" });
      gsap.to(t, { y: 12, opacity: 0, duration: 0.4, delay: 3.2, ease: "power2.in", onComplete: () => t.remove() });
    } else setTimeout(() => t.remove(), 3600);
  };

  /* ---------- image fallback ---------- */
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (img.tagName !== "IMG" || img.dataset.failed) return;
      img.dataset.failed = "1";
      const box = img.closest(".media") || img.parentElement;
      if (box.hasAttribute("data-optional")) return void box.remove();
      box.classList.add("img-missing");
      box.dataset.initial = DH.initial(img.alt);
    },
    true
  );

  /* ---------- overlay, drawers, dialogs ---------- */
  let overlay;
  const openStack = [];
  DH.open = (el) => {
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "overlay";
      overlay.addEventListener("click", () => DH.close());
      document.body.appendChild(overlay);
    }
    openStack.push(el);
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    overlay.classList.add("is-open");
    DH.lenis?.stop();
    document.body.style.overflow = "hidden";
    setTimeout(() => el.querySelector("[autofocus], .drawer__close, button, a")?.focus({ preventScroll: true }), 60);
  };
  DH.close = () => {
    const el = openStack.pop();
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (!openStack.length) {
      overlay?.classList.remove("is-open");
      DH.lenis?.start();
      document.body.style.overflow = "";
    }
    el.dispatchEvent(new CustomEvent("dh:closed"));
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openStack.length) DH.close();
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) DH.close();
  });

  /* ---------- segmented control ---------- */
  DH.segmented = (el, onChange) => {
    const pill = document.createElement("span");
    pill.className = "seg-pill";
    el.prepend(pill);
    const btns = DH.$$("button", el);
    const move = (b) => {
      pill.style.width = b.offsetWidth + "px";
      pill.style.transform = `translateX(${b.offsetLeft}px)`;
    };
    btns.forEach((b) =>
      b.addEventListener("click", () => {
        btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        move(b);
        onChange?.(b.dataset.value);
      })
    );
    const on = btns.find((b) => b.getAttribute("aria-pressed") === "true") || btns[0];
    on.setAttribute("aria-pressed", "true");
    requestAnimationFrame(() => move(on));
    window.addEventListener("resize", () => move(btns.find((b) => b.getAttribute("aria-pressed") === "true")));
  };

  /* ---------- page curtain ---------- */
  function curtain() {
    let c = DH.$(".curtain");
    if (!c) {
      c = document.createElement("div");
      c.className = "curtain";
      c.innerHTML = `<span class="curtain__word">धरोहर</span>`;
      document.body.appendChild(c);
    }
    return c;
  }
  // set at boot: content waits this long so its entrance plays as the curtain clears, not behind it
  DH.covering = root.classList.contains("curtain-in");
  DH.enterDelay = DH.covering && !reduced ? 0.5 : 0.1;
  const bootAt = performance.now();
  DH.booting = () => performance.now() - bootAt < 2600;

  function curtainOut() {
    const c = curtain();
    const covering = root.classList.contains("curtain-in");
    sessionStorage.removeItem("dh:curtain");
    if (!covering || !window.gsap) {
      root.classList.remove("curtain-in");
      return Promise.resolve();
    }
    gsap.set(c, { yPercent: 0 });
    root.classList.remove("curtain-in");
    return new Promise((res) =>
      gsap.to(c, {
        yPercent: -100,
        duration: 0.9,
        ease: "expo.inOut",
        delay: 0.05,
        onComplete: () => {
          gsap.set(c, { yPercent: 100 });
          res();
        },
      })
    );
  }
  DH.go = (href) => {
    href = DH.cleanUrl(href);
    if (reduced || !window.gsap) return (location.href = href);
    const c = curtain();
    sessionStorage.setItem("dh:curtain", "1");
    gsap.fromTo(c, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "expo.inOut", onComplete: () => (location.href = href) });
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download")) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
    if (href.startsWith("#")) {
      const t = DH.$(href);
      if (t) {
        e.preventDefault();
        DH.closeMenu?.();
        DH.scrollTo(t);
      }
      return;
    }
    const [path, hash] = href.split("#");
    const target = (path.split("?")[0].replace(/^\.\//, "") || "index").toLowerCase();
    const targetPage = /\.html$/.test(target) ? target : target + ".html";
    if (targetPage === page && hash && DH.$("#" + hash)) {
      e.preventDefault();
      DH.closeMenu?.();
      DH.scrollTo(DH.$("#" + hash));
      return;
    }
    if (!/\.html/.test(path) && !/^(\.\/)?(index|states|state|heritage|plan|book|trips|about)?(\?|$)/.test(path)) return;
    e.preventDefault();
    DH.go(href);
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted && window.gsap) gsap.set(curtain(), { yPercent: 100 });
  });

  DH.scrollTo = (target, offset = -80) => {
    if (DH.lenis) DH.lenis.scrollTo(target, { offset, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  /* ---------- motion ---------- */
  function setupScroll() {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    if (!reduced && window.Lenis) {
      const lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 1, smoothWheel: true });
      DH.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  function setupNav() {
    const nav = DH.$("#nav");
    if (!nav) return;
    const menu = DH.$("#menu");
    const burger = DH.$("[data-menu-open]");
    let open = false;
    DH.closeMenu = () => {
      if (!open) return;
      open = false;
      burger.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-hidden", "true");
      DH.lenis?.start();
      gsap.to(menu, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "expo.inOut", onComplete: () => gsap.set(menu, { visibility: "hidden" }) });
    };
    burger?.addEventListener("click", () => {
      open = true;
      burger.setAttribute("aria-expanded", "true");
      menu.setAttribute("aria-hidden", "false");
      DH.lenis?.stop();
      gsap.set(menu, { visibility: "visible" });
      gsap.to(menu, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(DH.$$(".menu__link", menu), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.05, duration: 0.8, delay: 0.25, ease: "expo.out" });
    });
    DH.$("[data-menu-close]")?.addEventListener("click", DH.closeMenu);

    let lastDir = 0;
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    ScrollTrigger.addEventListener("refresh", () => nav.classList.toggle("is-scrolled", window.scrollY > 24));
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(self) {
        const y = self.scroll();
        nav.classList.toggle("is-scrolled", y > 24);
        if (self.direction !== lastDir || y < 80) {
          lastDir = self.direction;
          nav.classList.toggle("is-hidden", y > 200 && self.direction === 1 && !open);
        }
      },
    });
  }

  function setupReveals() {
    if (reduced) {
      DH.$$("[data-reveal]").forEach((el) => (el.style.opacity = 1));
      return;
    }
    gsap.set("[data-reveal]", { opacity: 0, y: 28 });
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 90%",
      once: true,
      onEnter: (els) => {
        // after a jump, things already scrolled past appear at once; only what is on screen animates,
        // so the visible part never waits behind a long stagger of invisible elements
        const vh = window.innerHeight;
        const onScreen = els.filter((e) => {
          const r = e.getBoundingClientRect();
          return r.bottom > 0 && r.top < vh;
        });
        gsap.set(els.filter((e) => !onScreen.includes(e)), { opacity: 1, y: 0 });
        gsap.to(onScreen, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: Math.min(0.08, 0.45 / Math.max(1, onScreen.length)),
          ease: "expo.out",
          overwrite: true,
          delay: DH.booting() ? DH.enterDelay + 0.15 : 0,
        });
      },
    });
  }

  DH.splitIn = (el, opts = {}) => {
    if (el._dhRawHtml === undefined) el._dhRawHtml = el.innerHTML;
    if (DH.lang && DH.lang !== "en" && DH.translateDOM) DH.translateDOM(el);
    if (reduced || !window.SplitText) return void (el.style.visibility = "visible");
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.09,
          ease: "expo.out",
          delay: (opts.delay || 0) + (opts.immediate ? DH.enterDelay : 0),
          scrollTrigger: opts.immediate ? undefined : { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  };

  function setupSplits() {
    DH.$$("[data-split]").forEach((el) => DH.splitIn(el, { immediate: el.hasAttribute("data-split-now") }));
  }

  DH.parallax = (scope = document) => {
    if (reduced) return;
    DH.$$("[data-parallax]", scope).forEach((img) => {
      if (img.dataset.pxDone) return;
      img.dataset.pxDone = "1";
      const amt = parseFloat(img.dataset.parallax) || 9;
      gsap.fromTo(
        img,
        { yPercent: -amt },
        { yPercent: amt, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
      );
    });
  };

  // photos wipe up into their frames as they arrive: a clip reveal on the frame, a slow settle on the image
  DH.revealMedia = (scope = document) => {
    const els = DH.$$(".media[data-rm]:not([data-rm-done])", scope);
    if (!els.length) return;
    els.forEach((m) => (m.dataset.rmDone = "1"));
    if (reduced) return;
    gsap.set(els, { clipPath: "inset(100% 0% 0% 0%)" });
    ScrollTrigger.batch(els, {
      start: "top 92%",
      once: true,
      onEnter: (batch) => {
        const d = DH.booting() ? DH.enterDelay + 0.1 : 0;
        gsap.to(batch, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.out", stagger: 0.07, delay: d, clearProps: "clipPath" });
        gsap.fromTo(batch.map((m) => m.querySelector("img")).filter(Boolean), { scale: 1.18 }, { scale: 1, duration: 1.6, ease: "expo.out", stagger: 0.07, delay: d, clearProps: "transform" });
      },
    });
  };

  DH.magnetic = (scope = document) => {
    if (reduced || !finePointer) return;
    DH.$$("[data-magnetic]", scope).forEach((el) => {
      if (el.dataset.magDone) return;
      el.dataset.magDone = "1";
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.22);
        yTo((e.clientY - r.top - r.height / 2) * 0.3);
      });
      el.addEventListener("pointerleave", () => {
        xTo(0);
        yTo(0);
      });
    });
  };

  function setupFooter() {
    const word = DH.$(".footer__word");
    if (!word || reduced) return;
    gsap.from(DH.$$("span", word), {
      yPercent: 70,
      stagger: 0.06,
      ease: "none",
      scrollTrigger: { trigger: ".footer", start: "top 85%", end: "bottom bottom", scrub: 1 },
    });
  }

  /* ---------- search palette: one box for states, sites, destinations, festivals and pages ---------- */
  DH.loadData = (names) =>
    Promise.all(
      names.map((n) =>
        DH[n]
          ? null
          : new Promise((res) => {
              const s = document.createElement("script");
              s.src = `assets/js/data/${n}.js`;
              s.onload = s.onerror = res;
              document.head.appendChild(s);
            })
      )
    );
  let pal;
  function palette() {
    if (pal) return pal;
    pal = document.createElement("div");
    pal.className = "palette";
    pal.setAttribute("role", "dialog");
    pal.setAttribute("aria-modal", "true");
    pal.setAttribute("aria-label", "Search Dharohar");
    pal.setAttribute("aria-hidden", "true");
    pal.innerHTML = `<div class="palette__box"><label class="palette__field"><i class="ph ph-magnifying-glass"></i><span class="sr-only">Search</span><input id="pal-q" placeholder="Search states, monuments, festivals, places" autocomplete="off" autofocus></label><div class="palette__res" id="pal-res" data-lenis-prevent></div><p class="palette__foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to open</span><span><kbd>Esc</kbd> to close</span></p></div>`;
    document.body.appendChild(pal);
    const q = DH.$("#pal-q", pal);
    const res = DH.$("#pal-res", pal);
    let items = [];
    let hi = 0;
    const pages = [
      ["Plan a trip", "plan.html", "ph-map-trifold"],
      ["Book monument tickets", "book.html", "ph-ticket"],
      ["Heritage archive", "heritage.html", "ph-bank"],
      ["Add to the archive", "heritage.html#contribute", "ph-plus-circle"],
      ["All states and territories", "states.html", "ph-compass"],
      ["My trips", "trips.html", "ph-suitcase-rolling"],
      ["About the project", "about.html", "ph-info"],
    ];
    const run = () => {
      const t = q.value.trim().toLowerCase();
      const m = (s) => String(s || "").toLowerCase();
      const rank = (name) => (m(name).startsWith(t) ? 0 : 1);
      const pick = (list, fn) => (t ? list.filter(fn) : []);
      const groups = [
        ["States", pick(DH.states || [], (x) => m(x.name + " " + x.native + " " + x.capital).includes(t)).sort((a, b) => rank(a.name) - rank(b.name)).slice(0, 5).map((x) => ({ title: x.name, sub: x.native, href: `state.html?s=${x.id}`, icon: "ph-map-pin" }))],
        ["Heritage", pick(DH.sites || [], (x) => m(x.name + " " + x.place + " " + x.period).includes(t)).sort((a, b) => rank(a.name) - rank(b.name)).slice(0, 5).map((x) => ({ title: x.name, sub: `${x.place}${x.unesco ? ", UNESCO " + x.unesco : ""}`, href: `heritage.html?site=${x.id}`, icon: "ph-bank" }))],
        ["Cities and towns", pick(DH.places(), (x) => m(x.name + " " + x.native).includes(t)).sort((a, b) => rank(a.name) - rank(b.name)).slice(0, 5).map((x) => ({ title: x.name, sub: `${DH.stateName(x.state)}, ${x.idealDays} days suggested`, href: `state.html?s=${x.state}&c=${x.id}#cities`, icon: "ph-buildings" }))],
        ["Places to see", t.length < 3 ? [] : DH.places().flatMap((c) => [...c.attractions, ...(c.dayTrips || [])].filter((a) => m(a.name).includes(t)).map((a) => ({ title: a.name, sub: `${c.name}, ${DH.stateName(c.state)}`, href: `state.html?s=${c.state}&c=${c.id}#cities`, icon: "ph-map-pin-line" }))).slice(0, 6)],
        ["Festivals", pick(DH.festivals || [], (x) => m(x.name + " " + x.native).includes(t)).slice(0, 4).map((x) => ({ title: x.name, sub: x.when, href: `index.html#festivals`, icon: "ph-confetti" }))],
        ["Book", pick(DH.asi || [], (x) => m(x.name).includes(t)).slice(0, 3).map((x) => ({ title: x.name, sub: "Entry ticket", href: `book.html?site=asi:${x.id}`, icon: "ph-ticket" }))],
        ["Pages", pages.filter(([n]) => !t || m(n).includes(t)).map(([n, h, i]) => ({ title: n, sub: "", href: h, icon: i }))],
      ].filter(([, l]) => l.length);
      items = groups.flatMap(([, l]) => l);
      hi = Math.min(hi, Math.max(0, items.length - 1));
      let k = -1;
      res.innerHTML = items.length
        ? groups
            .map(
              ([g, l]) =>
                `<p class="palette__group">${g}</p>` +
                l.map((it) => (k++, `<a href="${it.href}" class="palette__item${k === hi ? " is-hi" : ""}" data-k="${k}"><i class="ph ${it.icon}"></i><span>${DH.esc(it.title)}</span><small>${DH.esc(it.sub)}</small></a>`)).join("")
            )
            .join("")
        : `<p class="palette__none">Nothing called "${DH.esc(q.value)}" yet. Try a state, a monument or a festival.</p>`;
    };
    q.addEventListener("input", () => {
      hi = 0;
      run();
    });
    q.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        hi = (hi + (e.key === "ArrowDown" ? 1 : -1) + items.length) % Math.max(1, items.length);
        run();
        DH.$(".is-hi", res)?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && items[hi]) {
        e.preventDefault();
        DH.close();
        const href = items[hi].href;
        href.split("#")[0] === page ? DH.scrollTo(DH.$("#" + href.split("#")[1]) || document.body) : DH.go(href);
      }
    });
    res.addEventListener("pointermove", (e) => {
      const a = e.target.closest("[data-k]");
      if (a && +a.dataset.k !== hi) {
        hi = +a.dataset.k;
        DH.$$(".palette__item", res).forEach((x) => x.classList.toggle("is-hi", x === a));
      }
    });
    res.addEventListener("click", () => DH.close());
    pal.addEventListener("click", (e) => e.target === pal && DH.close());
    pal._run = run;
    return pal;
  }
  DH.openPalette = () => {
    const p = palette();
    DH.loadData(["states", "sites", "destinations", "cities", "festivals", "asi"]).then(() => p._run());
    DH.$("#pal-q", p).value = "";
    p._run();
    DH.open(p);
    setTimeout(() => DH.$("#pal-q", p).focus(), 30);
  };
  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
    if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
      e.preventDefault();
      DH.openPalette();
    }
  });
  document.addEventListener("click", (e) => e.target.closest("[data-palette]") && DH.openPalette());

  /* ---------- lossless full-site language & local dialect engine ---------- */
  let _translating = false;
  let _langObserver = null;
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "CODE", "KBD", "SVG", "TEXTAREA"]);
  function shouldSkipNode(el) {
    if (!el || el.nodeType !== 1) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest?.("[data-no-i18n], .lang-pal, .eticket__id, .nav__count, .greet__track, .footer__word")) return true;
    return false;
  }

  DH.translateDOM = (scope = document.body) => {
    if (!scope || !DH.trText) return;
    if (_translating) return;
    _translating = true;
    _langObserver?.disconnect();
    try {
      if (document._dhTitleOrig === undefined) document._dhTitleOrig = document.title;
      const nextTitle = DH.t(document._dhTitleOrig);
      if (document.title !== nextTitle) document.title = nextTitle;

      const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          if (shouldSkipNode(node.parentElement)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      const nodes = [];
      let cur;
      while ((cur = walker.nextNode())) nodes.push(cur);
      nodes.forEach((n) => {
        if (n._dhOrig === undefined) n._dhOrig = n.nodeValue;
        const next = DH.t(n._dhOrig);
        if (n.nodeValue !== next) n.nodeValue = next;
      });

      const els = scope.querySelectorAll ? [scope, ...scope.querySelectorAll("input, textarea, select, button, a, [title], [aria-label]")] : [];
      els.forEach((el) => {
        if (!el || el.nodeType !== 1 || shouldSkipNode(el)) return;
        if (el.hasAttribute("placeholder")) {
          if (el.dataset.dhPhOrig === undefined) el.dataset.dhPhOrig = el.getAttribute("placeholder") || "";
          const np = DH.t(el.dataset.dhPhOrig);
          if (el.getAttribute("placeholder") !== np) el.setAttribute("placeholder", np);
        }
        if (el.hasAttribute("title") && !el.matches("[data-theme-toggle], [data-lang-open]")) {
          if (el.dataset.dhTitleOrig === undefined) el.dataset.dhTitleOrig = el.getAttribute("title") || "";
          const nt = DH.t(el.dataset.dhTitleOrig);
          if (el.getAttribute("title") !== nt) el.setAttribute("title", nt);
        }
        if (el.hasAttribute("aria-label") && !el.matches("[data-theme-toggle], [data-lang-open]")) {
          if (el.dataset.dhAriaOrig === undefined) el.dataset.dhAriaOrig = el.getAttribute("aria-label") || "";
          const na = DH.t(el.dataset.dhAriaOrig);
          if (el.getAttribute("aria-label") !== na) el.setAttribute("aria-label", na);
        }
      });
    } finally {
      _langObserver?.takeRecords();
      if (_langObserver && document.body) _langObserver.observe(document.body, { childList: true, subtree: true });
      _translating = false;
    }
  };

  function updateLangBadges() {
    const meta = DH.getLangMeta ? DH.getLangMeta(DH.lang) : { id: "en", native: "English", lang: "en" };
    root.lang = meta.lang || "en";
    const shortLabel = meta.id === "en" ? "EN" : meta.native.split("·")[0].trim();
    DH.$$("[data-lang-label]").forEach((el) => (el.textContent = shortLabel));
  }

  DH.setLang = (id) => {
    DH.lang = DH.LANGS?.some((l) => l.id === id) ? id : "en";
    DH.store.set("lang", DH.lang);
    updateLangBadges();

    _langObserver?.disconnect();
    DH.$$("[data-split]").forEach((el) => {
      if (el._dhRawHtml !== undefined) {
        el.innerHTML = el._dhRawHtml;
        el.style.visibility = "visible";
      }
    });
    window.dispatchEvent(new CustomEvent("dh:lang", { detail: { lang: DH.lang } }));
    DH.translateDOM(document.body);
    const meta = DH.getLangMeta ? DH.getLangMeta(DH.lang) : { name: "English", native: "English" };
    DH.toast(`${meta.native} (${meta.name})`, "ph-translate");
  };

  let langPal;
  function langPalette() {
    if (langPal) return langPal;
    langPal = document.createElement("div");
    langPal.className = "palette lang-pal";
    langPal.setAttribute("role", "dialog");
    langPal.setAttribute("aria-modal", "true");
    langPal.setAttribute("aria-label", "Choose language or local dialect");
    langPal.setAttribute("aria-hidden", "true");
    langPal.innerHTML = `<div class="palette__box" data-no-i18n><label class="palette__field"><i class="ph ph-translate"></i><span class="sr-only">Search languages</span><input id="lang-q" placeholder="Search 76 languages & local dialects (Hindi, Tamil, Bhojpuri, Tulu, Khasi...)" autocomplete="off" autofocus></label><div class="palette__res" id="lang-res" data-lenis-prevent></div><p class="palette__foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>Enter</kbd> to switch</span><span><kbd>Esc</kbd> to close</span></p></div>`;
    document.body.appendChild(langPal);
    const q = DH.$("#lang-q", langPal);
    const res = DH.$("#lang-res", langPal);
    let items = [];
    let hi = 0;
    const run = () => {
      const t = q.value.trim().toLowerCase();
      const all = (DH.LANGS || []).filter((l) => !t || `${l.name} ${l.native} ${l.states} ${l.id}`.toLowerCase().includes(t));
      const groups = [
        ["Scheduled Languages & English", all.filter((l) => l.group === "scheduled")],
        ["Regional & Local Dialects of India", all.filter((l) => l.group === "dialect")],
      ].filter(([, list]) => list.length);
      items = groups.flatMap(([, list]) => list);
      hi = Math.min(hi, Math.max(0, items.length - 1));
      let k = -1;
      res.innerHTML = items.length
        ? groups
            .map(
              ([title, list]) =>
                `<p class="palette__group">${title}</p>` +
                list
                  .map(
                    (l) => (
                      k++,
                      `<button type="button" class="palette__item lang-pal__item${l.id === DH.lang ? " is-on" : ""}${k === hi ? " is-hi" : ""}" data-lang-pick="${l.id}" data-k="${k}">
                        <span class="lang-pal__title"><span class="lang-pal__native">${DH.esc(l.native)}</span><span class="lang-pal__name">${DH.esc(l.name)}</span></span>
                        <small class="lang-pal__states">${DH.esc(l.states)}</small>
                      </button>`
                    )
                  )
                  .join("")
            )
            .join("")
        : `<p class="palette__none">No language or dialect matching "${DH.esc(q.value)}".</p>`;
    };
    q.addEventListener("input", () => {
      hi = 0;
      run();
    });
    q.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        hi = (hi + (e.key === "ArrowDown" ? 1 : -1) + items.length) % Math.max(1, items.length);
        run();
        DH.$(".is-hi", res)?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter" && items[hi]) {
        e.preventDefault();
        const id = items[hi].id;
        DH.close();
        DH.setLang(id);
      }
    });
    res.addEventListener("pointermove", (e) => {
      const b = e.target.closest("[data-k]");
      if (b && +b.dataset.k !== hi) {
        hi = +b.dataset.k;
        DH.$$(".palette__item", res).forEach((x) => x.classList.toggle("is-hi", x === b));
      }
    });
    res.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang-pick]");
      if (!b) return;
      const id = b.dataset.langPick;
      DH.close();
      DH.setLang(id);
    });
    langPal.addEventListener("click", (e) => e.target === langPal && DH.close());
    langPal._run = run;
    return langPal;
  }

  DH.openLangPalette = () => {
    DH.closeMenu?.();
    const p = langPalette();
    DH.$("#lang-q", p).value = "";
    p._run();
    DH.open(p);
    setTimeout(() => DH.$("#lang-q", p).focus(), 30);
  };
  document.addEventListener("click", (e) => e.target.closest("[data-lang-open]") && DH.openLangPalette());

  // Automatically translate newly added UI nodes when a non-English language is active
  const pendingRoots = new Set();
  let _mutScheduled = false;
  _langObserver = new MutationObserver((list) => {
    if (_translating || DH.lang === "en") return;
    list.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && !shouldSkipNode(n) && pendingRoots.add(n)));
    if (!pendingRoots.size || _mutScheduled) return;
    _mutScheduled = true;
    queueMicrotask(() => {
      _mutScheduled = false;
      const targets = [...pendingRoots];
      pendingRoots.clear();
      if (DH.lang === "en") return;
      targets.forEach((t) => t.isConnected && DH.translateDOM(t));
    });
  });
  if (document.body) _langObserver.observe(document.body, { childList: true, subtree: true });

  const enableClean = () => {
    DH.cleanUrls = true;
    const replace = history.replaceState.bind(history);
    history.replaceState = (st, t, u) => replace(st, t, u == null ? u : DH.cleanUrl(String(u)));
    if (/\.html$/.test(location.pathname)) replace(history.state, "", DH.cleanUrl(lastSeg) + location.search + location.hash);
    const tidy = (scope) =>
      scope.querySelectorAll?.('a[href*=".html"]').forEach((a) => {
        const h = a.getAttribute("href");
        if (!/^[a-z]+:/i.test(h)) a.setAttribute("href", DH.cleanUrl(h));
      });
    new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && (n.matches?.('a[href*=".html"]') ? tidy(n.parentNode) : tidy(n))))).observe(document.documentElement, { childList: true, subtree: true });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => tidy(document));
    else tidy(document);
  };
  if (DH.cleanUrls) enableClean();
  else if (httpish && sessionStorage.getItem("dh:clean") === null) {
    // ask the server once per visit whether it resolves extension-less addresses
    fetch("about", { method: "HEAD", cache: "no-store" })
      .then((r) => {
        const ok = r.ok && /html/.test(r.headers.get("content-type") || "");
        sessionStorage.setItem("dh:clean", ok ? "1" : "0");
        if (ok) enableClean();
      })
      .catch(() => sessionStorage.setItem("dh:clean", "0"));
  }

  /* ---------- boot ---------- */
  renderNav();
  renderFooter();
  curtain();
  DH.updateTripCount();
  window.addEventListener("storage", DH.updateTripCount);
  if (DH.lang !== "en") DH.translateDOM(document.body);

  const ready = [];
  DH.ready = (fn) => ready.push(fn);

  function boot() {
    setupScroll();
    if (!window.gsap) {
      ready.forEach((fn) => fn());
      return;
    }
    setupNav();
    const go = () => {
      // page code first, so pinned sections exist before the reveal triggers below them are measured
      ready.forEach((fn) => {
        try {
          fn();
        } catch (err) {
          console.error(err);
        }
      });
      setupSplits();
      setupReveals();
      DH.revealMedia();
      DH.parallax();
      DH.magnetic();
      setupFooter();
      if (DH.lang !== "en") DH.translateDOM(document.body);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      curtainOut();
      // arriving with #section in the URL: jump there once pinned sections have their real size
      if (location.hash.length > 1) {
        const t = document.getElementById(location.hash.slice(1));
        if (t) setTimeout(() => DH.scrollTo(t, -40), 380);
      }
    };
    const fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();
    fonts.then(go);
    window.addEventListener("load", () => ScrollTrigger.refresh());
    let lastH = document.documentElement.scrollHeight;
    new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - lastH) > 40) {
        lastH = h;
        clearTimeout(DH._rt);
        DH._rt = setTimeout(() => ScrollTrigger.refresh(), 200);
      }
    }).observe(document.body);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
