import { useRef } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';

/*
  A light-switch pull cord hanging from the top-right edge.
  Pull it (drag down, click, or Enter/Space) to switch the lights.
*/
export default function PullCord({ dark, onToggle }: { dark: boolean; onToggle: () => void }) {
  const y = useMotionValue(0);
  const cordHeight = useTransform(y, (v) => 180 + v);
  const dragged = useRef(false);

  const pull = () => {
    animate(y, [0, 46, 0], { duration: 0.55, times: [0, 0.35, 1], ease: 'easeOut' });
    setTimeout(onToggle, 180);
  };

  return (
    <div className="pointer-events-none fixed right-5 top-0 z-40 hidden sm:block md:right-8" aria-hidden={false}>
      <motion.div style={{ height: cordHeight }} className="mx-auto w-px bg-ink-3/70" />
      <motion.button
        type="button"
        aria-label={dark ? 'Turn the lights on (light mode)' : 'Turn the lights off (dark mode)'}
        title="Pull me"
        className="pointer-events-auto relative -mx-4 -mt-px block cursor-grab px-4 pb-4 touch-none active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        style={{ y }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={(_, info) => {
          if (info.offset.y > 30) onToggle();
          setTimeout(() => (dragged.current = false), 0);
        }}
        onClick={() => {
          if (!dragged.current) pull();
        }}
        whileHover={{ scale: 1.08 }}
      >
        <span className="brass block h-7 w-3 rounded-full" />
      </motion.button>
    </div>
  );
}
