import { useEffect, useRef } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function useCraftScroll() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = ref.current;
    if (!page) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scenes = Array.from(page.querySelectorAll<HTMLElement>("[data-craft]"));
    const last = new WeakMap<HTMLElement, string>();
    let frame = 0;
    let stopped = false;

    function update() {
      frame = 0;
      if (!page || stopped) return;
      if (preference.matches) {
        page.removeAttribute("data-motion");
        return;
      }

      const viewport = window.innerHeight;
      const positions = scenes.map((scene) => scene.getBoundingClientRect());
      scenes.forEach((scene, index) => {
        const position = positions[index];
        if (!position) return;
        const entry = clamp((viewport * 0.99 - position.top) / (viewport * 0.65));
        const craft = (entry * entry * (3 - 2 * entry)).toFixed(4);
        const travel = clamp((viewport - position.top) / (viewport + position.height)).toFixed(4);
        const state = craft + ":" + travel;
        if (last.get(scene) === state) return;

        scene.style.setProperty("--craft-progress", craft);
        scene.style.setProperty("--scroll-travel", travel);
        last.set(scene, state);
      });
      page.setAttribute("data-motion", "");
    }

    function schedule() {
      if (!frame && !stopped) frame = window.requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(page);
    const renderedContent = new MutationObserver(() => {
      scenes = Array.from(page.querySelectorAll<HTMLElement>("[data-craft]"));
      schedule();
    });
    renderedContent.observe(page, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);
    document.fonts.ready.then(schedule);
    schedule();

    return () => {
      stopped = true;
      resize.disconnect();
      renderedContent.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);
    };
  }, []);

  return ref;
}
