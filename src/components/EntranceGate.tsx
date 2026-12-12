import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DoorOpen, Sparkle } from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  AlponaMandala,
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

interface EntranceGateProps {
  isOpen: boolean;
  onOpenGate: () => void;
}

export const EntranceGate: React.FC<EntranceGateProps> = ({ isOpen, onOpenGate }) => {
  const shouldReduceMotion = useReducedMotion();
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleOpen = () => {
    if (isUnlocking || isOpen) return;
    setIsUnlocking(true);
    window.setTimeout(
      () => {
        onOpenGate();
      },
      shouldReduceMotion ? 50 : 320
    );
  };

  return (
    <AnimatePresence
      onExitComplete={() => {
        setIsUnlocking(false);
      }}
    >
      {!isOpen && (
        <motion.div
          key="royal-entrance-gate"
          role="dialog"
          aria-modal="true"
          aria-label="শুভ অন্নপ্রাশন প্রবেশ দ্বার"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: shouldReduceMotion ? 0.25 : 0.9,
              delay: shouldReduceMotion ? 0 : 0.3,
            },
          }}
          className="fixed inset-0 z-[60] overflow-hidden"
        >
          {/* LAYER 1: Full-Screen Carved Double Doors (Left + Right meeting at 50%) */}
          <div
            className="absolute inset-0 flex"
            style={{ perspective: '1600px' }}
          >
            {/* Left Carved Palace Door */}
            <motion.div
              initial={{ x: 0, rotateY: 0 }}
              animate={
                isUnlocking && !shouldReduceMotion
                  ? { x: '-103%', rotateY: 16 }
                  : { x: 0, rotateY: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : {
                      x: '-106%',
                      rotateY: 20,
                      transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="gate-door-surface relative h-full w-1/2 flex-1 min-w-0 overflow-hidden border-r-[3px] border-[#c7933b]"
            >
              <div className="stardust-overlay absolute inset-0 opacity-85" aria-hidden="true" />

              {/* Left Royal Golden Pillar Trim */}
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-[#9e1f2d] via-[#c7933b] to-[#f0cf85]/80 sm:w-5"
                aria-hidden="true"
              />

              {/* Outer carved archway panel */}
              <div
                className="pointer-events-none absolute inset-y-5 right-2.5 left-4 rounded-tl-[3rem] rounded-bl-2xl border-2 border-[#c7933b]/75 shadow-[inset_0_0_28px_rgba(199,147,59,0.2)] sm:inset-y-8 sm:right-4 sm:left-8 sm:rounded-tl-[6rem]"
                aria-hidden="true"
              >
                <div className="absolute inset-2 rounded-tl-[2.5rem] rounded-bl-xl border border-dashed border-[#9e1f2d]/35 sm:inset-3 sm:rounded-tl-[5.2rem]" />
              </div>

              {/* Left Cascading Floral Bouquet with gentle breathing sway */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: [0, 2, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top left' }}
                className="pointer-events-none absolute top-10 left-2 sm:top-14 sm:left-5"
              >
                <FloralCornerBouquet
                  side="left"
                  className="h-28 w-28 opacity-90 sm:h-44 sm:w-44"
                />
              </motion.div>

              {/* Swaying Hanging Flower Garlands along left door */}
              <div
                className="animate-string pointer-events-none absolute top-12 left-20 hidden sm:block lg:left-32"
                style={{ '--sway-duration': '4.6s' } as React.CSSProperties}
              >
                <HangingFlowerString length="short" />
              </div>
              <div
                className="animate-string pointer-events-none absolute top-14 left-44 hidden lg:block"
                style={{ '--sway-duration': '5.2s', '--sway-delay': '0.8s' } as React.CSSProperties}
              >
                <HangingFlowerString length="tall" />
              </div>

              {/* Left Half of Center Alpona Lotus Mandala */}
              <AlponaMandala
                side="left"
                className="pointer-events-none absolute top-1/2 right-0 h-[340px] w-[170px] -translate-y-1/2 sm:h-[540px] sm:w-[270px]"
              />

              {/* Brass Lotus Door Knocker near center seam */}
              <div
                className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 flex-col items-center gap-2 sm:flex"
                aria-hidden="true"
              >
                <span className="h-10 w-3 rounded-full border-2 border-[#96661c] bg-gradient-to-b from-[#f0cf85] to-[#c7933b] shadow-md" />
              </div>

              <CornerFlourish position="bottom-left" className="absolute bottom-3 left-4 h-10 w-10 sm:bottom-5 sm:left-7 sm:h-16 sm:w-16" />

              {/* Left Floating Balloons */}
              <div
                className="animate-bob pointer-events-none absolute top-28 left-4 hidden sm:block lg:left-14"
                style={{ '--bob-duration': '5s' } as React.CSSProperties}
              >
                <FestiveBalloon variant="pink" size={68} />
              </div>

              {/* Rising golden diya sparks */}
              {!shouldReduceMotion && (
                <div className="pointer-events-none absolute bottom-12 left-8 flex gap-3 sm:left-16" aria-hidden="true">
                  <span
                    className="animate-ember h-2 w-2 rounded-full bg-[#ffd166]"
                    style={{ '--ember-duration': '4.5s', '--ember-drift': '12px' } as React.CSSProperties}
                  />
                  <span
                    className="animate-ember h-1.5 w-1.5 rounded-full bg-[#f49d2a]"
                    style={{ '--ember-duration': '5.5s', '--ember-delay': '1.2s', '--ember-drift': '-10px' } as React.CSSProperties}
                  />
                </div>
              )}

              {/* Bottom Left Brass Diya, Marigold & Festive Llama */}
              <div className="pointer-events-none absolute bottom-4 left-5 flex items-end gap-2 sm:bottom-7 sm:left-12 sm:gap-4">
                <BrassDiya size={38} className="sm:h-[56px] sm:w-[56px]" />
                <motion.div
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="hidden sm:block"
                >
                  <MarigoldFlower size={34} />
                </motion.div>
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden md:block"
                >
                  <FestiveLlama size={68} />
                </motion.div>
              </div>
            </motion.div>

            {/* Right Carved Palace Door */}
            <motion.div
              initial={{ x: 0, rotateY: 0 }}
              animate={
                isUnlocking && !shouldReduceMotion
                  ? { x: '103%', rotateY: -16 }
                  : { x: 0, rotateY: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : {
                      x: '106%',
                      rotateY: -20,
                      transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'right center' }}
              className="gate-door-surface relative h-full w-1/2 flex-1 min-w-0 overflow-hidden border-l-[3px] border-[#c7933b]"
            >
              <div className="stardust-overlay absolute inset-0 opacity-85" aria-hidden="true" />

              {/* Right Royal Golden Pillar Trim */}
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-[#9e1f2d] via-[#c7933b] to-[#f0cf85]/80 sm:w-5"
                aria-hidden="true"
              />

              {/* Outer carved archway panel */}
              <div
                className="pointer-events-none absolute inset-y-5 right-4 left-2.5 rounded-tr-[3rem] rounded-br-2xl border-2 border-[#c7933b]/75 shadow-[inset_0_0_28px_rgba(199,147,59,0.2)] sm:inset-y-8 sm:right-8 sm:left-4 sm:rounded-tr-[6rem]"
                aria-hidden="true"
              >
                <div className="absolute inset-2 rounded-tr-[2.5rem] rounded-br-xl border border-dashed border-[#9e1f2d]/35 sm:inset-3 sm:rounded-tr-[5.2rem]" />
              </div>

              {/* Right Cascading Floral Bouquet with gentle breathing sway */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: [0, -2, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top right' }}
                className="pointer-events-none absolute top-10 right-2 sm:top-14 sm:right-5"
              >
                <FloralCornerBouquet
                  side="right"
                  className="h-28 w-28 opacity-90 sm:h-44 sm:w-44"
                />
              </motion.div>

              {/* Swaying Hanging Flower Garlands along right door */}
              <div
                className="animate-string pointer-events-none absolute top-12 right-20 hidden sm:block lg:right-32"
                style={{ '--sway-duration': '4.9s', '--sway-delay': '0.4s' } as React.CSSProperties}
              >
                <HangingFlowerString length="short" />
              </div>
              <div
                className="animate-string pointer-events-none absolute top-14 right-44 hidden lg:block"
                style={{ '--sway-duration': '5.4s', '--sway-delay': '1.1s' } as React.CSSProperties}
              >
                <HangingFlowerString length="tall" />
              </div>

              {/* Right Half of Center Alpona Lotus Mandala */}
              <AlponaMandala
                side="right"
                className="pointer-events-none absolute top-1/2 left-0 h-[340px] w-[170px] -translate-y-1/2 sm:h-[540px] sm:w-[270px]"
              />

              {/* Brass Lotus Door Knocker near center seam */}
              <div
                className="pointer-events-none absolute top-1/2 left-3 hidden -translate-y-1/2 flex-col items-center gap-2 sm:flex"
                aria-hidden="true"
              >
                <span className="h-10 w-3 rounded-full border-2 border-[#96661c] bg-gradient-to-b from-[#f0cf85] to-[#c7933b] shadow-md" />
              </div>

              <CornerFlourish position="bottom-right" className="absolute right-4 bottom-3 h-10 w-10 sm:right-7 sm:bottom-5 sm:h-16 sm:w-16" />

              {/* Right Floating Balloons */}
              <div
                className="animate-bob pointer-events-none absolute top-28 right-4 hidden sm:block lg:right-14"
                style={{ '--bob-duration': '5.5s', '--bob-delay': '0.3s' } as React.CSSProperties}
              >
                <FestiveBalloon variant="gold" size={68} />
              </div>

              {/* Rising golden diya sparks */}
              {!shouldReduceMotion && (
                <div className="pointer-events-none absolute right-8 bottom-12 flex gap-3 sm:right-16" aria-hidden="true">
                  <span
                    className="animate-ember h-2 w-2 rounded-full bg-[#ffd166]"
                    style={{ '--ember-duration': '4.8s', '--ember-delay': '0.5s', '--ember-drift': '-12px' } as React.CSSProperties}
                  />
                  <span
                    className="animate-ember h-1.5 w-1.5 rounded-full bg-[#f49d2a]"
                    style={{ '--ember-duration': '5.8s', '--ember-delay': '1.7s', '--ember-drift': '10px' } as React.CSSProperties}
                  />
                </div>
              )}

              {/* Bottom Right Brass Diya, Marigold & Festive Llama */}
              <div className="pointer-events-none absolute right-5 bottom-4 flex items-end gap-2 sm:right-12 sm:bottom-7 sm:gap-4">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 3.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden md:block"
                >
                  <FestiveLlama flip size={68} />
                </motion.div>
                <motion.div
                  animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="hidden sm:block"
                >
                  <MarigoldFlower size={34} />
                </motion.div>
                <BrassDiya size={38} className="sm:h-[56px] sm:w-[56px]" />
              </div>
            </motion.div>
          </div>

          {/* LAYER 2: Top Swaying Marigold & Mango-Leaf Toran Garland */}
          <motion.div
            exit={{ y: -90, opacity: 0, transition: { duration: 0.55 } }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20"
          >
            <ToranGarland />
          </motion.div>

          {/* LAYER 3: Centered Ceremonial Gate Crest & Interactive Seal */}
          <div className="pointer-events-none relative z-30 flex h-full w-full items-center justify-center px-3 py-12 sm:px-6">
            {/* Rotating Golden Mandala Ring behind the center plaque */}
            {!shouldReduceMotion && (
              <AlponaWatermark
                size={540}
                className="animate-halo-slow pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-40"
              />
            )}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 18 }}
              animate={
                isUnlocking
                  ? { scale: 1.07, opacity: 0, transition: { duration: 0.4 } }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.35 } }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative w-full max-w-[min(480px,calc(100vw-1.75rem))]"
            >
              {/* Floating Butterflies around the Gate Seal */}
              {!shouldReduceMotion && (
                <>
                  <FestiveButterfly
                    size={32}
                    className="pointer-events-none absolute -top-4 left-2 z-30 sm:-left-6"
                  />
                  <FestiveButterfly
                    size={28}
                    className="pointer-events-none absolute right-2 -bottom-4 z-30 sm:-right-6"
                  />
                </>
              )}

              {/* Crown of Llamas, Conches & Lotus seated atop the Gate Crest */}
              <div className="-mb-3.5 flex items-end justify-center gap-2 sm:gap-3.5" aria-hidden="true">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <FestiveLlama size={44} className="sm:h-[58px] sm:w-[58px]" />
                </motion.div>
                <div className="flex items-center gap-1.5">
                  <ConchShellMotif size={26} className="hidden sm:block" />
                  <MarigoldFlower size={22} />
                  <LotusFlower size={54} animateBloom />
                  <MarigoldFlower size={22} />
                  <ConchShellMotif flip size={26} className="hidden sm:block" />
                </div>
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 2.6, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <FestiveLlama flip size={44} className="sm:h-[58px] sm:w-[58px]" />
                </motion.div>
              </div>

              <div className="gold-plaque card-shimmer relative rounded-[2rem] px-5 pt-6 pb-7 text-center shadow-[0_24px_64px_rgba(92,24,34,0.32)] sm:rounded-[2.2rem] sm:px-9 sm:pt-8 sm:pb-10">
                <CornerFlourish position="top-left" className="absolute top-2 left-2 h-8 w-8 sm:h-11 sm:w-11" />
                <CornerFlourish position="top-right" className="absolute top-2 right-2 h-8 w-8 sm:h-11 sm:w-11" />
                <CornerFlourish position="bottom-left" className="absolute bottom-2 left-2 h-8 w-8 sm:h-11 sm:w-11" />
                <CornerFlourish position="bottom-right" className="absolute right-2 bottom-2 h-8 w-8 sm:h-11 sm:w-11" />

                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#c7933b]/55 bg-[#fffaf2] px-3.5 py-1 text-xs font-semibold text-[#9e1f2d]">
                  <Sparkle size={13} weight="fill" className="text-[#c7933b]" />
                  <span>সাদর আমন্ত্রণ দ্বার</span>
                  <Sparkle size={13} weight="fill" className="text-[#c7933b]" />
                </div>

                <h1 className="font-calligraphy py-1.5 text-[34px] leading-[1.38] text-[#9e1f2d] drop-shadow-[0_2px_6px_rgba(199,147,59,0.28)] sm:text-5xl">
                  {INVITATION_DATA.hero.heading}
                </h1>

                <p className="font-serif-bn mx-auto mt-1.5 max-w-md text-[14.5px] leading-[1.7] font-semibold text-[#4b232a] sm:text-lg">
                  {INVITATION_DATA.hero.subGreeting}
                </p>

                {/* Interactive Seal / Gate-Open CTA with Pulsing Aura */}
                <div className="relative mt-6 flex flex-col items-center gap-2.5">
                  <div className="relative inline-flex items-center justify-center">
                    {!shouldReduceMotion && (
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#c7933b]"
                        animate={{ scale: [1, 1.18], opacity: [0.75, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                      />
                    )}
                    <motion.button
                      type="button"
                      onClick={handleOpen}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                      className="card-shimmer group relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#f0cf85] bg-gradient-to-r from-[#9e1f2d] via-[#b72839] to-[#9e1f2d] px-5 py-3 text-sm font-bold text-[#fffaf5] shadow-[0_14px_30px_-6px_rgba(158,31,45,0.5)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#c7933b]/70 sm:gap-3 sm:px-8 sm:py-4 sm:text-lg"
                    >
                      <DoorOpen size={20} weight="duotone" className="shrink-0 text-[#f0cf85] sm:h-[22px] sm:w-[22px]" />
                      <span>{INVITATION_DATA.hero.ctaLabel}</span>
                    </motion.button>
                  </div>

                  <span className="font-sans-bn text-[11.5px] font-medium text-[#7b4f56] sm:text-xs">
                    আমন্ত্রণ ও সুর উপভোগ করতে বোতামটি স্পর্শ করুন
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
