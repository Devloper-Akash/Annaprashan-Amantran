import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CalendarHeart, CalendarPlus, Clock, Sparkle } from '@phosphor-icons/react';
import { INVITATION_DATA, type EventItem } from '../data/invitationData';
import {
  AlponaWatermark,
  BrassDiya,
  ConchShellMotif,
  CornerFlourish,
  FestiveButterfly,
  LotusFlower,
  MarigoldFlower,
  SectionDivider,
} from './TraditionalMotifs';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

function toBengaliDigits(value: number): string {
  return String(Math.max(0, value))
    .split('')
    .map((ch) => BENGALI_DIGITS[Number(ch)] ?? ch)
    .join('');
}

function getCountdownLabel(): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const annaprashanDay = new Date(2027, 0, 10).getTime();
  const pritibhojDay = new Date(2027, 0, 17).getTime();
  const msPerDay = 86_400_000;

  if (today < annaprashanDay) {
    const days = Math.round((annaprashanDay - today) / msPerDay);
    return `শুভ অন্নপ্রাশনের আর মাত্র ${toBengaliDigits(days)} দিন বাকি`;
  }
  if (today === annaprashanDay) {
    return 'আজই অংশিকার শুভ অন্নপ্রাশন!';
  }
  if (today < pritibhojDay) {
    const days = Math.round((pritibhojDay - today) / msPerDay);
    return `শুভ প্রীতিভোজের আর মাত্র ${toBengaliDigits(days)} দিন বাকি`;
  }
  if (today === pritibhojDay) {
    return 'আজই অংশিকার শুভ প্রীতিভোজ!';
  }
  return 'অংশিকার অন্নপ্রাশনের মধুর স্মৃতি';
}

interface EventVisualTheme {
  bannerGradient: string;
  dateBadgeBg: string;
  calendarDates: { start: string; end: string };
  dayNumber: string;
  monthLabel: string;
  renderCrest: () => React.ReactNode;
}

const EVENT_THEMES: Record<string, EventVisualTheme> = {
  annaprashan: {
    bannerGradient: 'from-[#8f1826] via-[#ad2334] to-[#7d1521]',
    dateBadgeBg: 'from-[#9e1f2d] to-[#c43344]',
    calendarDates: { start: '20270110', end: '20270111' },
    dayNumber: '১০',
    monthLabel: 'জানুয়ারী',
    renderCrest: () => (
      <div className="flex items-center justify-center gap-1.5">
        <ConchShellMotif size={26} />
        <BrassDiya size={36} />
        <ConchShellMotif size={26} flip />
      </div>
    ),
  },
  pritibhoj: {
    bannerGradient: 'from-[#a62235] via-[#bf4b2b] to-[#8f1c2b]',
    dateBadgeBg: 'from-[#b5372b] to-[#d97724]',
    calendarDates: { start: '20270117', end: '20270118' },
    dayNumber: '১৭',
    monthLabel: 'জানুয়ারী',
    renderCrest: () => (
      <div className="flex items-center justify-center gap-1.5">
        <MarigoldFlower size={24} />
        <LotusFlower size={38} />
        <MarigoldFlower size={24} />
      </div>
    ),
  },
};

const DEFAULT_THEME = EVENT_THEMES.annaprashan;

function buildCalendarUrl(event: EventItem, theme: EventVisualTheme): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `অংশিকার ${event.title}`,
    dates: `${theme.calendarDates.start}/${theme.calendarDates.end}`,
    details: `${event.highlightNote} (${event.bengaliDate}) — ${INVITATION_DATA.hero.subGreeting}`,
    location: INVITATION_DATA.venue.englishAddress,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const ScheduleSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const countdownLabel = useMemo(() => getCountdownLabel(), []);

  return (
    <section
      id="schedule"
      className="lazy-section relative mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Heading & Auspicious Countdown */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="relative mb-11 text-center"
      >
        {!shouldReduceMotion && (
          <AlponaWatermark
            size={260}
            className="animate-halo-slow pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-20"
          />
        )}

        <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#c7933b]/55 bg-[#fffaf2] px-4 py-1 text-xs font-semibold text-[#8c5a18] shadow-xs">
          <Sparkle size={13} weight="fill" className="text-[#c7933b]" />
          <span>শুভ লগ্ন ও তারিখ</span>
          <Sparkle size={13} weight="fill" className="text-[#c7933b]" />
        </div>

        <div className="flex items-center justify-center gap-3">
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            <MarigoldFlower size={32} />
          </motion.div>
          <h2 className="font-calligraphy py-1 text-4xl leading-[1.4] text-[#9e1f2d] drop-shadow-[0_2px_6px_rgba(199,147,59,0.22)] sm:text-5xl">
            {INVITATION_DATA.schedule.heading}
          </h2>
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            <MarigoldFlower size={32} />
          </motion.div>
        </div>

        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#c7933b]/50 bg-gradient-to-r from-[#fff8ec] via-[#fffdf8] to-[#fcebf0] px-4 py-1.5 text-xs font-semibold text-[#9e1f2d] shadow-sm sm:text-sm">
          <CalendarHeart size={16} weight="duotone" className="shrink-0 text-[#c7933b]" />
          <span className="font-sans-bn">{countdownLabel}</span>
        </div>
        <p className="font-sans-bn mx-auto mt-4 max-w-2xl px-3 text-sm leading-7 text-[#76545a] sm:text-base">
          দুটি শুভ দিনে, অন্নপ্রাশনের পবিত্র মুহূর্ত আর প্রীতিভোজের আনন্দে—আপনাদের সান্নিধ্যেই পূর্ণ হবে এই উৎসব।
        </p>
      </motion.div>

      {/* Two Royal Patrika Event Cards with Ornamental Connector */}
      <div className="relative grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 md:gap-10">
        {/* Desktop Golden Garland Connector Between Both Days */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center md:flex"
          aria-hidden="true"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#c7933b] bg-[#fffaf2] shadow-[0_8px_20px_rgba(158,31,45,0.22)]">
            <LotusFlower size={30} />
          </div>
          <span className="mt-1.5 rounded-full border border-[#c7933b]/55 bg-[#fffaf2]/95 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#8c5a18] shadow-xs">
            ৭ দিন পর
          </span>
        </div>

        {INVITATION_DATA.schedule.events.map((event, idx) => {
          const theme = EVENT_THEMES[event.id] ?? DEFAULT_THEME;
          const calendarUrl = buildCalendarUrl(event, theme);
          const dayBadge = event.englishDate.match(/^[\d০-৯]+/)?.[0] ?? theme.dayNumber;

          return (
            <motion.article
              key={event.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.012 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: shouldReduceMotion ? 0 : idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gold-plaque card-shimmer group relative flex flex-col justify-between overflow-hidden rounded-[2rem] text-center transition-shadow duration-300 hover:shadow-[0_24px_48px_-12px_rgba(158,31,45,0.26)]"
            >
              {/* Soft Alpona Mandala Watermark inside card */}
              <AlponaWatermark
                size={270}
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1]"
              />

              {/* Subtle fluttering butterfly accent on second card */}
              {!shouldReduceMotion && idx === 1 && (
                <FestiveButterfly
                  size={26}
                  className="pointer-events-none absolute top-16 right-4 z-20 hidden sm:block"
                />
              )}

              {/* Top Royal Arch Header Banner */}
              <div className="relative px-2.5 pt-2.5 sm:px-3 sm:pt-3">
                <div
                  className={`relative overflow-hidden rounded-t-[1.45rem] bg-gradient-to-r ${theme.bannerGradient} px-5 pt-5 pb-9 text-[#fffaf2] shadow-md`}
                >
                  {/* Gold stardust shimmer in banner */}
                  <div className="stardust-overlay pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

                  {/* Top ornamental gold trim line */}
                  <div
                    className="pointer-events-none absolute inset-x-4 top-2 h-[1px] bg-gradient-to-r from-transparent via-[#f0cf85]/80 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[#f0cf85]/70 bg-[#fffaf2]/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#ffe9bd] backdrop-blur-xs">
                    <Sparkle size={12} weight="fill" className="text-[#f0cf85]" />
                    <span>{event.badgeText}</span>
                  </div>

                  {/* Curved scalloped bottom arch edge */}
                  <div
                    className="pointer-events-none absolute inset-x-0 -bottom-4 h-7 rounded-t-[50%] border-t-2 border-[#f0cf85]/85 bg-[#fff9f0]"
                    aria-hidden="true"
                  />
                </div>

                {/* Overlapping Jewel Crest Medallion */}
                <div className="relative z-10 -mt-9 flex justify-center">
                  <div className="inline-flex items-center justify-center rounded-full border-2 border-[#c7933b] bg-gradient-to-b from-[#fffdf8] to-[#fcead7] px-4 py-2 shadow-[0_8px_20px_-4px_rgba(158,31,45,0.28)]">
                    {theme.renderCrest()}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pt-3 pb-6 sm:px-7 sm:pb-7">
                <CornerFlourish
                  position="bottom-left"
                  className="pointer-events-none absolute bottom-2 left-2 h-9 w-9 opacity-75"
                />
                <CornerFlourish
                  position="bottom-right"
                  className="pointer-events-none absolute right-2 bottom-2 h-9 w-9 opacity-75"
                />

                <div>
                  {/* Event Title & Warm Note */}
                  <h3 className="font-calligraphy py-1 text-3xl leading-[1.38] text-[#9e1f2d] sm:text-[38px]">
                    {event.title}
                  </h3>
                  <p className="font-sans-bn mt-0.5 text-xs font-medium text-[#7b4f56] sm:text-sm">
                    {event.highlightNote}
                  </p>

                  {/* Traditional Panchang Calendar Tear-Sheet Box */}
                  <div className="relative mx-auto mt-5 mb-5 rounded-[1.5rem] border border-[#c7933b]/55 bg-gradient-to-b from-[#fffefb] via-[#fffaf3] to-[#fdf0e3] px-4 pt-6 pb-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_24px_-12px_rgba(158,31,45,0.18)]">
                    {/* Calendar Brass Binding Rings */}
                    <div
                      className="pointer-events-none absolute -top-2 left-1/2 flex -translate-x-1/2 gap-12"
                      aria-hidden="true"
                    >
                      <span className="h-4 w-2.5 rounded-full border border-[#96661c] bg-gradient-to-b from-[#f7df9c] to-[#b8822c] shadow-xs" />
                      <span className="h-4 w-2.5 rounded-full border border-[#96661c] bg-gradient-to-b from-[#f7df9c] to-[#b8822c] shadow-xs" />
                    </div>

                    {/* Featured Day Medallion + English Date */}
                    <div className="flex items-center justify-center gap-3.5">
                      <div
                        className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-[#f0cf85] bg-gradient-to-br ${theme.dateBadgeBg} text-[#fffaf5] shadow-md`}
                      >
                        <span className="font-serif-bn text-2xl leading-none font-bold">
                          {dayBadge}
                        </span>
                        <span className="font-sans-bn mt-0.5 text-[10px] font-medium text-[#ffe5b4]">
                          {theme.monthLabel}
                        </span>
                      </div>

                      <div className="text-left">
                        <span className="font-sans-bn block text-[11px] font-semibold tracking-wide text-[#9c6a24]">
                          ইংরেজি তারিখ
                        </span>
                        <p className="font-serif-bn text-xl leading-[1.4] font-bold text-[#3d1e24] sm:text-[23px]">
                          {event.englishDate}
                        </p>
                      </div>
                    </div>

                    {/* Ornamental Golden Hairline */}
                    <div
                      className="my-3.5 flex items-center justify-center gap-2 text-[#c7933b]"
                      aria-hidden="true"
                    >
                      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#c7933b]/65" />
                      <Sparkle size={12} weight="fill" />
                      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#c7933b]/65" />
                    </div>

                    {/* Bengali Panchang Date & Weekday Pill */}
                    <div>
                      <span className="font-sans-bn block text-[11px] font-semibold text-[#9c6a24]">
                        বাংলা পঞ্জিকা
                      </span>
                      <p className="font-serif-bn mt-0.5 text-lg leading-[1.5] font-semibold text-[#7d4916]">
                        {event.bengaliDate}
                      </p>
                      <span className="font-sans-bn mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d64e6b]/30 bg-[#fce7eb] px-4 py-0.5 text-xs font-bold text-[#9e1f2d] sm:text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#9e1f2d]" aria-hidden="true" />
                        <span>{event.day}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#9e1f2d]" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timing Slot + Add to Calendar Action */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#c7933b]/60 bg-[#fff8ed]/85 px-3.5 py-2.5 text-xs font-medium text-[#6c464d] sm:text-sm">
                    <Clock size={16} weight="duotone" className="shrink-0 text-[#9e1f2d]" />
                    <span className="font-sans-bn">{event.timing}</span>
                  </div>

                  <a
                    href={calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#c7933b]/55 bg-gradient-to-r from-[#fffaf2] via-[#fff4e3] to-[#fcebf0] px-4 py-2 text-xs font-semibold text-[#9e1f2d] shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#c7933b] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b] sm:text-sm"
                  >
                    <CalendarPlus size={16} weight="duotone" className="text-[#c7933b]" />
                    <span className="font-sans-bn">ক্যালেন্ডারে সেভ করুন</span>
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <SectionDivider className="mt-14" />
    </section>
  );
};
