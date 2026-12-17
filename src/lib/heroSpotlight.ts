export function heroSpotlight(gridNode: HTMLElement) {
  if (typeof window === 'undefined') return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  let gx = 0;
  let gy = 0;
  let tx = 0;
  let ty = 0;
  let rafId = 0;

  const resetTarget = () => {
    const rect = gridNode.getBoundingClientRect();
    tx = rect.width / 2;
    ty = rect.height * 0.35;
  };

  resetTarget();
  gx = tx;
  gy = ty;

  const onMouseMove = (e: MouseEvent) => {
    const heroEl = gridNode.parentElement;
    if (!heroEl) return;
    const heroRect = heroEl.getBoundingClientRect();
    const gridRect = gridNode.getBoundingClientRect();
    const activeTop = heroRect.top + heroRect.height * 0.25;

    if (e.clientY >= activeTop && e.clientY <= heroRect.bottom) {
      tx = e.clientX - gridRect.left;
      ty = e.clientY - gridRect.top;
    } else {
      resetTarget();
    }
  };

  const tick = () => {
    gx += (tx - gx) * 0.08;
    gy += (ty - gy) * 0.08;
    gridNode.style.setProperty('--mx', `${gx}px`);
    gridNode.style.setProperty('--my', `${gy}px`);
    rafId = window.requestAnimationFrame(tick);
  };

  document.addEventListener('mousemove', onMouseMove, { passive: true });
  rafId = window.requestAnimationFrame(tick);

  return {
    destroy() {
      document.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
    },
  };
}
