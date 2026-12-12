import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CaretLeft,
  CaretRight,
  HandTap,
  Heart,
  Sparkle,
  UsersThree,
} from '@phosphor-icons/react';
import { INVITATION_DATA, type FamilyMember } from '../data/invitationData';
import {
  CornerFlourish,
  FamilyRelationIcon,
  LotusFlower,
  SectionDivider,
} from './TraditionalMotifs';

type FamilyFilter = 'all' | 'paternal' | 'maternal';

const FILTER_OPTIONS: { id: FamilyFilter; label: string }[] = [
  { id: 'all', label: 'সকল পরিজন (৮)' },
  { id: 'paternal', label: 'বাবার পরিবার (৫)' },
  { id: 'maternal', label: 'মামার বাড়ি (৩)' },
];

const FamilyCardButton: React.FC<{
  member: FamilyMember;
  index: number;
  isSelected: boolean;
  loveCount: number;
  reduceMotion: boolean | null;
  onSelect: () => void;
}> = ({ member, index, isSelected, loveCount, reduceMotion, onSelect }) => (
  <motion.li
    layout
    initial={reduceMotion ? false : { opacity: 0, x: member.column === 'left' ? -16 : 16 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{
      duration: 0.5,
      delay: reduceMotion ? 0 : index * 0.06,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={reduceMotion ? undefined : { y: -2, scale: 1.01 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      aria-pressed={isSelected}
      className={`group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b] ${
        isSelected
          ? 'border-[#c7933b] bg-gradient-to-r from-[#fff8ec] via-[#fffdf8] to-[#fcebf0] shadow-[0_10px_24px_-8px_rgba(158,31,45,0.22)] ring-1 ring-[#c7933b]/40'
          : 'border-[#c7933b]/30 bg-[#fffcf8]/88 shadow-[0_4px_14px_-6px_rgba(148,74,80,0.14)] hover:border-[#c7933b]/70 hover:bg-[#fffaf2]'
      }`}
    >
      <motion.div
        animate={
          isSelected && !reduceMotion
            ? { scale: [1, 1.1, 1], rotate: [0, -4, 4, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={{ duration: 0.55 }}
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
          isSelected ? 'bg-[#fce2e8] ring-2 ring-[#c7933b]/50' : 'bg-[#fdf1e9] group-hover:bg-[#fce6ea]'
        }`}
      >
        <FamilyRelationIcon type={member.iconType} />
      </motion.div>

      <div className="min-w-0 flex-1">
        <p className="font-sans-bn text-sm leading-[1.5] text-[#6c464d] sm:text-[15px]">
          <span className="font-bold text-[#9e1f2d]">{member.relation}:</span>{' '}
          <span className="font-serif-bn font-semibold text-[#3d1e24]">
            {member.name}
          </span>
        </p>
      </div>

      {loveCount > 0 ? (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#fce7eb] px-2 py-0.5 text-[11px] font-bold text-[#9e1f2d]">
          <Heart size={12} weight="fill" className="text-[#d64e6b]" />
          <span>{loveCount}</span>
        </span>
      ) : (
        <span
          className={`shrink-0 text-xs transition-opacity ${
            isSelected ? 'text-[#9e1f2d] opacity-100' : 'text-[#c7933b] opacity-0 group-hover:opacity-100'
          }`}
          aria-hidden="true"
        >
          ✦
        </span>
      )}
    </motion.button>
  </motion.li>
);

export const FamilySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const allMembers = INVITATION_DATA.family.members;

  const [activeFilter, setActiveFilter] = useState<FamilyFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(allMembers[0].id);
  const [loveCounts, setLoveCounts] = useState<Record<string, number>>({});
  const [burstKey, setBurstKey] = useState<number>(0);

  const visibleMembers = useMemo(() => {
    if (activeFilter === 'all') return allMembers;
    return allMembers.filter((m) => m.side === activeFilter);
  }, [activeFilter, allMembers]);

  const leftMembers = useMemo(
    () =>
      activeFilter === 'all'
        ? visibleMembers.filter((m) => m.column === 'left')
        : visibleMembers.filter((_, i) => i % 2 === 0),
    [activeFilter, visibleMembers]
  );

  const rightMembers = useMemo(
    () =>
      activeFilter === 'all'
        ? visibleMembers.filter((m) => m.column === 'right')
        : visibleMembers.filter((_, i) => i % 2 === 1),
    [activeFilter, visibleMembers]
  );

  const selectedMember = useMemo(
    () =>
      visibleMembers.find((m) => m.id === selectedId) ??
      visibleMembers[0] ??
      allMembers[0],
    [visibleMembers, selectedId, allMembers]
  );

  const selectedIndex = visibleMembers.findIndex((m) => m.id === selectedMember.id);

  const handleFilterChange = (filter: FamilyFilter) => {
    setActiveFilter(filter);
    const nextList =
      filter === 'all' ? allMembers : allMembers.filter((m) => m.side === filter);
    if (!nextList.some((m) => m.id === selectedId) && nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleStep = (direction: -1 | 1) => {
    if (visibleMembers.length === 0) return;
    const nextIdx =
      (selectedIndex + direction + visibleMembers.length) % visibleMembers.length;
    setSelectedId(visibleMembers[nextIdx].id);
  };

  const handleSendLove = (memberId: string) => {
    setLoveCounts((prev) => ({
      ...prev,
      [memberId]: (prev[memberId] ?? 0) + 1,
    }));
    setBurstKey((prev) => prev + 1);
  };

  return (
    <section
      id="family"
      className="lazy-section relative mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="parchment-card relative rounded-[2rem] px-5 py-9 sm:px-10 sm:py-12"
      >
        <CornerFlourish position="top-left" className="absolute top-2.5 left-2.5 h-11 w-11" />
        <CornerFlourish position="top-right" className="absolute top-2.5 right-2.5 h-11 w-11" />
        <CornerFlourish position="bottom-left" className="absolute bottom-2.5 left-2.5 h-11 w-11" />
        <CornerFlourish position="bottom-right" className="absolute right-2.5 bottom-2.5 h-11 w-11" />

        {/* Section Heading & Interactive Prompt */}
        <div className="mb-6 text-center">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#c7933b]/50 bg-[#fffaf2] px-3.5 py-1 text-xs font-semibold text-[#8c5a18]">
            <UsersThree size={15} weight="duotone" className="text-[#9e1f2d]" />
            <span>অংশিকার স্নেহময় পরিবার</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <LotusFlower size={34} className="shrink-0" />
            <h2 className="font-calligraphy py-1 text-4xl leading-[1.4] text-[#9e1f2d] sm:text-5xl">
              {INVITATION_DATA.family.heading}
            </h2>
            <LotusFlower size={34} className="shrink-0" />
          </div>

          <p className="font-sans-bn mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#7b4f56] sm:text-sm">
            <HandTap size={15} weight="duotone" className="text-[#c7933b]" />
            <span>যেকোনো নামের ওপর স্পর্শ করে বিশেষ বার্তা দেখুন ও ভালোবাসা জানান</span>
          </p>
        </div>

        {/* Interactive Family Filter Pills */}
        <div
          role="tablist"
          aria-label="পরিবারের বিভাগ"
          className="mx-auto mb-7 flex w-fit flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#c7933b]/45 bg-[#fff8ed]/90 p-1.5 shadow-inner"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(opt.id)}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b] sm:px-4 sm:text-sm ${
                  isActive ? 'text-[#fffaf5]' : 'text-[#6c464d] hover:text-[#9e1f2d]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="familyFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#9e1f2d] to-[#b82839] shadow-sm"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Two Responsive Interactive Columns */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <ul className="space-y-3">
            {leftMembers.map((member, idx) => (
              <FamilyCardButton
                key={member.id}
                member={member}
                index={idx}
                isSelected={member.id === selectedMember.id}
                loveCount={loveCounts[member.id] ?? 0}
                reduceMotion={shouldReduceMotion}
                onSelect={() => setSelectedId(member.id)}
              />
            ))}
          </ul>

          <ul className="space-y-3">
            {rightMembers.map((member, idx) => (
              <FamilyCardButton
                key={member.id}
                member={member}
                index={idx}
                isSelected={member.id === selectedMember.id}
                loveCount={loveCounts[member.id] ?? 0}
                reduceMotion={shouldReduceMotion}
                onSelect={() => setSelectedId(member.id)}
              />
            ))}
          </ul>
        </div>

        {/* Interactive Family Spotlight & Blessing Card */}
        <div className="mt-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedMember.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="gold-plaque relative overflow-hidden rounded-[1.5rem] px-5 py-5 sm:px-7 sm:py-6"
            >
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                {/* Large Medallion Icon */}
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#c7933b] bg-[#fffaf2] shadow-sm">
                  <div className="scale-125">
                    <FamilyRelationIcon type={selectedMember.iconType} />
                  </div>
                </div>

                {/* Member Spotlight Content */}
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fce7eb] px-3 py-0.5 text-xs font-bold text-[#9e1f2d]">
                    <Sparkle size={12} weight="fill" className="text-[#c7933b]" />
                    <span>{selectedMember.relation}</span>
                  </div>

                  <h3 className="font-serif-bn mt-1 text-xl leading-[1.4] font-bold text-[#3d1e24] sm:text-2xl">
                    {selectedMember.name}
                  </h3>

                  <p className="font-serif-bn mt-1 text-sm leading-[1.65] text-[#5d393f] sm:text-[15px]">
                    {selectedMember.blessingNote}
                  </p>
                </div>

                {/* Interactive Love Reaction + Prev/Next Controls */}
                <div className="flex shrink-0 flex-col items-center gap-2.5 sm:items-end">
                  <div className="relative">
                    {/* Floating heart burst when clicked */}
                    <AnimatePresence>
                      {burstKey > 0 && !shouldReduceMotion && (
                        <motion.span
                          key={`${selectedMember.id}-${burstKey}`}
                          initial={{ opacity: 1, y: 0, scale: 0.8 }}
                          animate={{ opacity: 0, y: -28, scale: 1.35 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.65, ease: 'easeOut' }}
                          className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 text-[#d64e6b]"
                          aria-hidden="true"
                        >
                          <Heart size={18} weight="fill" />
                        </motion.span>
                      )}
                    </AnimatePresence>

                    <motion.button
                      type="button"
                      onClick={() => handleSendLove(selectedMember.id)}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#f0cf85] bg-gradient-to-r from-[#9e1f2d] to-[#b82839] px-4 py-2 text-xs font-semibold text-[#fffaf5] shadow-sm transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
                    >
                      <Heart size={15} weight="fill" className="text-[#ffd2dd]" />
                      <span>ভালোবাসা জানান</span>
                      {(loveCounts[selectedMember.id] ?? 0) > 0 && (
                        <span className="rounded-full bg-[#fffaf5]/20 px-1.5 py-0.5 text-[11px] font-bold">
                          {loveCounts[selectedMember.id]}
                        </span>
                      )}
                    </motion.button>
                  </div>

                  {/* Step through family members */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="পূর্ববর্তী সদস্য"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#c7933b]/55 bg-[#fffaf2] text-[#7d4916] transition hover:bg-[#fae8d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
                    >
                      <CaretLeft size={15} weight="bold" />
                    </button>
                    <span className="font-sans-bn text-xs font-semibold text-[#7b4f56]">
                      {selectedIndex + 1} / {visibleMembers.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="পরবর্তী সদস্য"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#c7933b]/55 bg-[#fffaf2] text-[#7d4916] transition hover:bg-[#fae8d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
                    >
                      <CaretRight size={15} weight="bold" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <SectionDivider className="mt-14" />
    </section>
  );
};
