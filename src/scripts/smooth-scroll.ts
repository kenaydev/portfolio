// Eased wheel scrolling and in-page links (Lenis). Touch keeps the phone's own
// momentum, and visitors who ask for reduced motion keep the plain browser scroll.
import Lenis from 'lenis';

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let lenis: Lenis | undefined;

const setup = () => {
  lenis?.destroy();
  lenis = reducedMotion.matches ? undefined : new Lenis({ lerp: 0.1, anchors: true, autoRaf: true });
};

setup();
reducedMotion.addEventListener('change', setup);

export const scrollToY = (y: number) => {
  if (lenis) lenis.scrollTo(y, { duration: 1.4 });
  else window.scrollTo(0, y);
};
