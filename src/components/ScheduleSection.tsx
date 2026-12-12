import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CalendarHeart, Clock, Sparkle } from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  CornerFlourish,
  MarigoldFlower,
  SectionDivider,
} from './TraditionalMotifs';

export const ScheduleSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="schedule"
      className="lazy-section relative mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Heading */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="mb-10 text-center"
      >
        <div className="flex items-center justify-center gap-3">
          <MarigoldFlower size={32} />
          <h2 className="font-calligraphy py-1 text-4xl leading-[1.4] text-[#9e1f2d] sm:text-5xl">
            {INVITATION_DATA.schedule.heading}
          </h2>
          <MarigoldFlower size={32} />
        </div>
      </motion.div>

      {/* Two Animated Calendar Event Cards */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {INVITATION_DATA.schedule.events.map((event, idx) => (
          <motion.article
            key={event.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.01 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.75,
              delay: shouldReduceMotion ? 0 : idx * 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="gold-plaque card-shimmer relative flex flex-col justify-between overflow-hidden rounded-[1.85rem] p-6 text-center sm:p-8"
          >
            {/* Calendar top rings decoration */}
            <div className="pointer-events-none absolute top-0 left-1/2 flex -translate-x-1/2 gap-8" aria-hidden="true">
              <span className="h-3.5 w-2 rounded-b-full bg-gradient-to-b from-[#96661c] to-[#f0cf85]" />
              <span className="h-3.5 w-2 rounded-b-full bg-gradient-to-b from-[#96661c] to-[#f0cf85]" />
              <span className="h-3.5 w-2 rounded-b-full bg-gradient-to-b from-[#96661c] to-[#f0cf85]" />
            </div>

            <CornerFlourish position="bottom-left" className="absolute bottom-2 left-2 h-9 w-9 opacity-80" />
            <CornerFlourish position="bottom-right" className="absolute right-2 bottom-2 h-9 w-9 opacity-80" />

            <div>
              {/* Event Day Badge */}
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#c7933b]/55 bg-[#fffcf7] px-3.5 py-1 text-xs font-semibold text-[#8c5a18]">
                <CalendarHeart size={15} weight="duotone" className="text-[#9e1f2d]" />
                <span>{event.badgeText}</span>
              </div>

              {/* Event Title */}
              <h3 className="font-calligraphy mt-4 py-1 text-3xl leading-[1.38] text-[#9e1f2d] sm:text-4xl">
                {event.title}
              </h3>

              <p className="font-sans-bn mt-1 text-xs font-medium text-[#7b4f56] sm:text-sm">
                {event.highlightNote}
              </p>

              {/* Calendar Dates Block */}
              <div className="my-5 rounded-2xl border border-[#c7933b]/40 bg-[#fffdfa]/90 px-4 py-5 shadow-inner">
                <p className="font-serif-bn text-2xl leading-[1.45] font-bold text-[#3d1e24] sm:text-[26px]">
                  {event.englishDate}
                </p>
                <div className="my-2 flex items-center justify-center gap-2 text-[#c7933b]" aria-hidden="true">
                  <span className="h-[1px] w-10 bg-[#c7933b]/50" />
                  <Sparkle size={12} weight="fill" />
                  <span className="h-[1px] w-10 bg-[#c7933b]/50" />
                </div>
                <p className="font-serif-bn text-lg leading-[1.5] font-semibold text-[#7d4916]">
                  {event.bengaliDate}
                </p>
                <p className="font-sans-bn mt-2 inline-block rounded-full bg-[#fce7eb] px-4 py-0.5 text-sm font-bold text-[#9e1f2d]">
                  {event.day}
                </p>
              </div>
            </div>

            {/* Editable Timing Slot */}
            <div className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#c7933b]/55 bg-[#fff8ed]/75 px-3 py-2 text-xs font-medium text-[#6c464d] sm:text-sm">
              <Clock size={16} weight="duotone" className="shrink-0 text-[#9e1f2d]" />
              <span>{event.timing}</span>
            </div>
          </motion.article>
        ))}
      </div>

      <SectionDivider className="mt-14" />
    </section>
  );
};
