import { useCallback, useRef } from 'react';

export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  const onPointerMove = useCallback((e: React.PointerEvent<T>) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    const clampedX = Math.max(-10, Math.min(10, dx));
    const clampedY = Math.max(-10, Math.min(10, dy));
    el.style.setProperty('--mx', `${clampedX.toFixed(2)}px`);
    el.style.setProperty('--my', `${clampedY.toFixed(2)}px`);
  }, []);

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mx', '0px');
    el.style.setProperty('--my', '0px');
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
