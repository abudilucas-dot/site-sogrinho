import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";

export function FloatingQuote({ url }: { url: string }) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = linkRef.current;
    if (!link || typeof IntersectionObserver === "undefined") return;

    const panels = document.querySelectorAll("[data-clear-floating-quote]");
    let observer: IntersectionObserver | undefined;

    function observe() {
      observer?.disconnect();
      if (!link) return;

      const bounds = link.getBoundingClientRect();
      const top = Math.max(0, bounds.top - 4);
      const right = Math.max(0, innerWidth - bounds.right - 4);
      const bottom = Math.max(0, innerHeight - bounds.bottom - 4);
      const left = Math.max(0, bounds.left - 4);
      const behindLink = new Set<Element>();

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) behindLink.add(entry.target);
            else behindLink.delete(entry.target);
          }
          link.toggleAttribute("data-over-content", behindLink.size > 0);
        },
        { rootMargin: `-${top}px -${right}px -${bottom}px -${left}px` },
      );
      for (const panel of panels) observer.observe(panel);
    }

    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  return (
    <a
      ref={linkRef}
      className="forge-whatsapp"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Solicitar orçamento pelo WhatsApp"
    >
      <MessageCircle aria-hidden="true" />
    </a>
  );
}
