import { motion } from 'framer-motion';
import type { Door as DoorT } from '../data';

type Props = {
  door: DoorT;
  arched?: boolean;
  open?: boolean; // fully swung open (navigating)
  className?: string;
};

/*
  A painted wooden door with a brass nameplate and handle.
  Hover (via a parent `group`) cracks it open to show warm light behind.
*/
export default function Door({ door, arched = false, open = false, className = '' }: Props) {
  const radius = arched ? '999px 999px 6px 6px' : '6px';
  return (
    <div data-door={door.slug} data-radius={radius} className={`relative ${className}`} style={{ perspective: 1400 }}>
      {/* frame */}
      <div
        className="absolute -inset-[10px] bg-[#0f100f]"
        style={{
          borderRadius: arched ? '999px 999px 8px 8px' : '8px',
          boxShadow: '0 40px 80px -30px rgba(0,0,0,.9), inset 0 0 0 1px rgba(255,255,255,.05)',
        }}
        aria-hidden
      />
      {/* light behind the door */}
      <div className="door-light absolute inset-0" style={{ borderRadius: radius }} aria-hidden />

      {/* the door leaf */}
      <motion.div
        className="absolute inset-0 origin-left [transform-style:preserve-3d]"
        animate={open ? { rotateY: -82 } : { rotateY: 0 }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      >
      <div
        className={`door-panel ${arched ? '' : 'flat'} absolute inset-0 origin-left transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:[transform:rotateY(-18deg)] group-focus-visible:[transform:rotateY(-18deg)]`}
        style={{ ['--door' as string]: door.color, borderRadius: radius }}
      >
        {/* raised panels on flat doors */}
        {!arched && (
          <div className="absolute inset-[9%] grid grid-rows-[1fr_1.6fr] gap-[6%]" aria-hidden>
            <div className="door-inset" />
            <div className="door-inset" />
          </div>
        )}

        {/* nameplate */}
        <div
          className="brass absolute left-1/2 top-[24%] -translate-x-1/2 whitespace-nowrap rounded-[3px] px-3 py-1.5 text-center font-mono text-[10px] font-medium uppercase leading-tight tracking-[.14em] sm:text-[11px]"
        >
          {door.plate}
        </div>

        {/* handle */}
        <div className="absolute right-[9%] top-[56%] flex items-center" aria-hidden>
          <span className="brass block h-4 w-4 rounded-full" />
          <span className="brass -ml-1 block h-2.5 w-8 rounded-full" />
        </div>
      </div>
      </motion.div>
    </div>
  );
}
