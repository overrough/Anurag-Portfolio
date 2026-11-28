import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { doors, profile } from '../data';
import { workHref, type Route } from '../router';

function useClock(timeZone: string) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' })
    .format(now)
    .replace(' ', '')
    .toLowerCase();
  const date = new Intl.DateTimeFormat('en-GB', { timeZone, day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  return { time, date };
}

type Props = { route: Route; dark: boolean; onToggleTheme: () => void };

export default function Nav({ route, dark, onToggleTheme }: Props) {
  const { time, date } = useClock(profile.timeZone);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Over the always-dark door wall, the bar borrows the dark palette
  const [onWall, setOnWall] = useState(false);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8);
      const wall = document.getElementById('doors');
      if (!wall) return setOnWall(false);
      const r = wall.getBoundingClientRect();
      setOnWall(r.top <= 28 && r.bottom >= 28);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const items = [
    { label: 'Home', href: '#top', active: route.page === 'home' && !route.section },
    ...doors.map((d) => ({
      label: d.nav,
      href: workHref(d.slug),
      active: route.page === 'work' && route.slug === d.slug,
    })),
    { label: 'My story', href: '#story', active: route.page === 'home' && route.section === 'story' },
    { label: 'Contact', href: '#contact', active: route.page === 'home' && route.section === 'contact' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-ink transition-colors duration-500 ${onWall ? 'dark' : ''} ${
        scrolled ? 'bg-bg/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-8">
        <a href="#top" className="text-[15px] font-semibold tracking-tight md:hidden">
          {profile.fullName}
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {items.map((it) => (
            <li key={it.label}>
              <a
                href={it.href}
                className={`relative text-[13px] transition-colors hover:text-ink ${
                  it.active ? 'text-ink' : 'text-ink-2'
                }`}
              >
                {it.label}
                {it.active && (
                  <motion.span layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-px bg-ink" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 rounded-full border border-line px-3 py-1.5 text-[12px] text-ink-2 md:flex">
          <span>
            Local time <b className="font-semibold text-ink">{time}</b>
          </span>
          <span className="h-3 w-px bg-line" />
          <span>{date}</span>
        </div>

        <button
          className="-mr-2 grid h-10 w-10 place-items-center md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-line bg-bg px-4 pb-6 pt-2 md:hidden"
          >
            <ul>
              {items.map((it) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-2xl font-medium tracking-tight ${it.active ? 'text-ink' : 'text-ink-2'}`}
                  >
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-[12px] text-ink-3">
                Local time {time} · {date}
              </p>
              <button
                onClick={onToggleTheme}
                className="rounded-full border border-line px-3 py-1.5 text-[12px] text-ink-2"
              >
                Lights {dark ? 'on' : 'off'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
