import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Nav from './components/Nav';
import PullCord from './components/PullCord';
import Hero from './components/Hero';
import Doors from './components/Doors';
import Toolbox from './components/Toolbox';
import Story from './components/Story';
import Contact from './components/Contact';
import WorkPage from './pages/WorkPage';
import WalkOverlay from './components/WalkOverlay';
import { go, useRoute, workHref } from './router';
import { doors } from './data';
import { WalkContext, type Walk } from './walk';

function readTheme(): boolean {
  try {
    return localStorage.getItem('theme') === 'dark';
  } catch {
    return false;
  }
}

export default function App() {
  const route = useRoute();
  const [dark, setDark] = useState(readTheme);
  const [walk, setWalk] = useState<{ w: Walk; phase: 'grow' | 'fade' } | null>(null);

  const startWalk = useCallback((w: Walk) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return go(workHref(w.slug));
    setWalk((cur) => cur ?? { w, phase: 'grow' });
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* storage blocked: theme just won't persist */
    }
  }, [dark]);

  // Scroll handling on route change
  useEffect(() => {
    if (route.page === 'work') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    const id = route.section;
    if (!id) return;
    // the home page may still be animating in after leaving a door page
    let tries = 0;
    let t = 0;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: tries > 0 ? 'instant' as ScrollBehavior : 'smooth' });
      else if (tries++ < 40) t = window.setTimeout(seek, 30);
    };
    seek();
    return () => clearTimeout(t);
  }, [route]);

  const door = route.page === 'work' ? doors.find((d) => d.slug === route.slug) : undefined;

  return (
    <WalkContext.Provider value={startWalk}>
      {walk && (
        <WalkOverlay
          walk={walk.w}
          phase={walk.phase}
          onCovered={() => {
            go(workHref(walk.w.slug));
            setWalk({ ...walk, phase: 'fade' });
          }}
          onDone={() => setWalk(null)}
        />
      )}
      <Nav route={route} dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <PullCord dark={dark} onToggle={() => setDark((d) => !d)} />

      <AnimatePresence mode="wait">
        {door ? (
          <motion.main
            key={door.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <WorkPage door={door} />
          </motion.main>
        ) : (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Hero />
            <Doors />
            <Toolbox />
            <Story />
            <Contact />
          </motion.main>
        )}
      </AnimatePresence>
    </WalkContext.Provider>
  );
}
