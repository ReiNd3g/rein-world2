import { useState } from 'react';
import { worlds, projects, type Project } from '@/data/content';
import WorldSection from '../WorldSection';
import ProjectCard from '../ProjectCard';
import ProjectModal from '../ProjectModal';

export default function WorldFashion() {
  const [selected, setSelected] = useState<Project | null>(null);
  const world = worlds[2];
  const items = projects.filter((p) => p.worldId === 'fashion');

  return (
    <WorldSection world={world} variant="fashion">
      {/* Magazine-style editorial intro */}
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">
            Tweaks / Transforms / Custom Graphics
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.5rem,4vw,3rem)] font-bold italic leading-tight text-white/90">
            Wearable art, one tweak at a time.
          </h3>
        </div>
        <p className="max-w-sm font-body text-xs leading-relaxed text-white/40">
          I take existing outfits and tweak them creatively — adding transformative elements and
          drawing original 2D graphics to apply onto the garments. Concepts and experiments, not
          manufactured garments.
        </p>
      </div>

      {/* Asymmetric editorial grid */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
        {items.map((p, i) => {
          // Asymmetric sizing for editorial feel
          const spans = [
            'col-span-2 row-span-2 md:col-span-5 md:row-span-2',
            'col-span-1 md:col-span-4 md:row-span-1',
            'col-span-1 md:col-span-3 md:row-span-1',
            'col-span-2 md:col-span-7 md:row-span-1',
          ];
          return (
            <div
              key={p.id}
              className={`${spans[i % spans.length]} transition-all duration-500`}
              style={{ animation: `fadeInUp 0.6s ease ${i * 0.1}s both` }}
            >
              <ProjectCard project={p} world={world} variant="fashion" onClick={() => setSelected(p)} />
            </div>
          );
        })}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </WorldSection>
  );
}