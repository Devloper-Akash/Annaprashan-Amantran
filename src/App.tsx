import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DoorOpen } from '@phosphor-icons/react';
import { EntranceGate } from './components/EntranceGate';
import { FloatingPetals } from './components/FloatingPetals';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { AudioPlayer } from './components/AudioPlayer';
import { HeroSection } from './components/HeroSection';
import { BabyIntroSection } from './components/BabyIntroSection';
import { PhotoJourneySection } from './components/PhotoJourneySection';
import { FamilySection } from './components/FamilySection';
import { ScheduleSection } from './components/ScheduleSection';
import { VenueSection } from './components/VenueSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  const [isGateOpened, setIsGateOpened] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('preview') === 'card';
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Prevent background scrolling while the entrance gate is closed
  useEffect(() => {
    document.documentElement.style.overflow = isGateOpened ? '' : 'hidden';
    document.body.style.overflow = isGateOpened ? '' : 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isGateOpened]);

  const handleOpenGate = () => {
    setIsGateOpened(true);
    setIsPlaying(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayGate = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsGateOpened(false);
  };

  const handleExploreInvitation = () => {
    if (!isPlaying) {
      setIsPlaying(true);
    }

    const nextSection = document.getElementById('baby-intro');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full selection:bg-[#f7c8d3] selection:text-[#3d1e24]">
        <EntranceGate isOpen={isGateOpened} onOpenGate={handleOpenGate} />

        {isGateOpened && <ScrollProgressBar />}
        <FloatingPetals />

        {isGateOpened && (
          <button
            type="button"
            onClick={handleReplayGate}
            className="fixed top-4 left-4 z-50 flex h-10 items-center gap-1.5 rounded-full border border-[#c7933b]/65 bg-[#fffaf5]/92 px-3.5 text-xs font-semibold text-[#9e1f2d] shadow-md backdrop-blur-md transition hover:bg-[#fae8d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
            title="প্রবেশ দ্বার পুনরায় দেখুন"
            aria-label="প্রবেশ দ্বার পুনরায় দেখুন"
          >
            <DoorOpen size={16} weight="duotone" />
            <span className="hidden sm:inline">প্রবেশ দ্বার</span>
          </button>
        )}

        <AudioPlayer
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
          onToggleMute={() => setIsMuted((prev) => !prev)}
        />

        <main className="relative z-20">
          <HeroSection
            isGateOpened={isGateOpened}
            onExploreClick={handleExploreInvitation}
          />
          <BabyIntroSection />
          <PhotoJourneySection />
          <FamilySection />
          <ScheduleSection />
          <VenueSection />
        </main>

        <div className="relative z-20">
          <ContactSection />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
