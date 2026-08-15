import { useState, useEffect, useRef } from 'react';
import { worlds, projects, type Project } from '@/data/content';
import WorldSection from '../WorldSection';
import ProjectCard from '../ProjectCard';
import ProjectModal from '../ProjectModal';
import { useInView, useReducedMotion } from '@/hooks/useScroll';

export default function WorldWeb() {
  const [selected, setSelected] = useState<Project | null>(null);
  const world = worlds[1];
  const items = projects.filter((p) => p.worldId === 'web');
  const reduced = useReducedMotion();
  const browserRef = useRef<HTMLDivElement>(null);
  const { ref: inViewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  // Floating browser mockup parallax
  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const el = browserRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const offset = (center - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `perspective(1000px) rotateY(${offset * 6}deg) rotateX(${-offset * 3}deg)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  return (
    <WorldSection world={world} variant="tech">
      {/* Floating browser mockup */}
      <div ref={inViewRef} className="mb-16">
        <div
          ref={browserRef}
          className="glass-strong mx-auto max-w-3xl overflow-hidden rounded-xl transition-transform duration-300 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'perspective(1000px) rotateY(0deg)' : 'perspective(1000px) rotateY(15deg)',
          }}
        >
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-accent-rose/60" />
              <div className="h-3 w-3 rounded-full bg-accent-amber/60" />
              <div className="h-3 w-3 rounded-full bg-accent-lime/60" />
            </div>
            <div className="ml-3 flex-1 rounded-md bg-white/5 px-3 py-1">
              <span className="font-mono text-[10px] text-white/30">reinsworld.dev/experiments</span>
            </div>
          </div>
          {/* Fake content */}
          <div className="grid grid-cols-3 gap-3 p-6">
            <div className="col-span-2 space-y-2">
              <div className="h-3 w-3/4 rounded bg-white/10" />
              <div className="h-3 w-1/2 rounded bg-white/5" />
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="h-20 rounded-lg bg-gradient-to-br from-accent-cyan/20 to-transparent" />
                <div className="h-20 rounded-lg bg-gradient-to-br from-accent-blue/20 to-transparent" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 w-full rounded bg-white/10" />
              <div className="h-3 w-2/3 rounded bg-white/5" />
              <div className="h-3 w-3/4 rounded bg-white/5" />
              <div className="mt-3 h-16 rounded-lg bg-gradient-to-b from-accent-violet/20 to-transparent" />
            </div>
          </div>
        </div>
        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
          This website itself is one of those experiments
        </p>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <div
            key={p.id}
            className="transition-all duration-500"
            style={{ animation: `fadeInUp 0.6s ease ${i * 0.08}s both` }}
          >
            <ProjectCard project={p} world={world} onClick={() => setSelected(p)} />
          </div>
        ))}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </WorldSection>
  );
}