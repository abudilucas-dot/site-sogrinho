export function startSiteTransition(update: () => void | Promise<void>) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    void update();
    return;
  }

  const transition = document.startViewTransition(update);
  // A second action can skip the animation while the update still succeeds.
  void transition.ready.catch(() => {});
  return transition;
}
