import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Sparkle } from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  AlponaWatermark,
  BrassDiya,
  ConchShellMotif,
  CornerFlourish,
  FestiveBalloon,
  FestiveButterfly,
  FestiveLlama,
  FloralCornerBouquet,
  HangingFlowerString,
  LotusFlower,
  MarigoldFlower,
  ToranGarland,
} from './TraditionalMotifs';

interface HeroSectionProps {
  isGateOpened: boolean;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isGateOpened,
  onExploreClick,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const balloonsY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const crestY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const crestOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-14 sm:px-6"
    >
      {/* Top Swaying Marigold & Mango-Leaf Toran Garland */}
      <motion.div
        initial={shouldReduceMotion ? false : { y: -60, opacity: 0 }}
        animate={isGateOpened ? { y: 0, opacity: 1 } : { y: -60, opacity: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-0 right-0 left-0 z-20"
      >
        <ToranGarland />
      </motion.div>

      {/* Swaying Hanging Flower Garlands flanking the Hero */}
      <div
        className="animate-string pointer-events-none absolute top-16 left-10 z-10 hidden md:block lg:left-24"
        style={{ '--sway-duration': '4.6s' } as React.CSSProperties}
      >
        <HangingFlowerString length="tall" />
      </div>
      <div
        className="animate-string pointer-events-none absolute top-16 right-10 z-10 hidden md:block lg:right-24"
        style={{ '--sway-duration': '5.1s', '--sway-delay': '0.6s' } as React.CSSProperties}
      >
        <HangingFlowerString length="tall" />
      </div>

      {/* Cascading Floral Bouquets matching the Gate aesthetic */}
      <FloralCornerBouquet
        side="left"
        className="pointer-events-none absolute bottom-6 left-0 z-10 h-32 w-32 opacity-75 sm:h-44 sm:w-44"
      />
      <FloralCornerBouquet
        side="right"
        className="pointer-events-none absolute right-0 bottom-6 z-10 h-32 w-32 opacity-75 sm:h-44 sm:w-44"
      />

      {/* Depth 1: Soft watercolor radial aura */}
      <div
        className="pointer-events-none absolute inset-0 stardust-overlay opacity-80"
        aria-hidden="true"
      />

      {/* Depth 2: Floating Balloons (left & right corners with parallax) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: balloonsY }}
        className="pointer-events-none absolute inset-x-0 top-14 z-10 mx-auto flex max-w-5xl justify-between px-3 sm:top-16 sm:px-8"
        aria-hidden="true"
      >
        <div className="flex items-start gap-1 sm:gap-2">
          <div className="animate-bob" style={{ '--bob-duration': '5.2s' } as React.CSSProperties}>
            <FestiveBalloon variant="pink" size={58} className="sm:w-[78px]" />
          </div>
          <div
            className="animate-bob mt-8 hidden sm:block"
            style={{ '--bob-duration': '6.1s', '--bob-delay': '0.6s' } as React.CSSProperties}
          >
            <FestiveBalloon variant="gold" size={60} />
          </div>
        </div>

        <div className="flex items-start gap-1 sm:gap-2">
          <div
            className="animate-bob mt-8 hidden sm:block"
            style={{ '--bob-duration': '5.8s', '--bob-delay': '0.9s' } as React.CSSProperties}
          >
            <FestiveBalloon variant="gold" size={60} />
          </div>
          <div
            className="animate-bob"
            style={{ '--bob-duration': '4.9s', '--bob-delay': '0.3s' } as React.CSSProperties}
          >
            <FestiveBalloon variant="pink" size={58} className="sm:w-[78px]" />
          </div>
        </div>
      </motion.div>

      {/* Depth 3 & 4: Central Ornamental Video-Card Crest */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: crestY, opacity: crestOpacity }}
        className="relative z-20 mx-auto mt-6 w-full max-w-2xl"
      >
        {/* Slowly Rotating Golden Mandala Halo behind the Hero Card */}
        {!shouldReduceMotion && (
          <AlponaWatermark
            size={560}
            className="animate-halo-slow pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-35"
          />
        )}

        {/* Top floral garland crown with animated llamas, conches & lotus */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
          animate={isGateOpened ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.94 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 flex items-end justify-center gap-2 sm:gap-5"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FestiveLlama size={56} className="sm:h-[74px] sm:w-[74px]" />
          </motion.div>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <ConchShellMotif size={30} className="hidden sm:block" />
            <MarigoldFlower size={30} className="sm:h-9 sm:w-9" />
            <LotusFlower size={68} animateBloom className="sm:h-[84px] sm:w-[84px]" />
            <MarigoldFlower size={30} className="sm:h-9 sm:w-9" />
            <ConchShellMotif flip size={30} className="hidden sm:block" />
          </div>

          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FestiveLlama flip size={56} className="sm:h-[74px] sm:w-[74px]" />
          </motion.div>
        </motion.div>

        {/* Ornamental Scalloped Gold Video-Card Plaque */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
          animate={isGateOpened ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="gold-plaque card-shimmer relative rounded-[2rem] px-6 py-9 text-center sm:px-12 sm:py-12"
        >
          {/* Animated Corner Flourishes */}
          <CornerFlourish position="top-left" className="absolute top-2 left-2 h-11 w-11 sm:h-14 sm:w-14" />
          <CornerFlourish position="top-right" className="absolute top-2 right-2 h-11 w-11 sm:h-14 sm:w-14" />
          <CornerFlourish position="bottom-left" className="absolute bottom-2 left-2 h-11 w-11 sm:h-14 sm:w-14" />
          <CornerFlourish position="bottom-right" className="absolute right-2 bottom-2 h-11 w-11 sm:h-14 sm:w-14" />

          {!shouldReduceMotion && (
            <>
              <FestiveButterfly size={30} className="pointer-events-none absolute top-6 right-8 hidden sm:block" />
              <FestiveButterfly size={28} className="pointer-events-none absolute bottom-10 left-8 hidden sm:block" />
            </>
          )}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={isGateOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c7933b]/55 bg-[#fffaf2] px-4 py-1 text-xs font-semibold tracking-wide text-[#9e1f2d] sm:text-sm"
          >
            <Sparkle size={14} weight="fill" className="text-[#c7933b]" />
            <span>সাদর আমন্ত্রণ</span>
            <Sparkle size={14} weight="fill" className="text-[#c7933b]" />
          </motion.div>

          {/* Main Bengali Calligraphy Heading */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
            animate={isGateOpened ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="font-calligraphy py-2 text-5xl leading-[1.35] text-[#9e1f2d] drop-shadow-[0_2px_8px_rgba(199,147,59,0.28)] sm:text-6xl md:text-7xl"
          >
            {INVITATION_DATA.hero.heading}
          </motion.h1>

          {/* Ornamental floral dot line */}
          <div className="my-4 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#c7933b]" />
            <LotusFlower size={28} />
            <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#c7933b]" />
          </div>

          {/* Sub Greeting */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={isGateOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="font-serif-bn mx-auto max-w-lg text-lg leading-[1.75] font-semibold text-[#4b232a] sm:text-xl"
          >
            {INVITATION_DATA.hero.subGreeting}
          </motion.p>

          {/* Primary Scroll CTA + Glowing Corner Diyas */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={isGateOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex items-center justify-center gap-4"
          >
            <BrassDiya size={36} className="hidden sm:block" />

            <button
              type="button"
              onClick={onExploreClick}
              className="card-shimmer group relative inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#f0cf85] bg-gradient-to-r from-[#9e1f2d] via-[#b52738] to-[#9e1f2d] px-7 py-3.5 text-base font-semibold text-[#fffaf5] shadow-[0_12px_28px_-6px_rgba(158,31,45,0.45)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-6px_rgba(158,31,45,0.55)] active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#c7933b]/60 sm:px-8 sm:py-4 sm:text-lg"
            >
              <span>{INVITATION_DATA.hero.ctaLabel}</span>
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fffaf5]/20"
              >
                <ArrowDown size={16} weight="bold" />
              </motion.span>
            </button>

            <BrassDiya size={36} className="hidden sm:block" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
