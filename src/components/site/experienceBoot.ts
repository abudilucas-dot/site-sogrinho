// Runs before hydration: restoration and the intro never depend on a heavy component.
export const experienceBoot = `(() => {
  if (location.pathname !== "/") return;
  const root = document.documentElement;
  const navigation = performance.getEntriesByType("navigation")[0];
  const key = "churrasgril:scroll:" + location.pathname;
  let saved = 0;
  try { saved = Number(sessionStorage.getItem(key)) || 0; } catch {}
  const reloading = navigation?.type === "reload";
  const historyReturn = navigation?.type === "back_forward";
  let ready = false;
  let saveTimer;
  const release = () => {
    root.removeAttribute("data-brand-intro");
    document.querySelectorAll("[data-intro-inert]").forEach(element => {
      element.inert = false;
      element.removeAttribute("data-intro-inert");
    });
  };
  const save = () => {
    if (!ready || root.hasAttribute("data-media-open")) return;
    try { sessionStorage.setItem(key, String(scrollY)); } catch {}
  };
  const restore = () => {
    if (reloading && saved > 8) scrollTo({ top: saved, behavior: "instant" });
    ready = true;
  };
  const safety = setTimeout(release, 2400);
  addEventListener("pageshow", event => {
    if (event.persisted) release();
    requestAnimationFrame(restore);
  });
  addEventListener("pagehide", () => { save(); release(); });
  addEventListener("beforeunload", save);
  addEventListener("scroll", () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 120);
  }, { passive: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) save(); });
  if (reloading && saved > 8 && "scrollRestoration" in history) {
    history.scrollRestoration = "manual";
    addEventListener("load", () => {
      restore();
      history.scrollRestoration = "auto";
    }, { once: true });
  }
  const atStart = !location.hash || location.hash === "#inicio";
  if (atStart && !historyReturn && !(reloading && saved > 8) && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.setAttribute("data-brand-intro", "");
    window.dispatchEvent(new Event("churrasgril:scroll-lock"));
    addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll(".craft-site > header, .craft-site > main, .craft-site > footer, .craft-skip-link").forEach(element => {
        if (root.hasAttribute("data-brand-intro")) { element.inert = true; element.setAttribute("data-intro-inert", ""); }
      });
      setTimeout(() => { release(); clearTimeout(safety); }, 1800);
    }, { once: true });
  }
})();`;
