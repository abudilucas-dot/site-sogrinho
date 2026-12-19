import { useEffect } from "react";

function isDiscreteWheel(event: WheelEvent) {
  const mode = event.deltaMode;
  const amount = Math.abs(event.deltaY);
  if (mode === WheelEvent.DOM_DELTA_LINE)
    return Number.isInteger(amount) && amount > 0 && amount <= 12;

  // Windows mice also emit coarse steps such as 125px. Do not switch
  // between native and eased scrolling based on a list of exact multiples.
  // Fractional/small precision-trackpad deltas keep their native inertia.
  return mode === WheelEvent.DOM_DELTA_PIXEL && amount >= 40 && Number.isInteger(amount);
}

function usesNativeScrolling(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  if (
    target.closest(
      'input, select, textarea, video, [contenteditable]:not([contenteditable="false"])',
    )
  ) {
    return true;
  }

  for (
    let element: Element | null = target;
    element && element !== document.body;
    element = element.parentElement
  ) {
    if (
      element.scrollHeight > element.clientHeight &&
      /^(auto|scroll|overlay)$/.test(getComputedStyle(element).overflowY)
    ) {
      return true;
    }
  }
  return false;
}

export function useMouseWheelScroll() {
  useEffect(() => {
    const enabled = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let target = 0;
    let position = 0;
    let previousTime = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    }

    function move(time: number) {
      const current = window.scrollY;
      if (Math.abs(current - position) > 2) {
        stop();
        return;
      }

      const delta = target - current;
      const elapsed = previousTime ? Math.min(40, time - previousTime) : 16;
      const step = delta * (1 - Math.pow(1 - 0.16, elapsed / (1000 / 60)));
      const done = Math.abs(delta) < 2;
      window.scrollTo({
        top: done ? target : current + Math.sign(step) * Math.max(1, Math.abs(step)),
        behavior: "instant",
      });
      position = window.scrollY;
      previousTime = time;
      if (done || current === position) stop();
      else frame = requestAnimationFrame(move);
    }

    function onWheel(event: WheelEvent) {
      if (
        document.documentElement.hasAttribute("data-brand-intro") ||
        document.documentElement.hasAttribute("data-media-open") ||
        !event.cancelable ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.shiftKey ||
        event.metaKey ||
        event.altKey ||
        event.deltaX !== 0 ||
        !isDiscreteWheel(event) ||
        usesNativeScrolling(event.target)
      ) {
        stop();
        return;
      }

      const scroller = document.scrollingElement;
      if (!scroller) return;
      const current = window.scrollY;
      const delta = event.deltaY * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 32 : 1);
      const continuing = frame && Math.sign(target - current) === Math.sign(delta);
      const limit = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const next = Math.max(0, Math.min(limit, (continuing ? target : current) + delta));
      if (next === current) {
        stop();
        return;
      }

      event.preventDefault();
      target = next;
      if (!frame) {
        position = current;
        frame = requestAnimationFrame(move);
      }
    }

    function sync() {
      window.removeEventListener("wheel", onWheel);
      stop();
      if (enabled.matches) window.addEventListener("wheel", onWheel, { passive: false });
    }

    enabled.addEventListener("change", sync);
    window.addEventListener("pointerdown", stop, { capture: true, passive: true });
    window.addEventListener("keydown", stop, true);
    window.addEventListener("resize", stop);
    window.addEventListener("blur", stop);
    window.addEventListener("churrasgril:scroll-lock", stop);
    sync();

    return () => {
      enabled.removeEventListener("change", sync);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", stop, true);
      window.removeEventListener("keydown", stop, true);
      window.removeEventListener("resize", stop);
      window.removeEventListener("blur", stop);
      window.removeEventListener("churrasgril:scroll-lock", stop);
      stop();
    };
  }, []);
}
