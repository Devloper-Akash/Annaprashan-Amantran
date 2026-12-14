import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const SECTIONS = [
  { id: 'hero', label: 'শুভ সূচনা' },
  { id: 'baby-intro', label: 'অংশিকা' },
  { id: 'memories', label: 'মধুর স্মৃতি' },
  { id: 'family', label: 'আমার পরিচয়' },
  { id: 'schedule', label: 'অনুষ্ঠান সূচি' },
  { id: 'venue', label: 'ঠিকানা' },
  { id: 'contact', label: 'যোগাযোগ' },
] as const;

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = SECTIONS.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top golden-crimson scroll progress ribbon */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-1.5 bg-[#f4dfd8]/70 backdrop-blur-xs"
        aria-hidden="true"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#c7933b] via-[#e2637d] to-[#9e1f2d]"
          style={{ scaleX }}
        />
      </div>

      {/* Compact section progress badge on mobile/tablet bottom-left */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-[#c7933b]/50 bg-[#fffaf5]/90 px-3 py-1.5 text-xs font-medium text-[#6c464d] shadow-md backdrop-blur-md lg:hidden">
        <span className="inline-block h-2 w-2 rounded-full bg-[#9e1f2d]" />
        <span>
          {activeIndex + 1}/{SECTIONS.length} · {SECTIONS[activeIndex].label}
        </span>
      </div>

      {/* Desktop right-side vertical section navigation dots */}
      <nav
        aria-label="অনুষ্ঠান বিভাগ"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:flex"
      >
        {SECTIONS.map((section, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => handleJump(section.id)}
              className="group flex items-center gap-2.5 rounded-full py-1 pl-2 pr-1 text-right transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
              aria-label={section.label}
              aria-current={isActive ? 'location' : undefined}
            >
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#9e1f2d] text-[#fffaf5] opacity-100 shadow-sm'
                    : 'bg-[#fffaf5]/90 text-[#6c464d] opacity-0 shadow-xs group-hover:opacity-100'
                }`}
              >
                {section.label}
              </span>
              <span
                className={`block rounded-full border transition-all ${
                  isActive
                    ? 'h-3.5 w-3.5 border-[#9e1f2d] bg-[#c7933b] shadow-sm'
                    : 'h-2.5 w-2.5 border-[#c7933b]/70 bg-[#fffaf5]/90 group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
};
