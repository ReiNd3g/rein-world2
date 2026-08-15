import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { worlds } from '@/data/content';
import { useReducedMotion } from '@/hooks/useScroll';

export default function Hero() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef(0);
  const dragOffset = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Auto-rotate carousel
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => {
      setActive((p) => (p + 1) % worlds.length);
    }, 4200);
    return () => clearInterval(id);
  }, [reduced]);

  // Mouse parallax for background
  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      setMouseX(x);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  const activeWorld = worlds[active];

  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    dragStart.current = clientX;
    dragOffset.current = 0;
  };
  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    dragOffset.current = clientX - dragStart.current;
  };
  const handleDragEnd = () => {
    if (!isDragging) return;
    if (Math.abs(dragOffset.current) > 60) {
      if (dragOffset.current < 0) setActive((p) => Math.min(p + 1, worlds.length - 1));
      else setActive((p) => Math.max(p - 1, 0));
    }
    setIsDragging(false);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
    >
      {/* Dynamic background */}
      <div className="absolute inset-0 transition-all duration-1000" style={{
        background: `radial-gradient(ellipse at ${50 + mouseX * 15}% 40%, ${activeWorld.accentSoft}, transparent 60%), radial-gradient(ellipse at ${50 - mouseX * 10}% 80%, rgba(59,130,246,0.08), transparent 50%)`,
      }} />
      <div className="absolute inset-0 opacity-30" style={{
        background: `linear-gradient(${120 + mouseX * 20}deg, transparent 30%, ${activeWorld.accentSoft} 50%, transparent 70%)`,
      }} />

      {/* Floating abstract shapes */}
      {!reduced && (
        <>
          <div
            className="absolute left-[10%] top-[20%] h-64 w-64 rounded-full opacity-20 blur-3xl transition-all duration-1000"
            style={{ background: activeWorld.accent, transform: `translateX(${mouseX * 30}px)` }}
          />
          <div
            className="absolute right-[12%] bottom-[25%] h-80 w-80 rounded-full opacity-10 blur-3xl transition-all duration-1000"
            style={{ background: '#8b5cf6', transform: `translateX(${mouseX * -25}px)` }}
          />
        </>
      )}

      {/* Hero typography */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-24 text-center">
        <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.5em] text-white/40">
          A Digital Playground
        </p>
        <h1 className="font-display text-[clamp(2.5rem,9vw,8rem)] font-extrabold leading-[0.9] tracking-tight">
          <span className="block text-gradient">WELCOME TO</span>
          <span className="block" style={{ color: activeWorld.accent }}>
            MY CREATIVE
          </span>
          <span className="block text-white/90">SIDE.</span>
        </h1>
        <p className="mt-8 max-w-md font-body text-sm leading-relaxed text-white/50">
          A place where technology, design, fashion, AI, music, video, and creativity collide.
        </p>
      </div>

      {/* Interactive carousel */}
      <div
        className="relative z-10 mt-12 w-full max-w-6xl overflow-hidden px-6"
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        <div
          ref={trackRef}
          className="flex items-center gap-4 transition-transform duration-500 ease-out md:gap-6"
          style={{
            transform: `translateX(calc(50% - ${active * (isMobile ? 280 : 380)}px - ${isMobile ? 140 : 190}px))`,
          }}
        >
          {worlds.map((world, i) => {
            const distance = Math.abs(i - active);
            const isActive = i === active;
            return (
              <button
                key={world.id}
                onClick={() => setActive(i)}
                data-cursor={isActive ? 'default' : 'hover'}
                className="group relative flex-shrink-0 text-left transition-all duration-500"
                style={{
                  width: isMobile ? 260 : 360,
                  transform: `scale(${isActive ? 1 : 0.82 - distance * 0.05})`,
                  opacity: distance > 2 ? 0 : 1 - distance * 0.25,
                  filter: isActive ? 'blur(0px)' : `blur(${distance * 1.5}px)`,
                }}
              >
                <div
                  className="glass relative aspect-[4/5] overflow-hidden rounded-2xl p-6 transition-all duration-500"
                  style={{
                    borderColor: isActive ? world.accent + '40' : undefined,
                    boxShadow: isActive ? `0 20px 60px -20px ${world.accent}40` : undefined,
                  }}
                >
                  {/* Glyph watermark */}
                  <span
                    className="pointer-events-none absolute -right-2 -top-4 font-display text-[8rem] font-extrabold leading-none opacity-10"
                    style={{ color: world.accent }}
                  >
                    {world.glyph}
                  </span>
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.3em]"
                        style={{ color: world.accent }}
                      >
                        World {world.index}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-white">
                        {world.title}
                      </h3>
                      <p className="mt-1 font-body text-xs text-white/50">{world.subtitle}</p>
                    </div>
                    <div>
                      <div
                        className="mb-3 h-px w-full"
                        style={{ background: `linear-gradient(to right, ${world.accent}, transparent)` }}
                      />
                      <p className="font-body text-xs leading-relaxed text-white/60">
                        {world.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Carousel indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {worlds.map((w, i) => (
            <button
              key={w.id}
              onClick={() => setActive(i)}
              className="group relative h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === active ? 32 : 8,
                background: i === active ? w.accent : 'rgba(255,255,255,0.2)',
              }}
              aria-label={`Go to ${w.title}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={() => document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-(-8) left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/70 md:bottom-16"
        data-cursor="hover"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
