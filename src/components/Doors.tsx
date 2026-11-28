import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import Door from './Door';
import { doors, type Door as DoorT } from '../data';
import { go, workHref } from '../router';
import { useWalk } from '../walk';

const ease = [0.22, 1, 0.36, 1] as const;

/* The door element for a slug that is actually on screen (each door is rendered in several layouts) */
function visibleDoor(slug: string): HTMLElement | null {
  const all = document.querySelectorAll<HTMLElement>(`[data-door="${slug}"]`);
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.bottom > 0 && r.top < window.innerHeight) return el;
  }
  return null;
}

/* Swing a door open, then walk through it into the light */
function useOpenDoor() {
  const [opening, setOpening] = useState<string | null>(null);
  const walk = useWalk();
  const open = (slug: string) => {
    if (opening) return;
    const door = doors.find((d) => d.slug === slug)!;
    const el = visibleDoor(slug);
    if (!el) return go(workHref(slug));
    setOpening(slug);
    const r = el.getBoundingClientRect();
    walk({
      slug,
      rect: { top: r.top, left: r.left, width: r.width, height: r.height },
      radius: el.dataset.radius ?? '6px',
      color: door.color,
    });
  };
  return { opening, open };
}

function Details({ door, index, onOpen }: { door: DoorT; index: number; onOpen: () => void }) {
  return (
    <div>
      <p className="label text-white/40">
        Door {String(index + 1).padStart(2, '0')} / {String(doors.length).padStart(2, '0')}
      </p>
      <h3 className="mt-3 text-3xl font-medium tracking-tight text-white sm:text-5xl">{door.title}</h3>
      <p className="label mt-3 text-white/55">{door.kicker}</p>
      <ul className="mt-7 space-y-3">
        {door.list.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[15px] text-white/80">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/90 text-[#151515]">
              <Check size={12} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
      <button
        onClick={onOpen}
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#151515] transition-transform active:scale-[.97]"
      >
        Open the door
        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
}

/* Desktop: pinned, one door at a time as you scroll */
function PinnedDoors({ opening, open }: ReturnType<typeof useOpenDoor>) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(doors.length - 1, Math.max(0, Math.floor(p * doors.length))));
  });

  const door = doors[active];
  const flip = active % 2 === 1;

  return (
    <div ref={ref} style={{ height: `${doors.length * 90}vh` }} className="relative hidden lg:block">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-12 items-center gap-10 px-8">
          <AnimatePresence mode="wait">
            <motion.button
              key={door.slug + '-door'}
              onClick={() => open(door.slug)}
              aria-label={`Open the ${door.title} door`}
              className={`group col-span-5 cursor-pointer outline-none ${flip ? 'order-2 col-start-8' : ''}`}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.98 }}
              transition={{ duration: 0.6, ease }}
            >
              <Door door={door} arched open={opening === door.slug} className="mx-auto h-[64vh] w-[min(26vw,340px)]" />
            </motion.button>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={door.slug + '-copy'}
              className={`col-span-6 ${flip ? 'order-1 col-start-1' : 'col-start-7'}`}
              initial={{ opacity: 0, x: flip ? -30 : 30, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease, delay: 0.08 }}
            >
              <Details door={door} index={active} onOpen={() => open(door.slug)} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* progress ticks */}
        <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-2" aria-hidden>
          {doors.map((d, k) => (
            <span
              key={d.slug}
              className="h-1 rounded-full transition-all duration-500"
              style={{ width: k === active ? 28 : 8, background: k === active ? d.color : 'rgba(255,255,255,.2)' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Doors() {
  const ctl = useOpenDoor();
  const { opening, open } = ctl;

  return (
    <section id="doors" className="grain relative overflow-clip bg-wall text-white">
      {/* ceiling light */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[90vw] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgba(255,190,110,.10), transparent)' }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1200px] px-4 pt-28 sm:px-8 lg:pt-36">
        <motion.h2
          className="max-w-3xl text-4xl font-medium tracking-[-0.03em] sm:text-6xl"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.9, ease }}
        >
          Magic happens behind the doors.
        </motion.h2>
        <p className="mt-4 max-w-md text-[15px] text-white/55">
          Four rooms, four kinds of work. Scroll past each one — or open a door to see what's been built inside.
        </p>
      </div>

      <PinnedDoors {...ctl} />

      {/* Mobile / tablet: stacked */}
      <div className="mx-auto max-w-[700px] space-y-20 px-4 py-20 sm:px-8 lg:hidden">
        {doors.map((door, i) => (
          <motion.div
            key={door.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.7, ease }}
          >
            <button onClick={() => open(door.slug)} className="group block" aria-label={`Open the ${door.title} door`}>
              <Door door={door} arched open={opening === door.slug} className="h-[300px] w-[170px]" />
            </button>
            <div className="mt-10">
              <Details door={door} index={i} onOpen={() => open(door.slug)} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Corridor: all doors side by side */}
      <div className="relative mx-auto max-w-[1200px] px-4 pb-28 sm:px-8 lg:pb-36">
        <div className="mb-10 flex items-end justify-between gap-6 border-t border-white/10 pt-10">
          <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">Pick a door.</h3>
          <p className="label text-white/40">Click to walk in</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 lg:grid-cols-4">
          {doors.map((door, i) => (
            <motion.button
              key={door.slug}
              onClick={() => open(door.slug)}
              className="group text-left outline-none"
              aria-label={`Open the ${door.title} door`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
            >
              <Door door={door} open={opening === door.slug} className="aspect-[1/2.05] w-full" />
              <p className="mt-6 text-[15px] font-medium">{door.title}</p>
              <p className="label mt-1 text-white/40 transition-colors group-hover:text-white/80">
                {door.projects.length} project{door.projects.length === 1 ? '' : 's'} inside →
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
