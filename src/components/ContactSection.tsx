import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Heart,
  PhoneCall,
  ShareNetwork,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  BrassDiya,
  CornerFlourish,
  FestiveBalloon,
  FestiveLlama,
  LotusFlower,
} from './TraditionalMotifs';

export const ContactSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleShareWhatsApp = () => {
    const shareUrl = window.location.href;
    const shareMessage = `শুভ অন্নপ্রাশন — আমাদের ছোট্ট রাজকন্যা অংশিকার অন্নপ্রাশন ও প্রীতিভোজ অনুষ্ঠানে আপনাকে জানাই সাদর আমন্ত্রণ।\n\nআমন্ত্রণপত্র দেখুন: ${shareUrl}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer
      id="contact"
      className="lazy-section relative mx-auto w-full max-w-4xl px-4 pt-8 pb-20 sm:px-6 sm:pb-24"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="gold-plaque relative overflow-hidden rounded-[2rem] px-5 py-10 text-center sm:px-10 sm:py-12"
      >
        <CornerFlourish position="top-left" className="absolute top-2.5 left-2.5 h-11 w-11" />
        <CornerFlourish position="top-right" className="absolute top-2.5 right-2.5 h-11 w-11" />

        {/* Heading */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <LotusFlower size={32} />
          <h2 className="font-calligraphy py-1 text-4xl leading-[1.4] text-[#9e1f2d] sm:text-5xl">
            {INVITATION_DATA.contact.heading}
          </h2>
          <LotusFlower size={32} />
        </div>

        {/* Contact Phone Cards */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
          {INVITATION_DATA.contact.phones.map((contact) => (
            <div
              key={contact.id}
              className="rounded-2xl border border-[#c7933b]/50 bg-[#fffcf7]/95 p-5 shadow-sm"
            >
              <p className="font-sans-bn text-xs font-semibold text-[#7b4f56]">
                {contact.label}
              </p>
              <p className="mt-1.5 font-sans text-2xl font-extrabold tracking-wider text-[#9e1f2d] sm:text-[26px]">
                {contact.phoneDisplay}
              </p>

              <div className="mt-4 flex items-center justify-center gap-2.5">
                <a
                  href={contact.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9e1f2d] px-4 py-2.5 text-sm font-semibold text-[#fffaf5] shadow-xs transition hover:bg-[#821824] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
                >
                  <PhoneCall size={17} weight="fill" />
                  <span>কল করুন</span>
                </a>

                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1d7a47] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#166238] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
                >
                  <WhatsappLogo size={18} weight="fill" />
                  <span>হোয়াটসঅ্যাপ</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Share Invitation Link on WhatsApp */}
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c7933b]/70 bg-[#fff8ec] px-5 py-2.5 text-sm font-semibold text-[#7d4916] shadow-xs transition hover:bg-[#fae9d0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
          >
            <ShareNetwork size={17} weight="bold" />
            <span>হোয়াটসঅ্যাপে আমন্ত্রণ শেয়ার করুন</span>
          </button>
        </div>

        {/* Closing Messages */}
        <div className="mt-9 space-y-3 border-t border-[#c7933b]/35 pt-7">
          <p className="font-serif-bn text-lg leading-[1.65] font-bold text-[#3d1e24] sm:text-xl">
            {INVITATION_DATA.contact.closingInvitation}
          </p>

          <p className="font-serif-bn inline-flex flex-wrap items-center justify-center gap-2 text-base leading-[1.65] font-semibold text-[#9e1f2d] sm:text-lg">
            <Heart size={18} weight="fill" className="text-[#d64e6b]" />
            <span>{INVITATION_DATA.contact.closingBlessing}</span>
            <Heart size={18} weight="fill" className="text-[#d64e6b]" />
          </p>
        </div>

        {/* Bottom Traditional Diyas, Balloons & Llamas */}
        <div
          className="mt-8 flex items-end justify-between gap-2 px-1 pt-2 sm:px-6"
          aria-hidden="true"
        >
          <div className="flex items-end gap-1.5">
            <BrassDiya size={42} />
            <FestiveLlama size={52} className="hidden sm:block" />
          </div>

          <div className="flex items-center gap-2">
            <FestiveBalloon variant="pink" size={34} />
            <LotusFlower size={38} />
            <FestiveBalloon variant="gold" size={34} />
          </div>

          <div className="flex items-end gap-1.5">
            <FestiveLlama flip size={52} className="hidden sm:block" />
            <BrassDiya size={42} />
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
