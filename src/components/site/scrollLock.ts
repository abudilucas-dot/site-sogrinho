let locks = 0;
let previousOverflow = "";

export function lockPageScroll() {
  const root = document.documentElement;
  if (locks++ === 0) {
    previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    root.setAttribute("data-media-open", "");
    window.dispatchEvent(new Event("churrasgril:scroll-lock"));
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks === 0) {
      root.style.overflow = previousOverflow;
      root.removeAttribute("data-media-open");
    }
  };
}
