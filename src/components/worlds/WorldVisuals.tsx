import { useState, useRef, useEffect } from 'react';
import { worlds, projects, type Project } from '@/data/content';
import WorldSection from '../WorldSection';
import ProjectCard from '../ProjectCard';
import ProjectModal from '../ProjectModal';
import { useReducedMotion } from '@/hooks/useScroll';

export default function WorldVisuals() {
  const [selected, setSelected] = useState<Project | null>(null);
  const world = worlds[3];
  const items = projects.filter((p) => p.worldId === 'visuals');
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = 1 - rect.top / window.innerHeight;
      setParallax(Math.max(-50, Math.min(50, progress * 30)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  return (
    <WorldSection world={world} variant="surreal">
      {/* Floating distorted typography */}
      <div ref={containerRef} className="mb-12 overflow-hidden">
        <h3
          className="font-display text-[clamp(3rem,10vw,8rem)] font-extrabold leading-[1.1] tracking-tight text-white/5 transition-transform duration-300"
          style={{ transform: `translateX(${parallax}px)` }}
        >
          IMAGINATION
        </h3>
        <h3
          className="font-display text-[clamp(3rem,10vw,8rem)] font-extrabold leading-[1.1] tracking-tight text-white/5 transition-transform duration-300"
          style={{ transform: `translateX(${-parallax}px)` }}
        >
          MEETS TOOLS.
        </h3>
      </div>

      {/* Surreal gallery with parallax layers */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p, i) => (
          <div
            key={p.id}
            className="transition-all duration-500"
            style={{
              animation: `fadeInUp 0.6s ease ${i * 0.1}s both`,
              transform: !reduced ? `translateY(${i % 2 === 0 ? '-10px' : '10px'})` : undefined,
            }}
          >
            <ProjectCard project={p} world={world} onClick={() => setSelected(p)} />
          </div>
        ))}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </WorldSection>
  );
}