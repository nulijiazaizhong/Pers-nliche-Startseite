import { animate, interpolateColors } from "./anim";
import { initStars } from "./stars";

export function initPage() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initStars();
  initNav();
  initReveals(reduceMotion);
  initTagline(reduceMotion);

  // If the Remotion player never mounts, show the static headline instead.
  window.setTimeout(() => {
    if (!document.documentElement.classList.contains("intro-ok")) {
      document.documentElement.classList.add("intro-failed");
    }
  }, 1200);
}

function applyReveal(el, p) {
  el.style.opacity = String(p);
  el.style.transform = `translateY(${(1 - p) * 32}px)`;
}

function finishReveal(el) {
  el.style.opacity = "1";
  el.style.transform = "translateY(0)";
  el.style.willChange = "auto";
}

function initNav() {
  const toggle = document.querySelector(".nav__toggle");
  const panel = document.querySelector(".nav__panel");
  if (!toggle || !panel) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    panel.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

function initReveals(reduceMotion) {
  const heroEls = Array.from(document.querySelectorAll(".reveal--hero"));
  const sectionEls = Array.from(document.querySelectorAll(".reveal:not(.reveal--hero)"));

  if (reduceMotion) {
    [...heroEls, ...sectionEls].forEach(finishReveal);
    return;
  }

  heroEls.forEach((el) => {
    const delay = Number(el.dataset.delay || 0);
    animate({
      durationMs: 700,
      delayMs: delay,
      onUpdate: (p) => applyReveal(el, p),
      onComplete: () => finishReveal(el),
    });
  });

  if (!("IntersectionObserver" in window)) {
    sectionEls.forEach(finishReveal);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        animate({
          durationMs: 700,
          onUpdate: (p) => applyReveal(el, p),
          onComplete: () => finishReveal(el),
        });
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  sectionEls.forEach((el) => io.observe(el));
}

function initTagline(reduceMotion) {
  const section = document.querySelector(".tagline");
  if (!section) return;
  const words = Array.from(section.querySelectorAll(".tagline__word"));
  if (!words.length) return;

  const lightUp = (word, p) => {
    word.style.color = interpolateColors(p, [0, 1], [
      "rgba(255, 255, 255, 0.28)",
      "rgba(255, 255, 255, 1)",
    ]);
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    words.forEach((word) => lightUp(word, 1));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        words.forEach((word, i) => {
          animate({
            durationMs: 550,
            delayMs: i * 45,
            onUpdate: (p) => lightUp(word, p),
          });
        });
      });
    },
    { threshold: 0.35, rootMargin: "0px 0px -15% 0px" }
  );

  io.observe(section);
}
