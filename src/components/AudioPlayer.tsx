import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  MusicNotes,
  Pause,
  Play,
  SpeakerHigh,
  SpeakerSlash,
} from '@phosphor-icons/react';
import { INVITATION_DATA } from '../data/invitationData';
import { AuspiciousMelodyPlayer } from '../utils/auspiciousAudio';

interface AudioPlayerProps {
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) => {
  const synthRef = useRef<AuspiciousMelodyPlayer | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const hasCustomAudio = INVITATION_DATA.music.customAudioUrl.trim().length > 0;

  // Initialize / clean up audio engine
  useEffect(() => {
    if (hasCustomAudio) {
      const audio = new Audio(INVITATION_DATA.music.customAudioUrl);
      audio.loop = true;
      audio.volume = 0.55;
      audioElRef.current = audio;
      return () => {
        audio.pause();
        audioElRef.current = null;
      };
    }

    const synth = new AuspiciousMelodyPlayer();
    synthRef.current = synth;
    return () => {
      synth.dispose();
      synthRef.current = null;
    };
  }, [hasCustomAudio]);

  // Sync play/pause state
  useEffect(() => {
    if (hasCustomAudio && audioElRef.current) {
      if (isPlaying) {
        void audioElRef.current.play().catch(() => {
          // Browser blocked playback before user gesture
        });
      } else {
        audioElRef.current.pause();
      }
      return;
    }

    if (synthRef.current) {
      if (isPlaying) {
        synthRef.current.start();
      } else {
        synthRef.current.pause();
      }
    }
  }, [isPlaying, hasCustomAudio]);

  // Sync mute/unmute state
  useEffect(() => {
    if (hasCustomAudio && audioElRef.current) {
      audioElRef.current.muted = isMuted;
      return;
    }
    if (synthRef.current) {
      synthRef.current.setMuted(isMuted);
    }
  }, [isMuted, hasCustomAudio]);

  return (
    <div
      className="fixed top-4 right-4 z-50 flex items-center gap-1.5 rounded-full border border-[#c7933b]/65 bg-[#fffaf5]/92 p-1.5 shadow-lg backdrop-blur-md"
      role="region"
      aria-label="পটভূমি সংগীত নিয়ন্ত্রণ"
    >
      {/* Animated music icon */}
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#fce3e8] to-[#f9dfb4] text-[#9e1f2d]">
        <motion.div
          animate={
            isPlaying && !isMuted
              ? { rotate: [0, -10, 10, 0], scale: [1, 1.08, 1] }
              : { rotate: 0, scale: 1 }
          }
          transition={
            isPlaying && !isMuted
              ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
        >
          <MusicNotes size={18} weight="duotone" />
        </motion.div>
      </div>

      {/* Equalizer indicator on larger screens */}
      {isPlaying && !isMuted && (
        <div className="hidden items-end gap-0.5 px-1 sm:flex" aria-hidden="true">
          {[0, 1, 2].map((bar) => (
            <motion.span
              key={bar}
              className="w-0.5 rounded-full bg-[#c7933b]"
              animate={{ height: ['6px', '15px', '8px', '14px', '6px'] }}
              transition={{
                duration: 1.1 + bar * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Play / Pause Button */}
      <button
        type="button"
        onClick={onTogglePlay}
        className="flex h-9 items-center gap-1.5 rounded-full bg-[#9e1f2d] px-3 text-xs font-semibold text-[#fffaf5] transition hover:bg-[#821824] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
        aria-label={isPlaying ? 'সংগীত বিরতি দিন' : 'সংগীত চালু করুন'}
        title={
          hasCustomAudio
            ? INVITATION_DATA.music.customTitle
            : INVITATION_DATA.music.placeholderTitle
        }
      >
        {isPlaying ? (
          <>
            <Pause size={15} weight="fill" />
            <span className="hidden sm:inline">বিরতি</span>
          </>
        ) : (
          <>
            <Play size={15} weight="fill" />
            <span className="hidden sm:inline">সুর চালান</span>
          </>
        )}
      </button>

      {/* Mute / Unmute Button */}
      <button
        type="button"
        onClick={onToggleMute}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c7933b]/45 bg-[#fff6ed] text-[#7c4d21] transition hover:bg-[#fae8d4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c7933b]"
        aria-label={isMuted ? 'শব্দ চালু করুন' : 'শব্দ বন্ধ করুন'}
        title={isMuted ? 'মিউট বন্ধ করুন' : 'মিউট করুন'}
      >
        {isMuted ? (
          <SpeakerSlash size={17} weight="bold" />
        ) : (
          <SpeakerHigh size={17} weight="bold" />
        )}
      </button>
    </div>
  );
};
