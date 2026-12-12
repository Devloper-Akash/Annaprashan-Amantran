import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ForkKnife, NotePencil } from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  FoodPlateIllustration,
  MarigoldFlower,
  SectionDivider,
} from './TraditionalMotifs';

export const FoodSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="food"
      className="lazy-section relative mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* Section Heading */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="mb-10 text-center"
      >
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#c7933b]/50 bg-[#fffaf2] px-4 py-1 text-xs font-semibold text-[#8c5a18]">
          <ForkKnife size={15} weight="duotone" className="text-[#9e1f2d]" />
          <span>ভোজের তালিকা</span>
        </div>

        <div className="flex items-center justify-center gap-3">
          <MarigoldFlower size={30} />
          <h2 className="font-calligraphy py-1 text-4xl leading-[1.4] text-[#9e1f2d] sm:text-5xl">
            {INVITATION_DATA.food.heading}
          </h2>
          <MarigoldFlower size={30} />
        </div>

        <p className="font-sans-bn mx-auto mt-2 max-w-xl text-sm leading-[1.7] text-[#6c464d] sm:text-base">
          {INVITATION_DATA.food.notice}
        </p>
      </motion.div>

      {/* 5 Separate Food & Drink Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {INVITATION_DATA.food.categories.map((category, idx) => (
          <motion.article
            key={category.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: shouldReduceMotion ? 0 : idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="parchment-card card-shimmer group relative flex flex-col rounded-[1.75rem] p-6"
          >
            {/* Traditional Decorative Plate Header */}
            <div className="flex items-center gap-4 border-b border-[#c7933b]/30 pb-4">
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: [0, 3, -3, 0] }}
                transition={{ duration: 6 + idx, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={shouldReduceMotion ? undefined : { rotate: 10, scale: 1.07 }}
                className="shrink-0"
              >
                <FoodPlateIllustration variant={category.plateVariant} />
              </motion.div>
              <div>
                <h3 className="font-serif-bn text-xl leading-[1.4] font-bold text-[#9e1f2d]">
                  {category.title}
                </h3>
                <p className="font-sans-bn text-xs font-medium text-[#7b4f56]">
                  {category.subtitle}
                </p>
              </div>
            </div>

            {/* Editable Placeholder Menu Items */}
            <ul className="mt-4 flex-1 space-y-2.5">
              {category.items.map((item, itemIdx) => (
                <li
                  key={itemIdx}
                  className="flex items-start gap-2.5 rounded-xl border border-dashed border-[#c7933b]/40 bg-[#fffdf9]/85 px-3.5 py-2.5 text-sm leading-[1.6] text-[#5d393f]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7933b]"
                    aria-hidden="true"
                  />
                  <span className="font-sans-bn">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-end gap-1.5 text-[11px] font-medium text-[#8c5a18]/80">
              <NotePencil size={13} weight="duotone" />
              <span>সহজেই পরিবর্তনযোগ্য</span>
            </div>
          </motion.article>
        ))}
      </div>

      <SectionDivider className="mt-14" />
    </section>
  );
};
