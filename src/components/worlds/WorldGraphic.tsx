import { useState } from 'react';
import { worlds, projects, type Project } from '@/data/content';
import WorldSection from '../WorldSection';
import ProjectCard from '../ProjectCard';
import ProjectModal from '../ProjectModal';

export default function WorldGraphic() {
  const [selected, setSelected] = useState<Project | null>(null);
  const world = worlds[0];
  const items = projects.filter((p) => p.worldId === 'graphic');

  return (
    <WorldSection world={world} variant="default">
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