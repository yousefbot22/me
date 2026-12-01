/* ---------- Config ---------- */
const contactEmail = ""; // set real email to enable mailto

/* ---------- Motion prefs ---------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

/* ---------- Language ---------- */
const toggle = document.getElementById("langToggle");
const html = document.documentElement;
const body = document.body;
const STORAGE_KEY = "ym-lang";

function applyLanguage(lang) {
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  body.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
    el.innerHTML = el.dataset[lang];
  });
  toggle.textContent = lang === "en" ? "عربي" : "English";
  toggle.setAttribute("aria-label", lang === "en" ? "التبديل إلى العربية" : "Switch to English");
  document.title = lang === "en" ? "Yousef Mohamed | Full Stack Developer" : "يوسف محمد | مطوّر متكامل";
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
}

let savedLang = "en";
try { savedLang = localStorage.getItem(STORAGE_KEY) || "en"; } catch (_) {}
applyLanguage(savedLang);

toggle.addEventListener("click", () => applyLanguage(html.lang === "en" ? "ar" : "en"));

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const primaryNav = document.getElementById("primaryNav");
if (menuBtn && primaryNav) {
  menuBtn.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  primaryNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- Year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Contact button ---------- */
const contactBtn = document.getElementById("contactBtn");
const contactNote = document.getElementById("contactNote");
if (contactBtn) {
  if (contactEmail) {
    contactBtn.href = `mailto:${contactEmail}`;
    if (contactNote) contactNote.hidden = true;
  } else {
    contactBtn.href = "#contact";
  }
}

/* ---------- Reveal on scroll ---------- */
const revealTargets = document.querySelectorAll(".reveal, .reveal-card, [data-reveal], [data-stagger]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Scroll progress + nav hide ---------- */
const progressBar = document.getElementById("scrollProgress");
const siteNav = document.getElementById("siteNav");
let lastScroll = window.scrollY;
let navTicking = false;

function onScroll() {
  const y = window.scrollY;
  // Progress
  if (progressBar) {
    const scrollable = html.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${scrollable > 0 ? y / scrollable : 0})`;
  }
  // Nav hide/show + scrolled state
  if (siteNav) {
    siteNav.classList.toggle("nav-scrolled", y > 20);
    if (y > lastScroll && y > 200) siteNav.classList.add("nav-hidden");
    else siteNav.classList.remove("nav-hidden");
  }
  lastScroll = y;
  navTicking = false;
}
window.addEventListener("scroll", () => {
  if (!navTicking) {
    requestAnimationFrame(onScroll);
    navTicking = true;
  }
}, { passive: true });
onScroll();

/* ---------- Hero art tilt ---------- */
const heroArt = document.getElementById("heroArt");
const core = heroArt && heroArt.querySelector(".core");
if (heroArt && core && finePointer && !prefersReducedMotion.matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    core.style.transform = `rotate(${-6 + x * 8}deg) translate3d(${x * 10}px, ${y * 10}px, 0)`;
  });
  heroArt.addEventListener("pointerleave", () => { core.style.transform = ""; });
}

/* ---------- Cursor glow ---------- */
const glow = document.getElementById("cursorGlow");
if (glow && finePointer && !prefersReducedMotion.matches) {
  let gx = window.innerWidth / 2, gy = window.innerHeight / 2;
  let tx = gx, ty = gy;
  window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
  (function loop() {
    gx += (tx - gx) * 0.12;
    gy += (ty - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- Card tilt + spotlight ---------- */
if (finePointer && !prefersReducedMotion.matches) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      const rx = (y - 0.5) * -6;
      const ry = (x - 0.5) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* ---------- Magnetic buttons ---------- */
if (finePointer && !prefersReducedMotion.matches) {
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.2;
      const y = (e.clientY - r.top - r.height / 2) * 0.2;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ---------- Stats count-up ---------- */
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  const dur = 1200;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const countEls = document.querySelectorAll("[data-count]");
if (countEls.length) {
  const countIO = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCount(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  countEls.forEach((el) => countIO.observe(el));
}

/* ---------- Page loader ---------- */
(function initLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;
  const hide = () => {
    loader.style.opacity = "0";
    loader.style.transform = "scale(1.02)";
    setTimeout(() => loader.parentNode && loader.parentNode.removeChild(loader), 600);
  };
  if (prefersReducedMotion.matches) { loader.remove(); return; }
  window.addEventListener("load", hide, { once: true });
  setTimeout(() => { if (document.body.contains(loader)) hide(); }, 5000);
})();