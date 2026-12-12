import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlponaWatermark, FestiveButterfly } from './TraditionalMotifs';

interface PetalSpec {
  id: number;
  leftPercent: number;
  size: number;
  durationSec: number;
  delaySec: number;
  driftX: number;
  spinDeg: number;
  shade: string;
  kind: 'petal' | 'marigold' | 'confetti';
}

interface SparkleSpec {
  id: number;
  leftPercent: number;
  topPercent: number;
  size: number;
  durationSec: number;
  delaySec: number;
}

interface EmberSpec {
  id: number;
  leftPercent: number;
  size: number;
  durationSec: number;
  delaySec: number;
  driftX: number;
}

const PETAL_SHADES = ['#F7B2C2', '#F497AE', '#FBD0DA', '#F7C97E', '#F9A825'];

export const FloatingPetals: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const petals = useMemo<PetalSpec[]>(() => {
    const isCoarse =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;
    const count = isCoarse ? 16 : 26;

    return Array.from({ length: count }, (_, idx) => {
      const kind: PetalSpec['kind'] =
        idx % 5 === 0 ? 'marigold' : idx % 4 === 0 ? 'confetti' : 'petal';
      return {
        id: idx,
        leftPercent: ((idx * 17 + 5) % 94) + 3,
        size: kind === 'confetti' ? 9 + (idx % 3) * 2 : 13 + (idx % 4) * 3,
        durationSec: 11 + (idx % 6) * 2.1,
        delaySec: -((idx * 1.6) % 14),
        driftX: (idx % 2 === 0 ? 1 : -1) * (24 + (idx % 4) * 14),
        spinDeg: 210 + (idx % 5) * 55,
        shade: PETAL_SHADES[idx % PETAL_SHADES.length],
        kind,
      };
    });
  }, []);

  const sparkles = useMemo<SparkleSpec[]>(
    () =>
      Array.from({ length: 16 }, (_, idx) => ({
        id: idx,
        leftPercent: ((idx * 23 + 9) % 92) + 4,
        topPercent: ((idx * 19 + 11) % 88) + 5,
        size: 8 + (idx % 3) * 3,
        durationSec: 2.4 + (idx % 4) * 0.65,
        delaySec: (idx % 5) * 0.4,
      })),
    []
  );

  const embers = useMemo<EmberSpec[]>(
    () =>
      Array.from({ length: 10 }, (_, idx) => ({
        id: idx,
        leftPercent: ((idx * 19 + 8) % 88) + 6,
        size: 5 + (idx % 3) * 2.5,
        durationSec: 8 + (idx % 4) * 2.2,
        delaySec: -((idx * 1.4) % 9),
        driftX: (idx % 2 === 0 ? 1 : -1) * (14 + (idx % 3) * 10),
      })),
    []
  );

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <>
      {/* BACKGROUND AMBIENT LAYER (z-[5] — sits behind main card content) */}
      <div
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
        aria-hidden="true"
      >
        {/* Drifting Watercolor Light Orbs */}
        <div
          className="animate-aura absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#f8c6d1]/35 blur-3xl sm:h-[420px] sm:w-[420px]"
          style={{ '--aura-duration': '18s' } as React.CSSProperties}
        />
        <div
          className="animate-aura absolute top-[35%] -right-28 h-80 w-80 rounded-full bg-[#f5d59c]/30 blur-3xl sm:h-[440px] sm:w-[440px]"
          style={{ '--aura-duration': '22s', '--aura-delay': '-5s' } as React.CSSProperties}
        />
        <div
          className="animate-aura absolute -bottom-24 left-[18%] h-72 w-72 rounded-full bg-[#f7bfd0]/32 blur-3xl sm:h-[380px] sm:w-[380px]"
          style={{ '--aura-duration': '20s', '--aura-delay': '-9s' } as React.CSSProperties}
        />

        {/* Slowly Rotating Traditional Alpona Mandalas */}
        <AlponaWatermark
          size={360}
          className="animate-halo-slow absolute -top-28 -left-28 opacity-25 sm:-top-24 sm:-left-24"
        />
        <AlponaWatermark
          size={400}
          className="animate-halo-reverse absolute top-[42%] -right-36 opacity-20 sm:-right-32"
        />
        <AlponaWatermark
          size={340}
          className="animate-halo-slow absolute -bottom-28 -left-24 opacity-20"
        />

        {/* Rising Soft Golden Lantern / Diya Glow Orbs */}
        {embers.map((ember) => (
          <span
            key={`em-${ember.id}`}
            className="animate-ember absolute -bottom-6 rounded-full bg-radial from-[#ffe8a3] via-[#f5ba51] to-transparent blur-[1px]"
            style={
              {
                left: `${ember.leftPercent}%`,
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                '--ember-duration': `${ember.durationSec}s`,
                '--ember-delay': `${ember.delaySec}s`,
                '--ember-drift': `${ember.driftX}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* FOREGROUND AMBIENT PETALS, BUTTERFLIES & SPARKLES (z-[65] — graceful overlay) */}
      <div
        className="pointer-events-none fixed inset-0 z-[65] overflow-hidden"
        aria-hidden="true"
      >
        {/* Twinkling golden video-card sparkles */}
        {sparkles.map((sp) => (
          <span
            key={`sp-${sp.id}`}
            className="animate-twinkle absolute block"
            style={
              {
                left: `${sp.leftPercent}%`,
                top: `${sp.topPercent}%`,
                '--twinkle-duration': `${sp.durationSec}s`,
                '--twinkle-delay': `${sp.delaySec}s`,
              } as React.CSSProperties
            }
          >
            <svg width={sp.size} height={sp.size} viewBox="0 0 16 16" fill="none">
              <path
                d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z"
                fill="#DFB35E"
                fillOpacity="0.68"
              />
            </svg>
          </span>
        ))}

        {/* Gliding Butterflies (visible on mobile edges + desktop) */}
        <motion.div
          animate={{ x: [0, 14, -8, 0], y: [0, -18, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] left-2 opacity-80 sm:left-[7%]"
        >
          <FestiveButterfly size={28} className="sm:h-8 sm:w-8" />
        </motion.div>

        <motion.div
          animate={{ x: [0, -16, 10, 0], y: [0, -14, 10, 0] }}
          transition={{ duration: 11, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[56%] right-2 opacity-80 sm:right-[7%]"
        >
          <FestiveButterfly size={26} className="sm:h-8 sm:w-8" />
        </motion.div>

        <motion.div
          animate={{ x: [0, 12, -10, 0], y: [0, 14, -12, 0] }}
          transition={{ duration: 10, delay: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden opacity-75 md:absolute md:top-[34%] md:right-[11%] md:block"
        >
          <FestiveButterfly size={26} />
        </motion.div>

        {/* Falling Pink Petals, Marigold Florets & Gold Confetti */}
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="animate-petal absolute -top-10 block"
            style={
              {
                left: `${petal.leftPercent}%`,
                '--fall-duration': `${petal.durationSec}s`,
                '--fall-delay': `${petal.delaySec}s`,
                '--drift-x': `${petal.driftX}px`,
                '--spin-deg': `${petal.spinDeg}deg`,
              } as React.CSSProperties
            }
          >
            {petal.kind === 'marigold' ? (
              <svg width={petal.size} height={petal.size} viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="7" fill="#F9A825" fillOpacity="0.65" />
                <circle cx="12" cy="6" r="4" fill="#E87A1E" fillOpacity="0.65" />
                <circle cx="17" cy="12" r="4" fill="#E87A1E" fillOpacity="0.65" />
                <circle cx="12" cy="17" r="4" fill="#E87A1E" fillOpacity="0.65" />
                <circle cx="7" cy="12" r="4" fill="#E87A1E" fillOpacity="0.65" />
                <circle cx="12" cy="12" r="3.2" fill="#FFE066" fillOpacity="0.85" />
              </svg>
            ) : petal.kind === 'confetti' ? (
              <svg width={petal.size} height={petal.size} viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 0L8.8 5.2L14 7L8.8 8.8L7 14L5.2 8.8L0 7L5.2 5.2L7 0Z"
                  fill="#E6B44C"
                  fillOpacity="0.72"
                />
              </svg>
            ) : (
              <svg
                width={petal.size}
                height={petal.size * 1.25}
                viewBox="0 0 20 26"
                fill="none"
              >
                <path
                  d="M10 1C16 6 19 14 14 21C11.5 24.5 8.5 24.5 6 21C1 14 4 6 10 1Z"
                  fill={petal.shade}
                  fillOpacity="0.74"
                />
              </svg>
            )}
          </span>
        ))}
      </div>
    </>
  );
};
