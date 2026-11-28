import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { profile } from '../data';

const ease = [0.22, 1, 0.36, 1] as const;

/* Spiral-bound flip card that cycles through roles */
function FlipCard({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <div className="relative mt-3 inline-block" style={{ perspective: 900 }}>
      {/* spiral rings */}
      <div className="absolute -top-3 left-4 right-4 z-10 flex justify-between" aria-hidden>
        {Array.from({ length: 12 }).map((_, k) => (
          <span key={k} className="h-5 w-[6px] rounded-full border-2 border-[#3b3b3b] bg-transparent" />
        ))}
      </div>
      {/* back page for depth */}
      <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl bg-[#d8d4cc] dark:bg-[#2a2a29]" aria-hidden />
      <div className="relative min-w-[17ch] overflow-hidden rounded-xl bg-white px-6 pb-4 pt-6 text-[#151515] shadow-[0_18px_40px_-18px_rgba(0,0,0,.45)] sm:px-8">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={words[i]}
            className="block whitespace-nowrap text-3xl font-semibold tracking-tight sm:text-5xl"
            style={{ transformOrigin: '50% 0%' }}
            initial={reduce ? { opacity: 0 } : { rotateX: -90, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { rotateX: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { rotateX: 90, opacity: 0, transformOrigin: '50% 0%' }}
            transition={{ duration: 0.55, ease }}
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="sr-only">{words.join(', ')}</span>
    </div>
  );
}

export default function Hero() {
  const [src, setSrc] = useState(profile.portrait);

  return (
    <section id="top" className="grain relative flex min-h-[100svh] flex-col overflow-hidden pt-14">
      {/* warm spill of light */}
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[70vh] w-[70vh] rounded-full blur-3xl"
        style={{ background: 'var(--glow)' }}
        aria-hidden
      />

      <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
        {/* Copy */}
        <div className="relative z-10 pt-10 lg:col-span-7 lg:pt-0">
          <motion.p
            className="flex items-center gap-2 text-[13px] text-ink-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-live" /> {profile.tag}
          </motion.p>

          <motion.h1
            className="mt-5 text-5xl font-medium leading-[1.02] tracking-[-0.03em] sm:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.05 }}
          >
            Hi, I'm {profile.firstName}.
            <span className="block text-ink-3">I am a</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
          >
            <FlipCard words={profile.roles} />
          </motion.div>

          <motion.p
            className="mt-8 max-w-md text-[15px] leading-relaxed text-ink-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.45 }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-bg transition-transform active:scale-[.97]"
            >
              Start a project
              <span className="grid h-8 w-8 place-items-center rounded-full bg-bg text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-rotate-45">
                <ArrowRight size={15} />
              </span>
            </a>
            <a href="#doors" className="text-[14px] font-medium underline-offset-4 hover:underline">
              See my work
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-ink-2 underline-offset-4 hover:text-ink hover:underline"
            >
              Resume ↗
            </a>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          className="relative mx-auto h-[52vh] w-full max-w-[460px] self-end lg:col-span-5 lg:h-[78vh] lg:max-w-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.15 }}
        >
          <img
            src={src}
            onError={() => setSrc(profile.portraitFallback)}
            alt={profile.fullName}
            className="absolute inset-0 h-full w-full object-contain object-bottom transition-[filter] duration-700 dark:grayscale"
            style={{
              maskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent)',
            }}
          />
          <div className="absolute bottom-[18%] right-0 rounded-xl bg-[#151515] px-3.5 py-2.5 text-white shadow-xl sm:right-4">
            <p className="label text-[9px] text-white/50">Ability card</p>
            <div className="mt-1 flex gap-4">
              {profile.stats.map((s) => (
                <p key={s.label} className="text-[13px] leading-tight">
                  <b className="block text-lg font-semibold">{s.value}</b>
                  <span className="text-white/60">{s.label}</span>
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* bottom strip */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-2 items-center gap-4 border-t border-line px-4 py-4 sm:grid-cols-3 sm:px-8">
        <p className="label flex items-center gap-2 text-ink-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-live" /> Available for work
        </p>
        <p className="label hidden text-center text-ink-2 sm:block">{profile.location} · open to remote</p>
        <a href="#doors" className="label flex items-center justify-end gap-2 text-ink-2 hover:text-ink">
          Scroll to explore <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}
