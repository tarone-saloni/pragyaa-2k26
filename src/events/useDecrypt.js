// The homepage popup's "decrypt" reveal (src/dossier-encrypt.tsx) for the Events page:
// text scrambles into place as each part scrolls into view.
//
//   const ref = useRef(null);
//   useDecryptOnView(ref, [['.ev-card-title', { variant: 'title' }], ['.ev-facts b', { step: 50 }]]);
//
// Each target is [selector, options]: every match inside ref.current decrypts once,
// `step` ms apart, starting at `delay`. Only use it on text that never changes after it
// appears (the effect replaces the element's text with its own animated span).
// prefers-reduced-motion: nothing is hidden or animated.
import { useEffect, useLayoutEffect } from 'react';
import { encryptText, sweepEncrypted } from '../dossier-encrypt';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useDecryptOnView(ref, targets, { rootMargin = '0px 0px 15% 0px' } = {}) {
  // hide the real text before the first paint so it doesn't flash before scrambling
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return undefined;
    const els = targets.flatMap(([sel]) => [...root.querySelectorAll(sel)]);
    els.forEach((el) => el.classList.add('ev-dec-pending'));
    return () => els.forEach((el) => el.classList.remove('ev-dec-pending'));
    // targets are static per component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return undefined;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      for (const [sel, opts = {}] of targets) {
        const { step = 0, delay = 0, ...rest } = opts;
        root.querySelectorAll(sel).forEach((el, i) => {
          encryptText(el, { ...rest, delay: delay + i * step });
          el.classList.remove('ev-dec-pending');
        });
      }
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { start(); io.disconnect(); }
    }, { rootMargin });
    io.observe(root);
    return () => {
      io.disconnect();
      // release the effect's React roots once this element has left the page
      requestAnimationFrame(sweepEncrypted);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
