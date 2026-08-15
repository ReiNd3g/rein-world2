import { useState, useEffect, useRef } from 'react';
import { worlds, projects, type Project } from '@/data/content';
import WorldSection from '../WorldSection';
import ProjectCard from '../ProjectCard';
import ProjectModal from '../ProjectModal';
import { useInView, useReducedMotion } from '@/hooks/useScroll';

const subtitleLines = [
  '00:01:24 — I never thought about it that way.',
  '00:02:10 — Everything changed after that night.',
  '00:03:05 — Some things you can\'t unsee.',
];

export default function WorldVideo() {
  const [selected, setSelected] = useState<Project | null>(null);
  const world = worlds[5];
  const items = projects.filter((p) => p.worldId === 'video');
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [activeLine, setActiveLine] = useState(0);
  const [timecode, setTimecode] = useState(0);

  // Simulated subtitle cycling
  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => {
      setActiveLine((p) => (p + 1) % subtitleLines.length);
    }, 2400);
    return () => clearInterval(id);
  }, [inView, reduced]);

  // Simulated timecode
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = ((now - start) / 1000) % 60;
      setTimecode(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  const formatTC = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    const ms = Math.floor((s % 1) * 24);
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}:${String(ms).padStart(2, '0')}`;
  };

  return (
    <WorldSection world={world} variant="cinema">
      {/* Cinematic subtitle preview */}
      <div ref={ref} className="mb-12">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl">
          <img
            src={items[0]?.image}
            alt="Cinematic frame"
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ filter: 'brightness(0.6) contrast(1.1)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />

          {/* Subtitle overlay */}
          <div className="absolute bottom-12 left-0 right-0 text-center">
            <p
              key={activeLine}
              className="inline-block px-4 font-body text-sm text-white md:text-base"
              style={{ animation: 'fadeInUp 0.5s ease', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}
            >
              {subtitleLines[activeLine]}
            </p>
          </div>

          {/* Timecode */}
          <div className="absolute right-3 top-3 rounded bg-ink-950/60 px-2 py-1 font-mono text-[10px] text-accent-lime backdrop-blur-sm">
            TC {formatTC(timecode)}
          </div>

          {/* Timeline */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
            <div
              className="h-full transition-all duration-100"
              style={{ width: `${(timecode / 60) * 100}%`, background: world.accent }}
            />
          </div>
        </div>

        {/* Technical metadata */}
        <div className="mt-3 flex flex-wrap gap-2">
          {['Subtitle', 'Timing', 'Encoding', 'Format', 'Resolution'].map((t) => (
            <span
              key={t}
              className="rounded border border-white/10 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-white/40"
            >
              {t}
            </span>
          ))}
        </div>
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