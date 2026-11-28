import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, FileText, Mail } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';
import { links, profile } from '../data';

const ease = [0.22, 1, 0.36, 1] as const;

const Line = ({ children, delay = 0, dim = false }: { children: string; delay?: number; dim?: boolean }) => (
  <motion.span
    className={`block ${dim ? 'text-ink-3' : ''}`}
    initial={{ opacity: 0, y: 50, skewY: 4, filter: 'blur(12px)' }}
    whileInView={{ opacity: 1, y: 0, skewY: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: '-15%' }}
    transition={{ duration: 1, ease, delay }}
  >
    {children}
  </motion.span>
);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  // No backend: compose the message in the visitor's own mail app.
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
  };

  const socials = [
    { label: 'Email', value: links.email, href: `mailto:${links.email}`, icon: <Mail size={16} /> },
    { label: 'LinkedIn', value: 'LinkedIn', href: links.linkedin, icon: <LinkedinIcon className="h-4 w-4" /> },
    { label: 'GitHub', value: 'GitHub', href: links.github, icon: <GithubIcon className="h-4 w-4" /> },
    { label: 'Instagram', value: 'Instagram', href: links.instagram, icon: <InstagramIcon className="h-4 w-4" /> },
    { label: 'Resume', value: 'Resume (PDF)', href: profile.resumeUrl, icon: <FileText size={16} /> },
  ];

  const field =
    'w-full border-b border-line bg-transparent py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-ink';

  return (
    <section id="contact" className="grain relative overflow-hidden bg-bg-2">
      <div className="mx-auto max-w-[1200px] px-4 pb-10 pt-28 sm:px-8 lg:pt-40">
        <p className="label flex items-center gap-2 text-ink-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-live" /> Available for new work
        </p>
        <h2 className="mt-6 text-[clamp(44px,8vw,120px)] font-semibold leading-[0.95] tracking-[-0.04em]">
          <Line>Got a project?</Line>
          <Line delay={0.12} dim>
            Let's build it together.
          </Line>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-sm text-[15px] leading-relaxed text-ink-2">
              I'm open to full-stack roles, internships, freelance projects and collaborations on new ideas.
              Tell me what you're building. I'm based in {profile.location}.
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-[15px]"
                  >
                    <span className="flex items-center gap-3 text-ink-2 transition-colors group-hover:text-ink">
                      {s.icon} {s.value}
                    </span>
                    <ArrowRight size={16} className="-rotate-45 text-ink-3 transition-all group-hover:rotate-0 group-hover:text-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={send} className="space-y-6 lg:col-span-6 lg:col-start-7">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="label text-ink-3">Your name</span>
                <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="block">
                <span className="label text-ink-3">Your email</span>
                <input
                  required
                  type="email"
                  className={field}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
            </div>
            <label className="block">
              <span className="label text-ink-3">What are we building?</span>
              <textarea
                required
                rows={4}
                className={`${field} resize-none`}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-[14px] font-medium text-bg transition-transform active:scale-[.97]"
            >
              Send message
              <span className="grid h-8 w-8 place-items-center rounded-full bg-bg text-ink transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={15} />
              </span>
            </button>
          </form>
        </div>

        <footer className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-ink-3">
          <span>
            © {new Date().getFullYear()} {profile.fullName}
          </span>
          <a href="#top" className="inline-flex items-center gap-2 hover:text-ink">
            Back to top <ArrowUp size={14} />
          </a>
        </footer>
      </div>
    </section>
  );
}
