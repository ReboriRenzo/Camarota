/* ============================================================
   CAMAROTA TURISMO — Inmersive scroll experience
   GSAP + ScrollTrigger
   ============================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const hasGSAP = typeof window.gsap !== "undefined";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add(hasGSAP && !reduce ? "js-gsap" : "no-gsap");

  /* ---------- Año del footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Slider del hero (cambia cada 3 segundos) ---------- */
  const heroSlides = document.querySelectorAll(".hero-slide");
  if (heroSlides.length > 1) {
    let hs = 0;
    setInterval(() => {
      heroSlides[hs].classList.remove("active");
      hs = (hs + 1) % heroSlides.length;
      heroSlides[hs].classList.add("active");
    }, 3000);
  }

  /* ============================================================
     NAVBAR + PROGRESO DE SCROLL
     ============================================================ */
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scrollProgress");
  addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", scrollY > 40);
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (progress) progress.style.width = pct + "%";
  });

  /* ============================================================
     SCROLL SUAVE EN ENLACES INTERNOS (sin CSS scroll-behavior,
     para no romper el pin / scrub de ScrollTrigger)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* ============================================================
     TARJETAS: tap para desplegar info (solo móvil)
     ============================================================ */
  const mqCardTap = window.matchMedia("(max-width: 859px)");
  document.querySelectorAll(".destino-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (!mqCardTap.matches) return;
      if (e.target.closest(".destino-btn")) return; // dejar navegar "Ver más"
      card.classList.toggle("open");
    });
  });

  /* ============================================================
     PARTÍCULAS DEL HERO (fondo abstracto en movimiento)
     ============================================================ */
  const canvas = document.getElementById("particles");
  if (canvas && !reduce) {
    const ctx = canvas.getContext("2d");
    let parts = [], mouse = { x: null, y: null };
    const hero = document.getElementById("hero");
    function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
    function init() {
      parts = [];
      const n = Math.min(90, Math.floor(canvas.width / 16));
      for (let i = 0; i < n; i++) parts.push({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
      });
    }
    resize(); init();
    addEventListener("resize", () => { resize(); init(); });
    hero.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = null; });
    (function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245,166,35,.55)"; ctx.fill();
      });
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const d = Math.hypot(parts[i].x - parts[j].x, parts[i].y - parts[j].y);
          if (d < 120) { ctx.beginPath(); ctx.strokeStyle = `rgba(245,166,35,${.12 * (1 - d / 120)})`; ctx.lineWidth = 1; ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(parts[j].x, parts[j].y); ctx.stroke(); }
        }
        if (mouse.x !== null) {
          const d = Math.hypot(parts[i].x - mouse.x, parts[i].y - mouse.y);
          if (d < 160) { ctx.beginPath(); ctx.strokeStyle = `rgba(255,255,255,${.18 * (1 - d / 160)})`; ctx.lineWidth = 1; ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        }
      }
      requestAnimationFrame(draw);
    })();
  }

  /* ============================================================
     FORMULARIO → WHATSAPP
     ============================================================ */
  const form = document.getElementById("whatsappForm");
  const WHATSAPP_NUMBER = "5493541661426";
  function setError(name, msg) {
    const g = form.querySelector(`#${name}`).closest(".form-group");
    const e = form.querySelector(`.form-error[data-for="${name}"]`);
    g.classList.toggle("invalid", !!msg); e.textContent = msg || "";
  }
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = form.nombre.value.trim(), email = form.email.value.trim(),
        destino = form.destino.value.trim(), mensaje = form.mensaje.value.trim();
      let ok = true;
      if (!nombre) { setError("nombre", "Por favor ingresá tu nombre."); ok = false; } else setError("nombre", "");
      if (!email) { setError("email", "Por favor ingresá tu email."); ok = false; }
      else if (!validEmail(email)) { setError("email", "Ingresá un email válido."); ok = false; } else setError("email", "");
      if (!destino) { setError("destino", "Contanos el destino de interés."); ok = false; } else setError("destino", "");
      if (!mensaje) { setError("mensaje", "Escribinos un breve mensaje."); ok = false; } else setError("mensaje", "");
      if (!ok) return;
      const texto = `¡Hola CAMAROTA TURISMO! 👋%0A%0A*Nombre:* ${encodeURIComponent(nombre)}%0A*Email:* ${encodeURIComponent(email)}%0A*Destino de interés:* ${encodeURIComponent(destino)}%0A*Mensaje:* ${encodeURIComponent(mensaje)}`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`, "_blank");
    });
  }

  /* ============================================================
     CONTADORES
     ============================================================ */
  function runCounters() {
    document.querySelectorAll(".stat-num[data-count]").forEach((el) => {
      if (el.dataset.done) return; el.dataset.done = "1";
      const target = +el.dataset.count; let cur = 0; const step = Math.max(1, Math.ceil(target / 60));
      (function tick() { cur += step; if (cur >= target) el.textContent = target; else { el.textContent = cur; requestAnimationFrame(tick); } })();
    });
  }

  /* ============================================================
     SI NO HAY GSAP → fallback simple (IntersectionObserver)
     ============================================================ */
  if (!hasGSAP || reduce) {
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((es) => es.forEach((en) => {
        if (en.isIntersecting) { en.target.style.opacity = 1; en.target.style.transform = "none"; obs.unobserve(en.target); }
      }), { threshold: 0.15 });
      document.querySelectorAll("[data-reveal],[data-reveal-words]").forEach((el) => obs.observe(el));
      const cObs = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { runCounters(); cObs.disconnect(); } }), { threshold: .4 });
      const stat = document.querySelector(".stat-num"); if (stat) cObs.observe(stat);
    } else runCounters();
    return;
  }

  /* ============================================================
     GSAP / ScrollTrigger
     ============================================================ */
  gsap.registerPlugin(ScrollTrigger);

  // --- Helpers de split de texto ---
  function splitWordsMask(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="word-mask"><span class="word-inner">${w}</span></span>`).join(" ");
    return el.querySelectorAll(".word-inner");
  }
  function splitWords(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(" ");
    return el.querySelectorAll(".word");
  }

  // --- Reveal simple (fade + slide up) ---
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 40 }, {
      autoAlpha: 1, y: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  // --- Staggered text reveal con máscara ---
  gsap.utils.toArray("[data-reveal-words]").forEach((el) => {
    const inners = splitWordsMask(el);
    gsap.set(el, { autoAlpha: 1 });
    gsap.from(inners, {
      yPercent: 120, duration: 0.9, ease: "power4.out", stagger: 0.06,
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  // --- Scroll text-highlight (palabra por palabra) ---
  gsap.utils.toArray("[data-highlight]").forEach((el) => {
    const words = splitWords(el);
    gsap.to(words, {
      color: "#ffffff", stagger: 1, ease: "none",
      scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 55%", scrub: true },
    });
  });

  // --- Máscaras clip-path reveladoras + parallax ---
  gsap.utils.toArray(".reveal-mask").forEach((el) => {
    gsap.to(el, {
      clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });
  gsap.utils.toArray("[data-parallax]").forEach((el) => {
    gsap.to(el, {
      y: () => parseFloat(el.dataset.parallax), ease: "none",
      scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  // --- Footer: entrada suave al aparecer ---
  gsap.from(".reveal-footer .footer-inner", {
    y: 70, autoAlpha: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".reveal-footer", start: "top 92%" },
  });

  // --- Secciones horizontales con pin (solo desktop) ---
  // reverse=false: las tarjetas se desplazan hacia la izquierda.
  // reverse=true: arrancan corridas y se desplazan hacia la derecha (invertido).
  // priority: cuanto más arriba esté la sección en la página, mayor debe ser
  // (ScrollTrigger refresca los pin de mayor a menor para evitar solapamientos).
  function buildHorizontal(sectionId, trackId, reverse, priority) {
    const section = document.getElementById(sectionId);
    const track = document.getElementById(trackId);
    if (!section || !track) return;
    const getScroll = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const from = reverse ? { x: () => -getScroll() } : { x: 0 };
    const to = reverse ? { x: 0, ease: "none" } : { x: () => -getScroll(), ease: "none" };
    to.scrollTrigger = {
      trigger: section, start: "top top",
      end: () => "+=" + getScroll(), scrub: 1, pin: true,
      pinSpacing: true, invalidateOnRefresh: true,
      refreshPriority: priority,
    };
    gsap.fromTo(track, from, to);
  }

  const mm = gsap.matchMedia();
  mm.add("(min-width: 860px)", () => {
    // IMPORTANTE: crear/los pin en el MISMO orden en que aparecen en el DOM
    // (Viajes → Internacional → Trekking) para que el espaciado sea correcto.
    buildHorizontal("destinos", "destinosTrack", false, 3);   // arranca a la izquierda
    buildHorizontal("internacional", "internacionalTrack", true, 2); // arranca a la derecha (invertida)
    buildHorizontal("trekking", "trekkingTrack", false, 1);   // arranca a la izquierda
  });

  // Recalcular medidas cuando todo (imágenes/fuentes/resize) esté listo
  ScrollTrigger.config({ ignoreMobileResize: true });
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refresh);
  }
  // Las imágenes de fondo (CDN) pueden tardar: refrescar al cargar cada una
  let imgPending = 0;
  document.querySelectorAll(".destino-card").forEach((card) => {
    const url = (getComputedStyle(card).getPropertyValue("--img") || "").replace(/^url\(["']?/, "").replace(/["']?\)$/, "").trim();
    if (!url) return;
    imgPending++;
    const im = new Image();
    im.onload = im.onerror = () => { if (--imgPending <= 0) refresh(); };
    im.src = url;
  });
  setTimeout(refresh, 1200);
})();
