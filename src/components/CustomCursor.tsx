import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useScroll';

interface CursorState {
  label: string;
  variant: 'default' | 'hover' | 'view' | 'open' | 'play';
}

export default function CustomCursor() {
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CursorState>({ label: '', variant: 'default' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia('(hover: none)').matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      const target = e.target as HTMLElement;
      const interactive = target.closest('[data-cursor]');
      if (interactive) {
        const label = interactive.getAttribute('data-cursor-label') || '';
        const variant = (interactive.getAttribute('data-cursor') as CursorState['variant']) || 'hover';
        setState({ label, variant });
      } else if (target.closest('a, button')) {
        setState({ label: '', variant: 'hover' });
      } else {
        setState({ label: '', variant: 'default' });
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;

  const ringSize =
    state.variant === 'default' ? 36 : state.variant === 'hover' ? 56 : 72;
  const showLabel = state.variant === 'view' || state.variant === 'open' || state.variant === 'play';

  return (
    <div className={`pointer-events-none fixed inset-0 z-[90] ${visible ? '' : 'opacity-0'}`}>
      <div
        ref={dotRef}
        className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white"
      />
      <div
        ref={ringRef}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-white/40 transition-[width,height,background-color,border-color] duration-300 ease-out"
        style={{
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          backgroundColor: showLabel ? 'rgba(255,255,255,0.9)' : 'transparent',
          borderColor: showLabel ? 'transparent' : 'rgba(255,255,255,0.4)',
        }}
      >
        {showLabel && (
          <span className="font-mono text-[9px] font-medium uppercase tracking-wider text-ink-950">
            {state.label || state.variant}
          </span>
        )}
      </div>
    </div>
  );
}