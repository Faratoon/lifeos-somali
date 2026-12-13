'use client';

import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface WaterGlassProps {
  cups: number;
  goal: number;
  /** Aria label (luqadda app-ka) */
  ariaLabel?: string;
}

/** Bottle geometry (viewBox 0 0 120 180) */
const BOTTLE_PATH =
  'M46 12 h28 v16 c0 4 3 7 7 11 c7 6 13 16 13 27 v86 c0 11 -9 18 -20 18 h-28 c-11 0 -20 -7 -20 -18 v-86 c0 -11 6 -21 13 -27 c4 -4 7 -7 7 -11 z';
const WATER_TOP = 66; // halka biyaha ugu sarreeyaan (buuxa)
const WATER_BOTTOM = 170; // gunta gudaha
const WATER_HEIGHT = WATER_BOTTOM - WATER_TOP;

/**
 * WaterGlass — SVG bottle oo biyaha ku buuxsama (Framer Motion).
 * Wave-ka wuu dhaqaaqaa, level-kuna si jilicsan ayuu u koraa.
 */
export function WaterGlass({ cups, goal, ariaLabel }: WaterGlassProps) {
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const clipId = `bottle-clip-${uid}`;
  const fillId = `water-fill-${uid}`;
  const glassId = `bottle-glass-${uid}`;

  const ratio = goal <= 0 ? 0 : Math.min(1, cups / goal);
  const levelY = WATER_BOTTOM - ratio * WATER_HEIGHT;

  return (
    <div className="relative">
      <svg
        viewBox="0 0 120 180"
        className="h-44 w-28 drop-shadow-sm sm:h-52 sm:w-32"
        role="img"
        aria-label={ariaLabel ?? `${cups} / ${goal}`}
      >
        <defs>
          <clipPath id={clipId}>
            <path d={BOTTLE_PATH} />
          </clipPath>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#77D2BE" />
            <stop offset="100%" stopColor="#167C6C" />
          </linearGradient>
          <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EFFAF7" />
          </linearGradient>
        </defs>

        {/* Bottle glass */}
        <path d={BOTTLE_PATH} fill={`url(#${glassId})`} stroke="#D6F3EB" strokeWidth="2" />

        {/* Water */}
        <g clipPath={`url(#${clipId})`}>
          <motion.rect
            x="20"
            width="80"
            initial={false}
            animate={{ y: levelY, height: 180 - levelY }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            fill={`url(#${fillId})`}
            opacity={0.92}
          />

          {!reduceMotion ? (
            <motion.g
              initial={false}
              animate={{ y: levelY }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            >
              <motion.path
                d="M-30 0 q15 -5 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v12 H-30 z"
                fill="#3FB59E"
                opacity={0.6}
                animate={{ x: [0, -30, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              />
            </motion.g>
          ) : null}
        </g>

        {/* Cap + highlight */}
        <rect x="44" y="3" width="32" height="10" rx="3" fill="#146258" />
        <path
          d="M38 74 v70"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          opacity={0.45}
        />
      </svg>
    </div>
  );
}
