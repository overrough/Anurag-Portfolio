import { motion } from 'framer-motion';
import type { Walk } from '../walk';

/*
  1. grow:  the light behind the open door expands from the doorway to the full screen
  2. fade:  once covered, the new page is mounted underneath and the light fades away
*/
export default function WalkOverlay({
  walk,
  phase,
  onCovered,
  onDone,
}: {
  walk: Walk;
  phase: 'grow' | 'fade';
  onCovered: () => void;
  onDone: () => void;
}) {
  const r = walk.rect;
  const grow = { duration: 0.85, ease: [0.7, 0, 0.25, 1] as const, delay: 0.55 };

  return (
    <motion.div
      className="pointer-events-auto fixed z-[70] overflow-hidden"
      style={{ background: walk.color }}
      initial={{ top: r.top, left: r.left, width: r.width, height: r.height, borderRadius: walk.radius, opacity: 0 }}
      animate={
        phase === 'grow'
          ? { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, borderRadius: '0px', opacity: 1 }
          : { opacity: 0 }
      }
      transition={
        phase === 'grow'
          ? { default: grow, opacity: { duration: 0.2, delay: 0.5 } }
          : { duration: 0.8, ease: 'easeOut', delay: 0.35 }
      }
      onAnimationComplete={() => (phase === 'grow' ? onCovered() : onDone())}
      aria-hidden
    >
      {/* warm light pouring through the doorway */}
      <motion.div
        className="door-light absolute inset-0"
        initial={{ opacity: 0.6, scale: 1 }}
        animate={{ opacity: 1, scale: phase === 'grow' ? 1.15 : 1.4 }}
        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.5 }}
      />
      <motion.div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(circle at 35% 50%, rgba(255,244,220,.95), transparent 55%)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'grow' ? 0.9 : 0 }}
        transition={{ duration: 0.9, delay: 0.8 }}
      />
    </motion.div>
  );
}
