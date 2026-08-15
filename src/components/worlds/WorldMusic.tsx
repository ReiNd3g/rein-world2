import { useState, useEffect, useRef } from 'react';
import { Play, Pause } from 'lucide-react';
import { worlds, projects, type Project } from '@/data/content';
import WorldSection from '../WorldSection';
import ProjectModal from '../ProjectModal';
import { useReducedMotion } from '@/hooks/useScroll';

export default function WorldMusic() {
  const [selected, setSelected] = useState<Project | null>(null);
  const world = worlds[4];
  const items = projects.filter((p) => p.worldId === 'music');
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(0);

  // Simulated waveform progress
  useEffect(() => {
    if (!playing) {
      setProgress(0);
      return;
    }
    let start = performance.now();
    const tick = (now: number) => {
      const t = ((now - start) / 1000) % 30;
      setProgress(t / 30);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [playing]);

  return (
    <WorldSection world={world} variant="music">
      {/* Record label intro */}
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">
            An Experimental Record Label
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-tight text-white/90">
            AI is the instrument.<br />
            <span style={{ color: world.accent }}>Creativity is the direction.</span>
          </h3>
        </div>
        {/* Spinning vinyl */}
        <div className="relative h-32 w-32 flex-shrink-0">
          <div
            className={`h-full w-full rounded-full border-2 border-white/10 ${!reduced && playing ? 'animate-spin-slow' : ''}`}
            style={{
              background: 'radial-gradient(circle at center, #1a1a24 30%, #050507 30%, #1a1a24 32%, #050507 34%, #1a1a24 36%)',
            }}
          />
          <div
            className="absolute inset-0 m-auto h-10 w-10 rounded-full"
            style={{ background: world.accent }}
          />
        </div>
      </div>

      {/* Music player cards */}
      <div className="space-y-4">
        {items.map((p, i) => (
          <div
            key={p.id}
            data-cursor="play"
            data-cursor-label="Play"
            onClick={() => setSelected(p)}
            className="group glass relative flex items-center gap-4 overflow-hidden rounded-xl p-3 transition-all duration-500 hover:bg-white/[0.06] md:p-4"
            style={{ animation: `fadeInUp 0.6s ease ${i * 0.1}s both` }}
          >
            {/* Cover */}
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg md:h-24 md:w-24">
              <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-ink-950/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPlaying(playing === p.id ? null : p.id);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-ink-950"
                  style={{ background: world.accent }}
                  aria-label={playing === p.id ? 'Pause' : 'Play'}
                >
                  {playing === p.id ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col">
              <span className="font-mono text-[9px] uppercase tracking-wider" style={{ color: world.accent }}>
                {p.meta?.find((m) => m.label === 'Genre')?.value || p.category}
              </span>
              <h4 className="font-display text-base font-bold text-white md:text-lg">{p.title}</h4>
              <p className="mt-0.5 font-body text-xs text-white/40">{p.description}</p>

              {/* Waveform */}
              <div className="mt-2 flex h-6 items-center gap-0.5">
                {Array.from({ length: 40 }).map((_, j) => {
                  const h = 20 + Math.sin(j * 0.5 + i) * 40 + Math.cos(j * 0.3) * 20;
                  const active = playing === p.id && j / 40 < progress;
                  return (
                    <div
                      key={j}
                      className="flex-1 rounded-full transition-colors duration-200"
                      style={{
                        height: `${Math.max(10, Math.min(100, h))}%`,
                        background: active ? world.accent : 'rgba(255,255,255,0.1)',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Meta */}
            <div className="hidden flex-col items-end gap-1 md:flex">
              {p.meta?.map((m) => (
                <span key={m.label} className="font-mono text-[9px] uppercase tracking-wider text-white/30">
                  {m.label}: <span className="text-white/50">{m.value}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </WorldSection>
  );
}