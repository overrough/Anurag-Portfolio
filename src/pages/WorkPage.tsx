import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { doors, projects, type Door, type Project } from '../data';
import { workHref } from '../router';

const ease = [0.22, 1, 0.36, 1] as const;

/* Drawn stand-in for a screenshot: an editor window describing the repo */
function CodeWindow({ p, color }: { p: Project; color: string }) {
  const repo = p.githubUrl.split('/').pop();
  return (
    <div className="flex h-full flex-col font-mono text-[11px] leading-relaxed text-white/70 sm:text-[13px]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-md bg-white/5 px-2 py-0.5 text-white/60">{p.file}</span>
        <span className="ml-auto text-white/35">{p.lang}</span>
      </div>
      <div className="relative flex-1 overflow-hidden px-5 py-4">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl"
          style={{ background: color, opacity: 0.35 }}
          aria-hidden
        />
        <p className="text-white/35">// github.com/Anurag20075/{repo}</p>
        <p className="mt-3 text-[18px] font-medium text-white sm:text-[26px]">{p.name}</p>
        <p className="mt-1 text-white/45">{p.short}</p>
        <div className="mt-5 space-y-1.5">
          <p>
            <span className="text-[#c792ea]">const</span> <span className="text-[#82aaff]">stack</span> = [
          </p>
          {p.tags.map((t) => (
            <p key={t} className="pl-5">
              <span className="text-[#c3e88d]">'{t}'</span>,
            </p>
          ))}
          <p>];</p>
        </div>
      </div>
    </div>
  );
}

export default function WorkPage({ door }: { door: Door }) {
  const list = door.projects.map((id) => projects[id]).filter(Boolean);
  const idx = doors.findIndex((d) => d.slug === door.slug);
  const next = doors[(idx + 1) % doors.length];

  return (
    <div className="grain relative min-h-screen bg-bg pb-24 pt-28 sm:pt-32">
      {/* door colour spill */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh]"
        style={{ background: `radial-gradient(60% 70% at 20% 0%, ${door.color}33, transparent 70%)` }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-8">
        <motion.h1
          className="text-[clamp(48px,9vw,128px)] font-semibold leading-[0.95] tracking-[-0.045em]"
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease }}
        >
          {door.title}
        </motion.h1>
        <motion.p
          className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {door.summary}
        </motion.p>
        <motion.ul
          className="mt-6 flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {door.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 text-[12px] text-ink-2">
              {s}
            </li>
          ))}
        </motion.ul>

        {/* Stacking project cards */}
        <div className="mt-16 space-y-8">
          {list.map((p, i) => (
            <article
              key={p.id}
              className="sticky rounded-3xl border border-line bg-card p-6 shadow-[0_-20px_60px_-30px_rgba(0,0,0,.35)] sm:p-10"
              style={{ top: `calc(80px + ${i * 22}px)` }}
            >
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2 lg:col-start-8' : ''}`}>
                  <p className="label text-ink-3">{p.kind}</p>
                  <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{p.name}</h2>
                  <p className="mt-1 text-[13px] text-ink-3">{p.short}</p>
                  <p className="mt-5 text-[15px] leading-relaxed text-ink-2">{p.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full bg-bg px-3 py-1 text-[12px] text-ink-2">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-5 text-[14px] font-medium">
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                      <GithubIcon className="h-4 w-4" /> View source <ArrowUpRight size={15} />
                    </a>
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ink-2 hover:text-ink">
                        Live site <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>

                <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-1 lg:col-start-1' : ''}`}>
                  <div className="monitor">
                    <div className="aspect-[16/10] overflow-hidden rounded-md bg-[#141514]">
                      {p.image ? (
                        <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
                      ) : (
                        <CodeWindow p={p} color={door.color} />
                      )}
                    </div>
                  </div>
                  <div className="monitor-stand" aria-hidden />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Next door */}
        <a
          href={workHref(next.slug)}
          className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-8"
        >
          <span>
            <span className="label text-ink-3">Next door</span>
            <span className="mt-2 block text-3xl font-medium tracking-tight sm:text-5xl">{next.title}</span>
          </span>
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1"
            style={{ background: next.color }}
          >
            <ArrowRight size={20} />
          </span>
        </a>
      </div>

      {/* Back pill */}
      <a
        href="#doors"
        className="fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-line bg-bg/85 px-4 py-2.5 text-[13px] font-medium shadow-lg backdrop-blur-md transition-transform hover:-translate-x-0.5 sm:left-8"
      >
        <ArrowLeft size={15} /> Back to the doors
      </a>
    </div>
  );
}
