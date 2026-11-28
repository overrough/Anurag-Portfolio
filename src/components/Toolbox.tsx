import { toolbox } from '../data';

export default function Toolbox() {
  const row = [...toolbox, ...toolbox];
  return (
    <section aria-label="Toolbox" className="overflow-hidden border-y border-line bg-bg py-6">
      <div className="marquee flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-2xl font-medium tracking-tight text-ink-3 sm:text-3xl">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-ink-3/60" aria-hidden />
          </span>
        ))}
      </div>
    </section>
  );
}
