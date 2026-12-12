import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Compass, MapPin, NavigationArrow } from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  CornerFlourish,
  LotusFlower,
  SectionDivider,
} from './TraditionalMotifs';

export const VenueSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="venue"
      className="lazy-section relative mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="parchment-card relative overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-12 sm:py-12"
      >
        <CornerFlourish position="top-left" className="absolute top-2.5 left-2.5 h-11 w-11" />
        <CornerFlourish position="top-right" className="absolute top-2.5 right-2.5 h-11 w-11" />
        <CornerFlourish position="bottom-left" className="absolute bottom-2.5 left-2.5 h-11 w-11" />
        <CornerFlourish position="bottom-right" className="absolute right-2.5 bottom-2.5 h-11 w-11" />

        {/* Heading */}
        <div className="mb-6 flex items-center justify-center gap-3">
          <LotusFlower size={32} />
          <h2 className="font-calligraphy py-1 text-4xl leading-[1.4] text-[#9e1f2d] sm:text-5xl">
            {INVITATION_DATA.venue.heading}
          </h2>
          <LotusFlower size={32} />
        </div>

        {/* Animated Location Pin with Ripple */}
        <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
          {!shouldReduceMotion && (
            <>
              <motion.span
                aria-hidden="true"
                className="absolute h-16 w-16 rounded-full border-2 border-[#e2637d]/45 bg-[#fce3e8]/45"
                animate={{ scale: [0.85, 1.55], opacity: [0.75, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute h-16 w-16 rounded-full border border-[#c7933b]/50"
                animate={{ scale: [0.85, 1.8], opacity: [0.65, 0] }}
                transition={{
                  duration: 2.2,
                  delay: 0.7,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            </>
          )}

          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#c7933b] bg-gradient-to-b from-[#fffaf2] to-[#fce3e8] text-[#9e1f2d] shadow-md"
          >
            <MapPin size={32} weight="fill" />
          </motion.div>
        </div>

        {/* Bengali Address */}
        <div className="mx-auto max-w-xl space-y-1">
          {INVITATION_DATA.venue.bengaliAddressLines.map((line, i) => (
            <p
              key={i}
              className="font-serif-bn text-2xl leading-[1.55] font-bold text-[#3d1e24] sm:text-[28px]"
            >
              {line}
            </p>
          ))}
        </div>

        {/* English Address */}
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#c7933b]/35 bg-[#fffcf7]/90 px-4 py-1.5 text-sm font-medium text-[#6c464d] sm:text-base">
          <Compass size={16} weight="duotone" className="shrink-0 text-[#c7933b]" />
          <span>{INVITATION_DATA.venue.englishAddress}</span>
        </p>

        {/* Working Google Maps Directions CTA */}
        <div className="mt-8 flex justify-center">
          <a
            href={INVITATION_DATA.venue.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#f0cf85] bg-gradient-to-r from-[#9e1f2d] via-[#b52738] to-[#9e1f2d] px-7 py-3.5 text-base font-semibold text-[#fffaf5] shadow-[0_10px_24px_-6px_rgba(158,31,45,0.42)] transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#c7933b]/60 sm:text-lg"
          >
            <NavigationArrow size={19} weight="fill" />
            <span>{INVITATION_DATA.venue.directionsCta}</span>
          </a>
        </div>
      </motion.div>

      <SectionDivider className="mt-14" />
    </section>
  );
};
