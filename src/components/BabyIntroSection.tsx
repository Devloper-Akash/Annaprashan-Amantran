import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Crown, Heart } from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  AlponaWatermark,
  CornerFlourish,
  LotusFlower,
  MarigoldFlower,
  SectionDivider,
} from './TraditionalMotifs';

export const BabyIntroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="baby-intro"
      className="relative mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Section Heading */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#c7933b]/50 bg-[#fff9f3]/90 px-4 py-1 text-xs font-semibold text-[#8c5a18] shadow-xs">
          <Crown size={15} weight="fill" className="text-[#c7933b]" />
          <span>শুভ আশীর্বাদ প্রার্থী</span>
        </div>

        <h2 className="font-calligraphy py-1.5 text-4xl leading-[1.4] text-[#9e1f2d] sm:text-5xl">
          {INVITATION_DATA.baby.sectionHeading}
        </h2>

        <div className="mt-1 flex items-center justify-center gap-2">
          <MarigoldFlower size={24} />
          <p className="font-serif-bn text-3xl leading-[1.35] font-bold text-[#7d4916] sm:text-4xl">
            {INVITATION_DATA.baby.name}
          </p>
          <MarigoldFlower size={24} />
        </div>
      </motion.div>

      {/* Portrait + Bengali Poem Layout */}
      <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left/Top: Anshika's Real Photograph inside Ornate Floral, Halo & Gold Frame */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[360px]">
            {/* Rotating Royal Sunburst / Mandala Gold Halo behind Photo */}
            {!shouldReduceMotion && (
              <>
                <AlponaWatermark
                  size={420}
                  className="animate-halo-reverse pointer-events-none absolute top-1/2 left-1/2 -z-20 -translate-x-1/2 -translate-y-1/2 opacity-30"
                />
                <svg
                  viewBox="0 0 200 200"
                  className="animate-halo pointer-events-none absolute -inset-7 -z-10 h-[calc(100%+3.5rem)] w-[calc(100%+3.5rem)] opacity-60"
                  aria-hidden="true"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="94"
                    fill="none"
                    stroke="#D8A64E"
                    strokeWidth="1.2"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="86"
                    fill="none"
                    stroke="#E87A90"
                    strokeWidth="1"
                    strokeDasharray="2 8"
                  />
                </svg>
              </>
            )}

            {/* Outer decorative floral aura */}
            <div
              className="pointer-events-none absolute -inset-5 rounded-[999px] bg-gradient-to-b from-[#f8cdd6]/50 via-[#f6dfad]/35 to-[#f7c8d3]/50 blur-xl"
              aria-hidden="true"
            />

            {/* Floral corner accents around frame with gentle breathing motion */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.07, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-5 left-1/2 z-20 -translate-x-1/2 drop-shadow-sm"
            >
              <LotusFlower size={58} />
            </motion.div>
            <MarigoldFlower
              size={40}
              className="pointer-events-none absolute top-10 -left-4 z-20 drop-shadow-sm"
            />
            <MarigoldFlower
              size={40}
              className="pointer-events-none absolute top-10 -right-4 z-20 drop-shadow-sm"
            />
            <LotusFlower
              size={46}
              className="pointer-events-none absolute -bottom-3 -left-2 z-20 -rotate-12 drop-shadow-sm"
            />
            <LotusFlower
              size={46}
              className="pointer-events-none absolute -right-2 -bottom-3 z-20 rotate-12 drop-shadow-sm"
            />

            {/* Ornate Double Gold Oval Medallion */}
            <div className="relative rounded-[999px] border-[3px] border-[#c7933b] bg-gradient-to-b from-[#fffaf2] to-[#fbe4e6] p-2.5 shadow-[0_24px_52px_-12px_rgba(132,54,66,0.34)]">
              <div className="relative overflow-hidden rounded-[999px] border-2 border-[#e6be70] bg-[#fdf5ee] shadow-inner">
                <div className="aspect-[4/4.6] w-full overflow-hidden">
                  <img
                    src={INVITATION_DATA.baby.photoSrc}
                    alt={INVITATION_DATA.baby.photoAlt}
                    loading="eager"
                    className="h-full w-full scale-[1.06] object-cover object-[46%_36%]"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 rounded-[999px] shadow-[inset_0_0_26px_rgba(253,245,238,0.6)]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Shimmering Nameplate ribbon beneath photograph */}
            <div className="relative z-20 -mt-5 flex justify-center">
              <div className="card-shimmer inline-flex items-center gap-2 rounded-full border-2 border-[#c7933b] bg-gradient-to-r from-[#fff8ec] via-[#fffdf9] to-[#fff8ec] px-6 py-2 shadow-md">
                <Heart size={15} weight="fill" className="text-[#d64e6b]" />
                <span className="font-serif-bn text-lg font-bold text-[#9e1f2d]">
                  রাজকন্যা {INVITATION_DATA.baby.name}
                </span>
                <Heart size={15} weight="fill" className="text-[#d64e6b]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right/Bottom: Ornate Bengali Poem Scroll */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="parchment-card card-shimmer relative rounded-[1.75rem] px-5 py-8 sm:px-9 sm:py-10">
            <CornerFlourish position="top-left" className="absolute top-2 left-2 h-10 w-10" />
            <CornerFlourish position="top-right" className="absolute top-2 right-2 h-10 w-10" />
            <CornerFlourish position="bottom-left" className="absolute bottom-2 left-2 h-10 w-10" />
            <CornerFlourish position="bottom-right" className="absolute right-2 bottom-2 h-10 w-10" />

            <div className="relative z-10 space-y-2 text-center">
              {INVITATION_DATA.baby.poemLines.map((line, index) => (
                <motion.p
                  key={index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.85 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                  }}
                  className={`font-serif-bn text-[15.5px] leading-[1.85] font-medium text-[#4a2229] sm:text-[17.5px] ${
                    index % 2 === 1 ? 'pb-1.5' : ''
                  }`}
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <SectionDivider className="mt-14" />
    </section>
  );
};
