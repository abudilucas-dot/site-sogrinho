import { useEffect, useState } from "react";

export function useActiveSection() {
  const [active, setActive] = useState("#inicio");
  useEffect(() => {
    const ids = ["inicio", "servicos", "projetos", "videos", "sobre", "contato"];
    const elements = ids.flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      () => {
        const previous = elements.filter(
          (element) => element.getBoundingClientRect().top <= innerHeight * 0.42,
        );
        const section = previous.at(-1) ?? elements[0];
        if (section) setActive(`#${section.id}`);
      },
      { rootMargin: "-75px 0px -55% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    const onHash = () => {
      if (ids.includes(location.hash.slice(1))) setActive(location.hash);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return active;
}
