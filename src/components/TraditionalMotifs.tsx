import React from 'react';
import { motion } from 'motion/react';
import type { FamilyMember, FoodCategory } from '../data/invitationData';

/**
 * Blooming pink lotus flower (পদ্ম ফুল)
 */
export const LotusFlower: React.FC<{
  className?: string;
  size?: number;
  animateBloom?: boolean;
}> = ({ className = '', size = 64, animateBloom = false }) => {
  const Wrapper = animateBloom ? motion.svg : 'svg';
  const motionProps = animateBloom
    ? {
        initial: { scale: 0.55, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {};

  return (
    <Wrapper
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
      {...motionProps}
    >
      <defs>
        <linearGradient id="lotusOuter" x1="50" y1="15" x2="50" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9B8C6" />
          <stop offset="100%" stopColor="#DE5D7B" />
        </linearGradient>
        <linearGradient id="lotusInner" x1="50" y1="12" x2="50" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFDCE4" />
          <stop offset="100%" stopColor="#EA738D" />
        </linearGradient>
      </defs>
      <path d="M24 76C34 73 42 78 50 84C37 86 27 83 24 76Z" fill="#5D8C53" />
      <path d="M76 76C66 73 58 78 50 84C63 86 73 83 76 76Z" fill="#5D8C53" />
      <path d="M50 78C30 78 12 66 10 47C22 47 36 56 45 73Z" fill="url(#lotusOuter)" />
      <path d="M50 78C70 78 88 66 90 47C78 47 64 56 55 73Z" fill="url(#lotusOuter)" />
      <path d="M50 78C34 73 22 55 24 32C35 37 44 52 48 74Z" fill="#F28AA1" />
      <path d="M50 78C66 73 78 55 76 32C65 37 56 52 52 74Z" fill="#F28AA1" />
      <path d="M50 14C40 31 38 52 43 74C45 77 48 79 50 79C52 79 55 77 57 74C62 52 60 31 50 14Z" fill="url(#lotusInner)" />
      <circle cx="50" cy="70" r="3" fill="#E6B44C" />
      <circle cx="44" cy="67" r="1.8" fill="#E6B44C" />
      <circle cx="56" cy="67" r="1.8" fill="#E6B44C" />
    </Wrapper>
  );
};

/**
 * Festive saffron marigold blossom (গাঁদা ফুল)
 */
export const MarigoldFlower: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 48,
}) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <circle cx="40" cy="40" r="31" fill="#E87A1E" />
    <circle cx="40" cy="14" r="10" fill="#F49D2A" />
    <circle cx="62" cy="24" r="10" fill="#F49D2A" />
    <circle cx="66" cy="48" r="10" fill="#F49D2A" />
    <circle cx="52" cy="65" r="10" fill="#F49D2A" />
    <circle cx="28" cy="65" r="10" fill="#F49D2A" />
    <circle cx="14" cy="48" r="10" fill="#F49D2A" />
    <circle cx="18" cy="24" r="10" fill="#F49D2A" />
    <circle cx="40" cy="40" r="18" fill="#FBB23A" />
    <circle cx="40" cy="40" r="10" fill="#FFD166" />
    <circle cx="40" cy="40" r="4" fill="#D96B16" />
  </svg>
);

/**
 * Traditional Bengali Mango-Leaf & Marigold Toran Garland (আমপাতা ও গাঁদার তোরণ)
 */
export const ToranGarland: React.FC<{ className?: string }> = ({ className = '' }) => {
  const swags = [0, 240, 480, 720, 960];

  return (
    <div className={`pointer-events-none w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 104"
        preserveAspectRatio="none"
        className="animate-garland h-16 w-full drop-shadow-[0_4px_8px_rgba(140,65,30,0.16)] sm:h-24"
        fill="none"
      >
        {/* Top Crimson & Gold Valance Trim */}
        <rect x="0" y="0" width="1200" height="8" fill="#9E1F2D" />
        <rect x="0" y="8" width="1200" height="3" fill="#E6B85C" />

        {swags.map((startX, sIdx) => {
          const midX = startX + 120;
          const endX = startX + 240;
          const leafPoints = [0.16, 0.32, 0.5, 0.68, 0.84];

          return (
            <g key={sIdx}>
              {/* Golden braided cord */}
              <path
                d={`M${startX} 11 Q${midX} 68 ${endX} 11`}
                stroke="#C7933B"
                strokeWidth="3.5"
                fill="none"
              />

              {/* Layered mango leaves & marigold rosettes along each swag */}
              {leafPoints.map((t, lIdx) => {
                const x = startX + 240 * t;
                const y = 11 + 4 * t * (1 - t) * 28.5;
                const angle = (t - 0.5) * 22;
                return (
                  <g key={lIdx} transform={`translate(${x}, ${y}) rotate(${angle})`}>
                    {/* Mango leaf pair */}
                    <path d="M-7 2C-10 18 -3 32 0 38C3 32 10 18 7 2Z" fill="#467340" />
                    <path d="M0 4V34" stroke="#85B378" strokeWidth="1.1" />
                    {/* Marigold bloom */}
                    <circle cx="0" cy="2" r="11" fill="#E87A1E" />
                    <circle cx="0" cy="2" r="8" fill="#F9A825" />
                    <circle cx="0" cy="2" r="4" fill="#FFE066" />
                  </g>
                );
              })}

              {/* Hanging Pink Lotus & Gold Tassel at every swag junction */}
              <g transform={`translate(${endX}, 11)`}>
                <line x1="0" y1="0" x2="0" y2="42" stroke="#C7933B" strokeWidth="2.5" />
                <circle cx="0" cy="22" r="5" fill="#F9A825" />
                <path d="M0 34C-8 42 -9 52 0 56C9 52 8 42 0 34Z" fill="#E87A90" />
                <path d="M0 32C-4 40 -4 48 0 54C4 48 4 40 0 32Z" fill="#FFD2DD" />
                <circle cx="0" cy="60" r="3.5" fill="#C7933B" />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Traditional Bengali Alpona Lotus Mandala (used on the Royal Entrance Gate doors)
 */
export const AlponaMandala: React.FC<{
  side: 'left' | 'right';
  className?: string;
}> = ({ side, className = '' }) => (
  <svg
    viewBox="0 0 280 560"
    fill="none"
    className={className}
    style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <g transform="translate(280, 280)">
      {/* Concentric golden & crimson alpona rings */}
      <circle cx="0" cy="0" r="258" stroke="#C7933B" strokeWidth="2.5" strokeOpacity="0.65" strokeDasharray="10 6" />
      <circle cx="0" cy="0" r="224" stroke="#D96B84" strokeWidth="2" strokeOpacity="0.58" />
      <circle cx="0" cy="0" r="184" stroke="#C7933B" strokeWidth="2.4" strokeOpacity="0.72" strokeDasharray="5 7" />
      <circle cx="0" cy="0" r="138" stroke="#9E1F2D" strokeWidth="1.8" strokeOpacity="0.45" />

      {/* Radiating lotus petals on the semicircle */}
      {[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d="M0 0 C-78 -28 -158 -24 -210 0 C-158 24 -78 28 0 0Z"
            fill="#F4A4B8"
            fillOpacity="0.34"
            stroke="#C7933B"
            strokeOpacity="0.68"
            strokeWidth="1.5"
          />
          <path
            d="M0 0 C-56 -16 -112 -14 -148 0 C-112 14 -56 16 0 0Z"
            fill="#FCE2A6"
            fillOpacity="0.32"
          />
          <circle cx="-224" cy="0" r="5.5" fill="#E6B44C" fillOpacity="0.88" />
          <circle cx="-258" cy="0" r="4" fill="#9E1F2D" fillOpacity="0.65" />
        </g>
      ))}
    </g>
  </svg>
);

/**
 * Cascading Pink Lotus, Marigold & Mango-Leaf Floral Bouquet for Gate Corners
 */
export const FloralCornerBouquet: React.FC<{
  side: 'left' | 'right';
  className?: string;
}> = ({ side, className = '' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    className={className}
    style={side === 'right' ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    {/* Lush green leaves */}
    <path d="M18 118C4 86 24 44 58 26C56 64 40 96 18 118Z" fill="#507F4A" />
    <path d="M36 142C24 106 46 66 86 52C78 88 58 120 36 142Z" fill="#63965B" />
    <path d="M84 40C106 16 142 12 164 26C138 42 108 46 84 40Z" fill="#507F4A" />
    {/* Saffron Marigold blooms */}
    <circle cx="44" cy="52" r="22" fill="#E87A1E" />
    <circle cx="44" cy="52" r="15" fill="#F9A825" />
    <circle cx="44" cy="52" r="7" fill="#FFE066" />
    <circle cx="96" cy="36" r="17" fill="#E87A1E" />
    <circle cx="96" cy="36" r="11" fill="#F9A825" />
    {/* Pink Lotus Blossom */}
    <g transform="translate(26, 70) scale(0.75)">
      <path d="M50 78C30 78 12 66 10 47C22 47 36 56 45 73Z" fill="#E46987" />
      <path d="M50 78C70 78 88 66 90 47C78 47 64 56 55 73Z" fill="#E46987" />
      <path d="M50 78C34 73 22 55 24 32C35 37 44 52 48 74Z" fill="#F492A8" />
      <path d="M50 78C66 73 78 55 76 32C65 37 56 52 52 74Z" fill="#F492A8" />
      <path d="M50 14C40 31 38 52 43 74C45 77 48 79 50 79C52 79 55 77 57 74C62 52 60 31 50 14Z" fill="#FFD3DF" />
    </g>
    {/* Tiny golden berries */}
    <circle cx="122" cy="54" r="4" fill="#E6B44C" />
    <circle cx="136" cy="44" r="3" fill="#E87A90" />
    <circle cx="52" cy="148" r="4" fill="#E6B44C" />
  </svg>
);

/**
 * Full circular Bengali Alpona Lotus Mandala watermark for animated backgrounds
 */
export const AlponaWatermark: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = '', size = 340 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 300 300"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <g transform="translate(150, 150)">
      <circle cx="0" cy="0" r="142" stroke="#C7933B" strokeWidth="1.6" strokeDasharray="8 6" />
      <circle cx="0" cy="0" r="120" stroke="#E87A90" strokeWidth="1.2" />
      <circle cx="0" cy="0" r="96" stroke="#C7933B" strokeWidth="1.5" strokeDasharray="4 5" />
      <circle cx="0" cy="0" r="64" stroke="#9E1F2D" strokeWidth="1" strokeOpacity="0.55" />
      {Array.from({ length: 12 }, (_, idx) => (
        <g key={idx} transform={`rotate(${idx * 30})`}>
          <path
            d="M0 0 C18 -46 18 -92 0 -120 C-18 -92 -18 -46 0 0Z"
            fill="#F4A4B8"
            fillOpacity="0.18"
            stroke="#C7933B"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <circle cx="0" cy="-130" r="3.2" fill="#E6B44C" />
        </g>
      ))}
    </g>
  </svg>
);

/**
 * Vertical Hanging Jasmine, Marigold & Lotus Flower String (ফুলের ঝালর)
 */
export const HangingFlowerString: React.FC<{
  className?: string;
  length?: 'short' | 'tall';
}> = ({ className = '', length = 'tall' }) => {
  const dots = length === 'tall' ? [22, 46, 70, 96, 122, 148] : [20, 44, 68, 92];
  const height = length === 'tall' ? 185 : 130;

  return (
    <svg
      width="36"
      height={height}
      viewBox={`0 0 36 ${height}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <line x1="18" y1="0" x2="18" y2={height - 24} stroke="#C7933B" strokeWidth="1.6" />
      {dots.map((y, idx) =>
        idx % 2 === 0 ? (
          <g key={y}>
            <circle cx="18" cy={y} r="7" fill="#FFFDF8" stroke="#F0CF85" strokeWidth="1.2" />
            <circle cx="18" cy={y} r="2.6" fill="#E87A90" />
          </g>
        ) : (
          <g key={y}>
            <circle cx="18" cy={y} r="8" fill="#E87A1E" />
            <circle cx="18" cy={y} r="5" fill="#FBB23A" />
          </g>
        )
      )}
      {/* Bottom hanging lotus bud & brass bell */}
      <path
        d={`M18 ${height - 28} C11 ${height - 18} 12 ${height - 8} 18 ${height - 4} C24 ${height - 8} 25 ${height - 18} 18 ${height - 28}Z`}
        fill="#E87A90"
      />
      <circle cx="18" cy={height - 3} r="2.8" fill="#C7933B" />
    </svg>
  );
};

/**
 * Auspicious Bengali Conch Shell Motif (শঙ্খ)
 */
export const ConchShellMotif: React.FC<{
  className?: string;
  size?: number;
  flip?: boolean;
}> = ({ className = '', size = 40, flip = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <path
      d="M12 40C12 24 26 12 42 14C50 15 54 22 50 30C46 38 38 48 24 50C16 51 12 46 12 40Z"
      fill="#FFF8EC"
      stroke="#C7933B"
      strokeWidth="2"
    />
    <path d="M26 18C30 26 30 38 22 48" stroke="#E2B459" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M34 15C38 24 37 35 30 45" stroke="#E2B459" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M42 16C45 23 44 31 38 39" stroke="#E2B459" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M16 42C22 42 28 38 32 32" stroke="#D96B84" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Pastel pink or gold watercolor balloon
 */
export const FestiveBalloon: React.FC<{
  variant?: 'pink' | 'gold';
  className?: string;
  size?: number;
}> = ({ variant = 'pink', className = '', size = 84 }) => {
  const isPink = variant === 'pink';
  const gradId = isPink ? 'balloonPinkGrad' : 'balloonGoldGrad';

  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 80 116"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor={isPink ? '#FFE5EC' : '#FFF1C7'} />
          <stop offset="48%" stopColor={isPink ? '#F390A8' : '#E2B459'} />
          <stop offset="100%" stopColor={isPink ? '#D35877' : '#B77F25'} />
        </radialGradient>
      </defs>
      <path
        d="M40 76C35 88 46 95 39 106C36 110 38 114 41 115"
        stroke="#C7933B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M36 73L44 73L40 78Z" fill={isPink ? '#D35877' : '#B77F25'} />
      <ellipse cx="40" cy="39" rx="28" ry="34" fill={`url(#${gradId})`} />
      <ellipse
        cx="29"
        cy="26"
        rx="7"
        ry="12"
        transform="rotate(-22 29 26)"
        fill="white"
        fillOpacity="0.45"
      />
    </svg>
  );
};

/**
 * Animated fluttering decorative butterfly (প্রজাপতি)
 */
export const FestiveButterfly: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = '', size = 34 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    aria-hidden="true"
    animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
  >
    <motion.g
      animate={{ scaleX: [1, 0.55, 1] }}
      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '24px 24px' }}
    >
      <path d="M23 23C15 11 5 11 7 21C8 27 16 28 23 25Z" fill="#F293A9" />
      <path d="M25 23C33 11 43 11 41 21C40 27 32 28 25 25Z" fill="#F293A9" />
      <path d="M23 26C16 27 10 33 14 38C18 41 22 35 23 28Z" fill="#F5C358" />
      <path d="M25 26C32 27 38 33 34 38C30 41 26 35 25 28Z" fill="#F5C358" />
    </motion.g>
    <rect x="22.8" y="16" width="2.4" height="17" rx="1.2" fill="#6C464D" />
    <path d="M23 16C21 12 19 11 17 11" stroke="#6C464D" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M25 16C27 12 29 11 31 11" stroke="#6C464D" strokeWidth="1.2" strokeLinecap="round" />
  </motion.svg>
);

/**
 * Cute illustrated festive llama with decorative saddle blanket
 */
export const FestiveLlama: React.FC<{
  flip?: boolean;
  className?: string;
  size?: number;
}> = ({ flip = false, className = '', size = 72 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 96 96"
    fill="none"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <rect x="30" y="64" width="6" height="20" rx="3" fill="#D5A675" />
    <rect x="40" y="65" width="6" height="19" rx="3" fill="#C4915E" />
    <rect x="55" y="65" width="6" height="19" rx="3" fill="#C4915E" />
    <rect x="64" y="64" width="6" height="20" rx="3" fill="#D5A675" />
    <ellipse cx="22" cy="50" rx="6" ry="5" fill="#EAD0AE" />
    <rect x="25" y="42" width="46" height="27" rx="13" fill="#E8C59B" />
    <rect x="56" y="18" width="15" height="32" rx="7.5" fill="#E8C59B" />
    <ellipse cx="66" cy="23" rx="11" ry="9" fill="#F2D7B6" />
    <ellipse cx="73" cy="25" rx="6" ry="4.5" fill="#FCEAD2" />
    <path d="M59 16L56 6L64 13Z" fill="#DFB584" />
    <path d="M66 15L68 5L72 14Z" fill="#DFB584" />
    <circle cx="67" cy="21" r="2" fill="#3B2314" />
    <circle cx="64" cy="25" r="2.2" fill="#F29CB0" fillOpacity="0.65" />
    <path d="M74 25C75.5 26 77 25.5 77.5 24.5" stroke="#5A3921" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M31 42H61V58C61 60.5 58 62 55 62H37C33.5 62 31 60 31 58V42Z" fill="#D64E6B" />
    <rect x="33" y="45" width="26" height="4" rx="1.5" fill="#F5C358" />
    <rect x="33" y="52" width="26" height="3" rx="1" fill="#FCE5EC" />
    <path d="M56 32C61 35 67 35 71 32" stroke="#D64E6B" strokeWidth="3" strokeLinecap="round" />
    <circle cx="58" cy="35" r="2.3" fill="#F5C358" />
    <circle cx="64" cy="36" r="2.3" fill="#F5C358" />
    <circle cx="69" cy="35" r="2.3" fill="#F5C358" />
  </svg>
);

/**
 * Glowing traditional brass diya (প্রদীপ)
 */
export const BrassDiya: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 52,
}) => (
  <svg width={size} height={size} viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    <circle cx="36" cy="24" r="18" fill="#FFD166" fillOpacity="0.28" />
    <g className="animate-flame">
      <path d="M36 10C42 19 44 26 36 33C28 26 30 19 36 10Z" fill="#F58220" />
      <path d="M36 16C39.5 22 40 27 36 31.5C32 27 32.5 22 36 16Z" fill="#FFE066" />
    </g>
    <path d="M16 38H56C54 49 46 55 36 55C26 55 18 49 16 38Z" fill="#C78C32" />
    <ellipse cx="36" cy="38" rx="20" ry="4" fill="#E6B450" />
    <path d="M28 55H44L47 60H25L28 55Z" fill="#9E6A1C" />
  </svg>
);

/**
 * Ornate Bengali divider with lotus, marigolds, and gold flourishes
 */
export const SectionDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 py-4 ${className}`} aria-hidden="true">
    <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-r from-transparent via-[#c7933b] to-[#c7933b]" />
    <MarigoldFlower size={22} />
    <LotusFlower size={34} />
    <MarigoldFlower size={22} />
    <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-l from-transparent via-[#c7933b] to-[#c7933b]" />
  </div>
);

/**
 * Corner gold paisley (কলকা) & leaf flourish with smooth draw-in animation
 */
export const CornerFlourish: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position, className = '' }) => {
  const transforms: Record<typeof position, string> = {
    'top-left': '',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      width="58"
      height="58"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <motion.path
        d="M6 48C6 24 24 6 48 6"
        stroke="#C7933B"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0.2, opacity: 0.5 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      />
      <path
        d="M12 40C14 23 23 14 40 12"
        stroke="#DFB35E"
        strokeWidth="1.4"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />
      <path
        d="M16 16C12 16 9 13 10 9C14 8 19 11 19 15C19 18 16 20 13 19"
        stroke="#B87E26"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="8" cy="52" r="2.5" fill="#E87A90" />
      <circle cx="52" cy="8" r="2.5" fill="#E87A90" />
      <circle cx="24" cy="24" r="2" fill="#C7933B" />
    </svg>
  );
};

/**
 * Traditional decorative icons beside each family relationship
 */
export const FamilyRelationIcon: React.FC<{
  type: FamilyMember['iconType'];
}> = ({ type }) => {
  switch (type) {
    case 'father':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FBE5C8" stroke="#C7933B" strokeWidth="1.5" />
          <circle cx="16" cy="12.5" r="4.5" fill="#8C532E" />
          <path d="M9.5 24C10.5 19.5 21.5 19.5 22.5 24" stroke="#8C532E" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M13 14C14.5 15.2 17.5 15.2 19 14" stroke="#3B2314" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'mother':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FCE2E8" stroke="#C7933B" strokeWidth="1.5" />
          <path d="M16 7C13 12 12 16 16 21C20 16 19 12 16 7Z" fill="#E66484" />
          <path d="M16 21C11 21 8 17 8 13C11 13.5 13.5 16 15 19" fill="#F29CB0" />
          <path d="M16 21C21 21 24 17 24 13C21 13.5 18.5 16 17 19" fill="#F29CB0" />
          <circle cx="16" cy="23" r="1.8" fill="#C7933B" />
        </svg>
      );
    case 'brother':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FFF2D6" stroke="#C7933B" strokeWidth="1.5" />
          <path
            d="M16 7L18.6 12.6L24.8 13.4L20.2 17.6L21.4 23.7L16 20.6L10.6 23.7L11.8 17.6L7.2 13.4L13.4 12.6L16 7Z"
            fill="#E2A43B"
            stroke="#A56E18"
            strokeWidth="1"
          />
        </svg>
      );
    case 'grandfather_paternal':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FBF0D9" stroke="#C7933B" strokeWidth="1.5" />
          <path d="M16 8C18.5 12 19 15 16 18C13 15 13.5 12 16 8Z" fill="#F59E0B" />
          <path d="M9 19H23C22 23 19.5 25 16 25C12.5 25 10 23 9 19Z" fill="#B97B24" />
        </svg>
      );
    case 'grandmother_paternal':
      return <LotusFlower size={28} />;
    case 'grandfather_maternal':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#E8F3E4" stroke="#6F9A65" strokeWidth="1.5" />
          <path d="M22 9C14 9 9 14 9 22C17 22 22 17 22 9Z" fill="#5D8C53" />
          <path d="M10 22L20 12" stroke="#DCECD7" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'grandmother_maternal':
      return <MarigoldFlower size={28} />;
    case 'uncle':
      return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FDE6EC" stroke="#C7933B" strokeWidth="1.5" />
          <ellipse cx="16" cy="13.5" rx="6" ry="7.2" fill="#E86D8A" />
          <path d="M16 21C14.5 24 17.5 25.5 15.5 28" stroke="#A62433" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
};

/**
 * Illustrated traditional Bengali Kansha Thala / serving vessel for each food category
 */
export const FoodPlateIllustration: React.FC<{
  variant: FoodCategory['plateVariant'];
}> = ({ variant }) => (
  <svg width="68" height="68" viewBox="0 0 80 80" fill="none" aria-hidden="true">
    <circle cx="40" cy="40" r="35" fill="#F5DFAA" stroke="#C7933B" strokeWidth="2.5" />
    <circle cx="40" cy="40" r="29" fill="#FDF3DC" stroke="#DFB45F" strokeWidth="1.2" strokeDasharray="3 2" />
    <ellipse cx="40" cy="41" rx="22" ry="18" fill="#70A05B" />
    <path d="M19 41H61" stroke="#538142" strokeWidth="1.2" />

    {variant === 'rice' && (
      <>
        <ellipse cx="40" cy="42" rx="13" ry="10" fill="#FFFDF8" />
        <ellipse cx="40" cy="40" rx="10" ry="7" fill="#FFFFFF" />
        <circle cx="40" cy="36" r="3" fill="#F4C44E" />
        <path d="M26 35C28 31 32 32 31 36Z" fill="#D5E342" />
      </>
    )}

    {variant === 'fish' && (
      <>
        <path d="M26 42C32 32 48 32 54 42C48 50 32 50 26 42Z" fill="#D97236" />
        <path d="M52 42L60 36V48L52 42Z" fill="#C45C24" />
        <circle cx="33" cy="40" r="1.6" fill="#3B2314" />
        <circle cx="42" cy="42" r="3" fill="#F29E38" fillOpacity="0.55" />
      </>
    )}

    {variant === 'veg' && (
      <>
        <circle cx="32" cy="37" r="7" fill="#E8B954" />
        <circle cx="32" cy="37" r="5" fill="#F59E0B" />
        <circle cx="48" cy="37" r="7" fill="#E8B954" />
        <circle cx="48" cy="37" r="5" fill="#5D8C53" />
        <circle cx="40" cy="49" r="7" fill="#E8B954" />
        <circle cx="40" cy="49" r="5" fill="#D9534F" />
      </>
    )}

    {variant === 'sweet' && (
      <>
        <circle cx="33" cy="41" r="6.5" fill="#FFFDF8" stroke="#EADBC0" strokeWidth="1" />
        <circle cx="46" cy="41" r="6.5" fill="#FFFDF8" stroke="#EADBC0" strokeWidth="1" />
        <circle cx="40" cy="33" r="6" fill="#F7C97E" />
        <circle cx="40" cy="33" r="1.8" fill="#C73E3A" />
      </>
    )}

    {variant === 'drink' && (
      <>
        <path d="M31 28H49L46 53H34L31 28Z" fill="#E997A8" stroke="#C7933B" strokeWidth="1.6" />
        <ellipse cx="40" cy="28" rx="9" ry="2.5" fill="#FBE5EC" />
        <path d="M44 26L49 19" stroke="#538142" strokeWidth="2.2" strokeLinecap="round" />
      </>
    )}
  </svg>
);
