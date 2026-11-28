import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { story, type Chapter } from '../data';

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, '0');

function Entry({ c, active }: { c: Chapter; active: boolean }) {
  return (
    <div className={`relative pl-8 transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-35'}`}>
      <span
        className={`absolute left-[-5px] top-1.5 h-[11px] w-[11px] rounded-full border-2 transition-colors duration-500 ${
          active ? 'border-ink bg-ink' : 'border-ink-3 bg-bg'
        }`}
      />
      <p className="label text-ink-3">{c.range}</p>
      <h3 className="mt-2 text-2xl font-medium tracking-tight">{c.title}</h3>
      <p className="mt-1 text-[13px] text-ink-2">{c.place}</p>
      <ul className="mt-4 space-y-2">
        {c.points.map((p) => (
          <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-ink-2">
            <span className="mt-2.5 h-px w-3 shrink-0 bg-ink-3" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Heading() {
  return (
    <>
      <p className="flex items-center gap-2 text-[13px] text-ink-2">
        <span className="h-1.5 w-1.5 rounded-full bg-live" /> My story
      </p>
      <h2 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">Let's go back in time.</h2>
    </>
  );
}

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const [offsets, setOffsets] = useState<number[]>([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(story.length - 1, Math.max(0, Math.floor(p * story.length))));
  });

  useLayoutEffect(() => {
    const measure = () => setOffsets(items.current.map((el) => el?.offsetTop ?? 0));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const c = story[active];

  return (
    <section id="story" className="grain relative bg-bg">
      {/* dust & warm light */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60vw 50vh at 15% 55%, var(--glow), transparent 70%), radial-gradient(1px 1px at 20% 30%, var(--ink-3), transparent), radial-gradient(1px 1px at 70% 20%, var(--ink-3), transparent), radial-gradient(1px 1px at 40% 80%, var(--ink-3), transparent), radial-gradient(1px 1px at 85% 65%, var(--ink-3), transparent)',
          opacity: 0.9,
        }}
        aria-hidden
      />

      {/* Desktop: pinned */}
      <div ref={ref} style={{ height: `${story.length * 70}vh` }} className="relative hidden lg:block">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-12 gap-10 px-8">
            <div className="col-span-6 self-center">
              <Heading />
              <div className="relative mt-6 h-[clamp(120px,15vw,220px)] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={c.year}
                    className="absolute inset-0 text-[clamp(110px,14vw,210px)] font-semibold leading-none tracking-[-0.05em]"
                    initial={{ y: '100%', opacity: 0, filter: 'blur(10px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-60%', opacity: 0, filter: 'blur(10px)' }}
                    transition={{ duration: 0.6, ease }}
                  >
                    {c.year}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="label mt-4 text-ink-2">{c.range}</p>
              <div className="mt-6 flex items-center gap-4">
                <span className="label text-ink-2">
                  {pad(active + 1)} / {pad(story.length)}
                </span>
                <span className="relative h-px w-40 bg-line">
                  <motion.span
                    className="absolute inset-y-0 left-0 bg-ink"
                    animate={{ width: `${((active + 1) / story.length) * 100}%` }}
                    transition={{ duration: 0.5, ease }}
                  />
                </span>
              </div>
            </div>

            <div className="relative col-span-5 col-start-8 h-[80vh] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_15%,#000_80%,transparent)]">
              <motion.div
                className="relative border-l border-line pt-[22vh]"
                animate={{ y: -(offsets[active] ?? 0) + (offsets[0] ?? 0) }}
                transition={{ duration: 0.7, ease }}
              >
                <div className="space-y-14 pb-[40vh]">
                  {story.map((ch, i) => (
                    <div key={ch.year + ch.title} ref={(el) => void (items.current[i] = el)}>
                      <Entry c={ch} active={i === active} />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: plain timeline */}
      <div className="relative mx-auto max-w-[700px] px-4 py-24 sm:px-8 lg:hidden">
        <Heading />
        <div className="mt-12 space-y-12 border-l border-line">
          {story.map((ch) => (
            <motion.div
              key={ch.year + ch.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, ease }}
            >
              <p className="mb-3 pl-8 text-5xl font-semibold tracking-[-0.04em]">{ch.year}</p>
              <Entry c={ch} active />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
