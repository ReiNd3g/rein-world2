import { useEffect } from 'react';
import { X, ExternalLink, Calendar, Wrench } from 'lucide-react';
import type { Project } from '@/data/content';

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" />
      <div
        className="glass-strong relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl md:flex-row"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'modalIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-2 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="relative h-48 flex-shrink-0 overflow-hidden md:h-auto md:w-1/2">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent md:bg-gradient-to-r" />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col overflow-y-auto p-6 md:p-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent-violet">
            {project.category}
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">{project.title}</h3>
          <p className="mt-3 font-body text-sm leading-relaxed text-white/60">
            {project.longDescription || project.description}
          </p>

          {project.notes && (
            <p className="mt-3 border-l-2 border-white/10 pl-3 font-body text-xs italic leading-relaxed text-white/40">
              {project.notes}
            </p>
          )}

          {/* Meta */}
          {project.meta && project.meta.length > 0 && (
            <div className="mt-5 grid grid-cols-2 gap-2">
              {project.meta.map((m) => (
                <div key={m.label} className="glass rounded-lg px-3 py-2">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                    {m.label}
                  </p>
                  <p className="mt-0.5 font-body text-xs text-white/80">{m.value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Tools */}
          <div className="mt-5">
            <p className="mb-2 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-white/40">
              <Wrench size={11} /> Tools
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 px-2.5 py-1 font-body text-[11px] text-white/60"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 font-mono text-[9px] uppercase tracking-wider text-white/40">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="font-mono text-[10px] text-white/30">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between pt-6">
            <p className="flex items-center gap-1.5 font-mono text-[10px] text-white/40">
              <Calendar size={11} /> {project.date}
            </p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 font-body text-xs text-white transition-colors hover:bg-white/20"
                data-cursor="open"
              >
                View <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}