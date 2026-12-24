import { useEffect, useRef, useState } from "react";

export type CatalogAssemblyPhase = "static" | "dormant" | "assembling" | "ready" | "leaving";

export const CATALOG_ASSEMBLY_MS = 780;
const DEPARTURE_MS = 320;

/** A timed scene: scroll only starts/stops it; it never determines progress. */
export function useCatalogAssembly() {
  const region = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  // SSR, disabled JS, unsupported observers, and reduced motion all stay visible.
  const [phase, setPhase] = useState<CatalogAssemblyPhase>("static");

  useEffect(() => {
    const area = region.current;
    const drawing = visual.current;
    if (!area || !drawing || typeof IntersectionObserver === "undefined") return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current: CatalogAssemblyPhase = "static";
    let pointerActive = false;
    let focusActive = false;
    let stopped = false;
    let completion = 0;
    let focusCheck = 0;
    let entry: IntersectionObserver;
    let departure: IntersectionObserver;

    function clearCompletion() {
      window.clearTimeout(completion);
      completion = 0;
    }

    function change(next: CatalogAssemblyPhase) {
      if (stopped || current === next) return;
      clearCompletion();
      current = next;
      setPhase(next);
    }

    function evaluate() {
      if (stopped) return;
      const viewport = window.innerHeight;
      const regionBounds = area!.getBoundingClientRect();
      const regionVisible = regionBounds.bottom > 0 && regionBounds.top < viewport;
      // A retained DOM focus after scrolling away is not a current interaction.
      // Expire its protection without moving focus; a real keyboard/input event renews it.
      if (!regionVisible) {
        focusActive = false;
        pointerActive = false;
      }
      if (preference.matches) {
        change("static");
        return;
      }
      const focused = document.activeElement;
      const focusedBounds =
        focusActive && focused instanceof HTMLElement && area!.contains(focused)
          ? focused.getBoundingClientRect()
          : undefined;
      const focusedVisible =
        focusedBounds && focusedBounds.bottom > 0 && focusedBounds.top < viewport;
      if (regionVisible && (pointerActive || focusedVisible)) {
        change("ready");
        return;
      }

      const { top, bottom } = drawing!.getBoundingClientRect();
      // IntersectionObserver may notify at edge adjacency (zero-area intersection).
      // Include that edge so a single notification starts the timed scene reliably.
      const entering = top <= viewport * 0.82 + 1 && bottom >= viewport * 0.18 - 1;
      const outside =
        bottom <= Math.min(72, viewport * 0.12) || top >= viewport - Math.min(48, viewport * 0.08);

      if (entering && (current === "static" || current === "dormant" || current === "leaving")) {
        change("assembling");
        completion = window.setTimeout(() => change("ready"), CATALOG_ASSEMBLY_MS);
      } else if (outside && (current === "ready" || current === "assembling")) {
        change("leaving");
        completion = window.setTimeout(() => change("dormant"), DEPARTURE_MS);
      } else if (current === "static") {
        change("dormant");
      }
    }

    function observe() {
      entry?.disconnect();
      departure?.disconnect();
      const viewport = window.innerHeight;
      entry = new IntersectionObserver(evaluate, {
        rootMargin: `-${viewport * 0.18}px 0px -${viewport * 0.18}px 0px`,
      });
      departure = new IntersectionObserver(evaluate, {
        rootMargin: `-${Math.min(72, viewport * 0.12)}px 0px -${Math.min(48, viewport * 0.08)}px 0px`,
      });
      entry.observe(drawing!);
      departure.observe(drawing!);
      evaluate();
    }

    function pointerStart() {
      pointerActive = true;
      evaluate();
    }
    function pointerEnd() {
      pointerActive = false;
      evaluate();
    }
    function focusOut() {
      window.clearTimeout(focusCheck);
      focusCheck = window.setTimeout(() => {
        if (!area!.contains(document.activeElement)) {
          focusActive = false;
          focusVisibility.disconnect();
        }
        evaluate();
      }, 0);
    }
    function focusActivity() {
      const focused = document.activeElement;
      if (focused instanceof HTMLElement && area!.contains(focused)) {
        focusActive = true;
        focusVisibility.disconnect();
        focusVisibility.observe(focused);
      }
      evaluate();
    }

    // Layout changes (including the mobile measurement form) do not require scroll polling.
    const boundary = new IntersectionObserver(evaluate);
    const focusVisibility = new IntersectionObserver(evaluate);
    boundary.observe(area);
    const resize = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(evaluate);
    resize?.observe(drawing);
    resize?.observe(area);
    area.addEventListener("focusin", focusActivity);
    area.addEventListener("focusout", focusOut);
    area.addEventListener("keydown", focusActivity);
    area.addEventListener("input", focusActivity);
    area.addEventListener("pointerdown", pointerStart);
    window.addEventListener("pointerup", pointerEnd);
    window.addEventListener("pointercancel", pointerEnd);
    window.addEventListener("resize", observe);
    preference.addEventListener("change", evaluate);
    observe();

    return () => {
      stopped = true;
      clearCompletion();
      window.clearTimeout(focusCheck);
      entry.disconnect();
      departure.disconnect();
      boundary.disconnect();
      focusVisibility.disconnect();
      resize?.disconnect();
      area.removeEventListener("focusin", focusActivity);
      area.removeEventListener("focusout", focusOut);
      area.removeEventListener("keydown", focusActivity);
      area.removeEventListener("input", focusActivity);
      area.removeEventListener("pointerdown", pointerStart);
      window.removeEventListener("pointerup", pointerEnd);
      window.removeEventListener("pointercancel", pointerEnd);
      window.removeEventListener("resize", observe);
      preference.removeEventListener("change", evaluate);
    };
  }, []);

  return { region, visual, phase };
}
