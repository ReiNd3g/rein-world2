import { worlds } from '@/data/content';
import { useInView } from '@/hooks/useScroll';

export default function WorldsIntro() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="worlds-intro" className="relative min-h-screen overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-900" />

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p
            className="mb-4 font-mono text-[10px] uppercase tracking-[0.5em] text-white/30 transition-all duration-700"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(20px)' }}
          >
            Six Creative Worlds
          </p>
          <h2
            className="font-display text-[clamp(2rem,7vw,6rem)] font-extrabold leading-[0.9] transition-all duration-700 delay-150"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(40px)' }}
          >
            <span className="block text-white/90">ENTER THE</span>
            <span className="block bg-gradient-to-r from-accent-blue via-accent-violet to-accent-magenta bg-clip-text text-transparent">
              CREATIVE UNIVERSE
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {worlds.map((world, i) => (
            <a
              key={world.id}
              href={`#world-${world.id}`}
              data-cursor="view"
              data-cursor-label="Enter"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(`world-${world.id}`)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group glass relative overflow-hidden rounded-xl p-5 transition-all duration-500 hover:scale-[1.02]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: `${300 + i * 80}ms`,
              }}
            >
              <div
                className="absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: world.accent }}
              />
              <span
                className="font-mono text-[10px] uppercase tracking-[0.3em]"
                style={{ color: world.accent }}
              >
                {world.index}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-white md:text-lg">
                {world.title}
              </h3>
              <p className="mt-1 font-body text-xs text-white/40">{world.subtitle}</p>
              <div
                className="mt-4 h-px w-0 transition-all duration-500 group-hover:w-full"
                style={{ background: world.accent }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}