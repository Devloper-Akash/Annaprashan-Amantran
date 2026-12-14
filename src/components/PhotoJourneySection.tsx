import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CalendarBlank,
  Camera,
  CaretLeft,
  CaretRight,
  Heart,
  Images,
  Pause,
  Play,
  Sparkle,
} from '@phosphor-icons/react';
import { INVITATION_DATA, type MonthlyMemoryPhoto } from '../data/invitationData';
import {
  AlponaWatermark,
  CornerFlourish,
  LotusFlower,
  MarigoldFlower,
  SectionDivider,
} from './TraditionalMotifs';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;
const AUTO_ADVANCE_MS = 4600;

function toBengaliDigits(value: number): string {
  return String(value)
    .split('')
    .map((ch) => BENGALI_DIGITS[Number(ch)] ?? ch)
    .join('');
}

interface MonthGroup {
  monthEn: string;
  monthBn: string;
  firstIndex: number;
  items: { photo: MonthlyMemoryPhoto; globalIndex: number }[];
}

// Default forward pass (direction >= 0) glides each photo from left (-100%) to right (+100%)
const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? '-100%' : '100%',
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: '0%',
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? '100%' : '-100%',
    opacity: 0,
    scale: 0.96,
  }),
};

export const PhotoJourneySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const photos = INVITATION_DATA.memories.photos;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const touchStartX = useRef<number | null>(null);

  const monthGroups = useMemo<MonthGroup[]>(() => {
    const groups: MonthGroup[] = [];
    const byMonth = new Map<string, MonthGroup>();

    photos.forEach((photo, globalIndex) => {
      let group = byMonth.get(photo.monthLabelEn);
      if (!group) {
        group = {
          monthEn: photo.monthLabelEn,
          monthBn: photo.monthLabelBn,
          firstIndex: globalIndex,
          items: [],
        };
        byMonth.set(photo.monthLabelEn, group);
        groups.push(group);
      }
      group.items.push({ photo, globalIndex });
    });

    return groups;
  }, [photos]);

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const goToPrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const goToIndex = (idx: number) => {
    if (idx === currentIndex) return;
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  useEffect(() => {
    if (!isAutoPlaying || isPausedByHover || photos.length <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isPausedByHover, photos.length]);

  if (photos.length === 0) return null;

  const currentPhoto = photos[currentIndex];
  const activeGroup =
    monthGroups.find((g) => g.monthEn === currentPhoto.monthLabelEn) ?? monthGroups[0];
  const indexInMonth = activeGroup.items.findIndex(
    (item) => item.globalIndex === currentIndex
  );
  const hasMultipleInMonth = activeGroup.items.length > 1;
  const isTimerActive = isAutoPlaying && !isPausedByHover && !shouldReduceMotion;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) {
      goToNext();
    } else {
      goToPrev();
    }
  };

  return (
    <section
      id="memories"
      className="lazy-section relative mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Heading */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-9 text-center"
      >
        {!shouldReduceMotion && (
          <AlponaWatermark
            size={240}
            className="animate-halo-slow pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-20"
          />
        )}

        <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#c7933b]/55 bg-[#fffaf2]/95 px-4 py-1 text-xs font-semibold text-[#8c5a18] shadow-xs">
          <Camera size={15} weight="duotone" className="text-[#9e1f2d]" />
          <span>{INVITATION_DATA.memories.badge}</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <MarigoldFlower size={30} className="shrink-0" />
          <h2 className="font-calligraphy py-1 text-4xl leading-[1.4] text-[#9e1f2d] drop-shadow-[0_2px_6px_rgba(199,147,59,0.2)] sm:text-5xl">
            {INVITATION_DATA.memories.heading}
          </h2>
          <MarigoldFlower size={30} className="shrink-0" />
        </div>

        <p className="font-sans-bn mx-auto mt-2 max-w-xl text-sm leading-[1.7] text-[#6c464d] sm:text-base">
          {INVITATION_DATA.memories.subtitle}
        </p>
      </motion.div>

      {/* Modern Royal Memory Slideshow Card */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => setIsPausedByHover(false)}
        className="parchment-card relative overflow-hidden rounded-[2rem] p-4 sm:p-8"
      >
        <CornerFlourish position="top-left" className="pointer-events-none absolute top-2.5 left-2.5 h-10 w-10" />
        <CornerFlourish position="top-right" className="pointer-events-none absolute top-2.5 right-2.5 h-10 w-10" />
        <CornerFlourish position="bottom-left" className="pointer-events-none absolute bottom-2.5 left-2.5 h-10 w-10" />
        <CornerFlourish position="bottom-right" className="pointer-events-none absolute right-2.5 bottom-2.5 h-10 w-10" />

        {/* Top Bar: Month Group Tabs + Play/Pause & Overall Counter */}
        <div className="relative z-20 mb-3.5 flex flex-wrap items-center justify-between gap-2.5 px-1 sm:px-2">
          <div
            role="tablist"
            aria-label="মাস অনুযায়ী স্মৃতি"
            className="flex flex-wrap items-center gap-1 rounded-full border border-[#c7933b]/45 bg-[#fff8ed]/90 p-1 shadow-inner"
          >
            {monthGroups.map((group) => {
              const isActive = group.monthEn === activeGroup.monthEn;
              return (
                <button
                  key={group.monthEn}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToIndex(group.firstIndex)}
                  className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b] sm:px-3.5 sm:text-[13px] ${
                    isActive ? 'text-[#fffaf5]' : 'text-[#6c464d] hover:text-[#9e1f2d]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="memoryMonthPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#9e1f2d] to-[#b82839] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{group.monthEn}</span>
                  {group.items.length > 1 && (
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                        isActive
                          ? 'bg-[#fffaf5]/20 text-[#ffe9bd]'
                          : 'bg-[#fce7eb] text-[#9e1f2d]'
                      }`}
                    >
                      {toBengaliDigits(group.items.length)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-sans-bn rounded-full border border-[#c7933b]/40 bg-[#fffaf2] px-3 py-1 text-xs font-bold text-[#8c5a18]">
              {toBengaliDigits(currentIndex + 1)} / {toBengaliDigits(photos.length)}
            </span>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'স্লাইডশো থামান' : 'স্লাইডশো চালান'}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c7933b]/55 bg-[#fffaf2] px-3 py-1 text-xs font-semibold text-[#9e1f2d] shadow-xs transition hover:bg-[#fae9d0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
            >
              {isAutoPlaying ? (
                <>
                  <Pause size={13} weight="fill" />
                  <span className="hidden sm:inline">বিরতি</span>
                </>
              ) : (
                <>
                  <Play size={13} weight="fill" />
                  <span className="hidden sm:inline">চালান</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Modern Story-Style Segmented Progress Bars for the Active Month */}
        <div
          className="relative z-20 mx-1 mb-5 flex items-center gap-1.5 sm:mx-2"
          role="group"
          aria-label={`${activeGroup.monthBn} মাসের ছবি`}
        >
          {activeGroup.items.map((item, segIdx) => {
            const isPast = segIdx < indexInMonth;
            const isCurrent = segIdx === indexInMonth;
            return (
              <button
                key={item.photo.id}
                type="button"
                onClick={() => goToIndex(item.globalIndex)}
                aria-label={`${item.photo.monthLabelEn} ছবি ${toBengaliDigits(segIdx + 1)}`}
                className="group relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-[#e8d2c0]/75 transition-transform hover:scale-y-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
              >
                {isPast && (
                  <span className="block h-full w-full rounded-full bg-gradient-to-r from-[#c7933b] to-[#9e1f2d]" />
                )}
                {isCurrent &&
                  (isTimerActive ? (
                    <motion.span
                      key={`${currentPhoto.id}-${currentIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                      className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-[#c7933b] via-[#e2637d] to-[#9e1f2d]"
                    />
                  ) : (
                    <span className="block h-full w-full rounded-full bg-gradient-to-r from-[#c7933b] to-[#9e1f2d]" />
                  ))}
              </button>
            );
          })}
        </div>

        {/* Left-to-Right Passing Photo Stage */}
        <div
          className="relative overflow-hidden rounded-[1.6rem]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.article
              key={currentPhoto.id}
              custom={direction}
              variants={shouldReduceMotion ? undefined : slideVariants}
              initial={shouldReduceMotion ? { opacity: 0 } : 'enter'}
              animate={shouldReduceMotion ? { opacity: 1 } : 'center'}
              exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
              transition={{
                x: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.45 },
                scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              }}
              className="w-full"
            >
              {/* Modern Framed Photo Showcase with Soft Ambient Backdrop */}
              <div className="relative overflow-hidden rounded-[1.5rem] border-2 border-[#c7933b]/70 bg-gradient-to-br from-[#fdf1e8] via-[#fffaf4] to-[#fbe4e9] shadow-[0_18px_42px_-14px_rgba(132,54,66,0.28)]">
                {/* Ambient blurred backdrop so portrait & landscape photos stay uncropped */}
                <img
                  src={currentPhoto.photoSrc}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3d1e24]/28 via-transparent to-[#fffaf2]/20"
                  aria-hidden="true"
                />

                {/* Top-Left Floating Month Badge */}
                <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#f0cf85]/80 bg-[#fffaf2]/92 px-3.5 py-1 text-xs font-bold text-[#9e1f2d] shadow-md backdrop-blur-md sm:text-sm">
                  <CalendarBlank size={14} weight="duotone" className="text-[#c7933b]" />
                  <span>
                    {currentPhoto.monthLabelBn} • {currentPhoto.monthLabelEn}
                  </span>
                </div>

                {/* Top-Right Photo-within-Month / Heart Badge */}
                <div className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#f0cf85]/70 bg-[#9e1f2d]/90 px-3 py-1 text-[11px] font-semibold text-[#fffaf5] shadow-md backdrop-blur-md">
                  <Heart size={12} weight="fill" className="text-[#f7c8d3]" />
                  {hasMultipleInMonth ? (
                    <span>
                      ছবি {toBengaliDigits(indexInMonth + 1)} /{' '}
                      {toBengaliDigits(activeGroup.items.length)}
                    </span>
                  ) : (
                    <span>অংশিকা</span>
                  )}
                </div>

                {/* Full Uncropped Photo */}
                <div className="relative z-10 flex h-[340px] w-full items-center justify-center p-3 sm:h-[440px] sm:p-5">
                  <img
                    src={currentPhoto.photoSrc}
                    alt={currentPhoto.photoAlt}
                    loading="eager"
                    className="h-full max-w-full rounded-2xl border border-[#f0cf85]/75 object-contain shadow-[0_14px_34px_rgba(61,30,36,0.28)]"
                  />
                </div>
              </div>

              {/* Caption Card Directly Under Every Photo */}
              <div className="gold-plaque card-shimmer relative mt-4 rounded-[1.5rem] px-5 py-5 text-center sm:px-8 sm:py-6">
                <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#c7933b]/45 bg-[#fce7eb]/90 px-3.5 py-0.5 text-xs font-bold text-[#9e1f2d]">
                  <Sparkle size={12} weight="fill" className="text-[#c7933b]" />
                  <span>
                    মাস: {currentPhoto.monthLabelBn} ({currentPhoto.monthLabelEn})
                    {hasMultipleInMonth &&
                      ` • ছবি ${toBengaliDigits(indexInMonth + 1)}/${toBengaliDigits(activeGroup.items.length)}`}
                  </span>
                  <Sparkle size={12} weight="fill" className="text-[#c7933b]" />
                </div>

                <h3 className="font-serif-bn mt-2 text-xl leading-[1.4] font-bold text-[#9e1f2d] sm:text-2xl">
                  {currentPhoto.title}
                </h3>

                <p className="font-serif-bn mx-auto mt-1.5 max-w-2xl text-sm leading-[1.75] text-[#4a2229] sm:text-base">
                  {currentPhoto.caption}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation Controls + Monthly Thumbnail Strip */}
        <div className="relative z-20 mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="আগের ছবি"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c7933b]/70 bg-[#fffaf2] text-[#9e1f2d] shadow-xs transition hover:scale-105 hover:bg-[#fae8d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
            >
              <CaretLeft size={18} weight="bold" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="পরের ছবি"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c7933b]/70 bg-[#fffaf2] text-[#9e1f2d] shadow-xs transition hover:scale-105 hover:bg-[#fae8d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
            >
              <CaretRight size={18} weight="bold" />
            </button>
          </div>

          {/* Active Month Thumbnail Filmstrip (multi-photo) OR Month Quick-Jump Strip */}
          {hasMultipleInMonth ? (
            <div className="flex max-w-full flex-col items-center gap-1.5">
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8c5a18]">
                <Images size={13} weight="duotone" className="text-[#9e1f2d]" />
                <span className="font-sans-bn">
                  {activeGroup.monthBn} মাসের অ্যালবাম ({toBengaliDigits(activeGroup.items.length)}টি ছবি)
                </span>
              </div>
              <div className="flex max-w-full flex-wrap items-center justify-center gap-2">
                {activeGroup.items.map(({ photo, globalIndex }, segIdx) => {
                  const isActive = globalIndex === currentIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => goToIndex(globalIndex)}
                      aria-label={`${photo.monthLabelBn} ছবি ${toBengaliDigits(segIdx + 1)} দেখুন`}
                      className={`relative h-11 w-11 cursor-pointer overflow-hidden rounded-xl border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b] sm:h-12 sm:w-12 ${
                        isActive
                          ? 'scale-105 border-[#9e1f2d] shadow-[0_6px_14px_rgba(158,31,45,0.3)] ring-2 ring-[#c7933b]/50'
                          : 'border-[#c7933b]/40 opacity-75 hover:border-[#c7933b] hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.photoSrc}
                        alt={photo.photoAlt}
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`absolute right-0.5 bottom-0.5 rounded px-1 text-[9px] leading-tight font-bold ${
                          isActive
                            ? 'bg-[#9e1f2d] text-[#fffaf5]'
                            : 'bg-[#3d1e24]/70 text-[#fffaf5]'
                        }`}
                      >
                        {toBengaliDigits(segIdx + 1)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {monthGroups.map((group) => {
                const isActive = group.monthEn === activeGroup.monthEn;
                const leadPhoto = group.items[0].photo;
                return (
                  <button
                    key={group.monthEn}
                    type="button"
                    onClick={() => goToIndex(group.firstIndex)}
                    aria-label={`${group.monthBn} (${group.monthEn}) দেখুন`}
                    className={`group flex cursor-pointer items-center gap-2 rounded-full border p-1 pr-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b] ${
                      isActive
                        ? 'border-[#9e1f2d] bg-gradient-to-r from-[#fff6eb] to-[#fce7eb] shadow-md'
                        : 'border-[#c7933b]/40 bg-[#fffaf2]/80 opacity-80 hover:border-[#c7933b] hover:opacity-100'
                    }`}
                  >
                    <img
                      src={leadPhoto.photoSrc}
                      alt={group.monthEn}
                      className={`h-8 w-8 rounded-full object-cover ring-1 ${
                        isActive ? 'ring-[#9e1f2d]' : 'ring-[#c7933b]/50'
                      }`}
                    />
                    <span
                      className={`font-sans-bn text-xs font-semibold ${
                        isActive ? 'text-[#9e1f2d]' : 'text-[#6c464d]'
                      }`}
                    >
                      {group.monthEn}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-[#8c5a18] sm:flex">
            <LotusFlower size={20} />
            <span className="font-sans-bn">স্মৃতির অ্যালবাম</span>
          </div>
        </div>
      </motion.div>

      <SectionDivider className="mt-14" />
    </section>
  );
};
