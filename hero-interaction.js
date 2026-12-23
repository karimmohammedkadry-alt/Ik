/* Subtle pointer-driven depth for the editorial hero. */
(() => {
  const visual = document.querySelector(".hero-visual");
  const surface = visual?.querySelector(".portrait-placeholder");
  if (!visual || !surface) return;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = finePointer.matches && !reducedMotion.matches;
  let frame = 0;
  let point = { x: 0, y: 0 };

  const reset = () => {
    point = { x: 0, y: 0 };
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    surface.style.removeProperty("--tilt-x");
    surface.style.removeProperty("--tilt-y");
  };

  const syncMotionPreference = () => {
    enabled = finePointer.matches && !reducedMotion.matches;
    if (!enabled) reset();
  };

  const paint = () => {
    frame = 0;
    if (!enabled) return;
    surface.style.setProperty("--tilt-x", (point.y * -4.5).toFixed(2) + "deg");
    surface.style.setProperty("--tilt-y", (point.x * 5.5).toFixed(2) + "deg");
  };

  visual.addEventListener("pointermove", (event) => {
    if (!enabled) return;
    const bounds = visual.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    point = {
      x: Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2)),
      y: Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2))
    };
    if (!frame) frame = window.requestAnimationFrame(paint);
  });

  visual.addEventListener("pointerleave", reset);

  const watchPreference = (query) => {
    if (query.addEventListener) query.addEventListener("change", syncMotionPreference);
    else if (query.addListener) query.addListener(syncMotionPreference);
  };
  watchPreference(finePointer);
  watchPreference(reducedMotion);
})();
