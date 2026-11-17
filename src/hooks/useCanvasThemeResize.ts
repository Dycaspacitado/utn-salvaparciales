import { useEffect, useRef, useState, RefObject } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { installCanvasLayoutGuard, installGuardOnContext } from '@/utils/canvasLayoutGuard';

installCanvasLayoutGuard();

/**
 * Suscripción reactiva al tema global (Claro / Oscuro) y al tamaño real del canvas.
 * Garantiza redibujado fluido sin recargar al cambiar tema o redimensionar la ventana.
 */
export function useCanvasThemeResize(canvasRef: RefObject<HTMLCanvasElement | null>) {
  installCanvasLayoutGuard();
  const curCanvas = canvasRef.current;
  if (curCanvas) installGuardOnContext(curCanvas.getContext('2d'));
  const { isDark: ctxIsDark } = useTheme();
  const [domIsDark, setDomIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : ctxIsDark
  );
  const [resizeTick, setResizeTick] = useState(0);

  const isDark = ctxIsDark;
  const prevDarkRef = useRef<boolean>(isDark);

  useEffect(() => {
    setDomIsDark(ctxIsDark);
  }, [ctxIsDark]);

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const mo = new MutationObserver(() => {
      const hasDark = document.documentElement.classList.contains('dark');
      setDomIsDark(hasDark);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const effectiveDark = ctxIsDark ?? domIsDark;
    if (prevDarkRef.current !== effectiveDark) {
      prevDarkRef.current = effectiveDark;
      const canvas = canvasRef.current;
      if (canvas && typeof canvas.animate === 'function') {
        canvas.animate([{ opacity: 0.78 }, { opacity: 1 }], {
          duration: 200,
          easing: 'ease-out',
        });
      }
    }
  }, [ctxIsDark, domIsDark, canvasRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setResizeTick((t) => t + 1));
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [canvasRef]);

  return { isDark: ctxIsDark ?? domIsDark, resizeTick };
}
