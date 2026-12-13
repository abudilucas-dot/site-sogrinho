import { useEffect, useRef } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

type Scene = { element: HTMLElement; top: number; height: number; state?: string };

export function useCraftScroll() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = ref.current;
    if (!page) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let elements = page.querySelectorAll<HTMLElement>("[data-craft]");
    let scenes: Scene[] = [];
    let frame = 0;
    let stopped = false;
    let needsLayout = true;
    let opening = "";

    function update() {
      frame = 0;
      if (!page || stopped) return;
      if (preference.matches) {
        page.removeAttribute("data-motion");
        return;
      }

      const offset = window.scrollY;
      const viewport = window.innerHeight;
      if (needsLayout) {
        // Read layout as a batch after a resize or content change, before writing any styles.
        scenes = Array.from(elements, (element) => {
          const bounds = element.getBoundingClientRect();
          return { element, top: bounds.top + offset, height: bounds.height };
        });
        needsLayout = false;
      }

      const doorPosition = clamp(offset / Math.min(470, viewport * 0.55)).toFixed(4);
      if (opening !== doorPosition) {
        page.style.setProperty("--opening-progress", doorPosition);
        opening = doorPosition;
      }

      scenes.forEach((scene) => {
        const top = scene.top - offset;
        const entry = clamp((viewport * 0.98 - top) / (viewport * 0.65));
        const craft = (entry * entry * (3 - 2 * entry)).toFixed(4);
        const travel = clamp((viewport - top) / (viewport + scene.height)).toFixed(4);
        const state = craft + ":" + travel;
        if (scene.state === state) return;

        scene.element.style.setProperty("--craft-progress", craft);
        scene.element.style.setProperty("--scroll-travel", travel);
        scene.state = state;
      });
      if (!page.hasAttribute("data-motion")) page.setAttribute("data-motion", "");
    }

    function schedule() {
      if (!frame && !stopped) frame = window.requestAnimationFrame(update);
    }

    function invalidateLayout() {
      needsLayout = true;
      schedule();
    }

    const resize = new ResizeObserver(invalidateLayout);
    resize.observe(page);
    const renderedContent = new MutationObserver(() => {
      elements = page.querySelectorAll<HTMLElement>("[data-craft]");
      invalidateLayout();
    });
    renderedContent.observe(page, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidateLayout);
    page.addEventListener("load", invalidateLayout, true);
    preference.addEventListener("change", invalidateLayout);
    void document.fonts.ready.then(invalidateLayout);
    schedule();

    return () => {
      stopped = true;
      resize.disconnect();
      renderedContent.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidateLayout);
      page.removeEventListener("load", invalidateLayout, true);
      preference.removeEventListener("change", invalidateLayout);
    };
  }, []);

  return ref;
}
