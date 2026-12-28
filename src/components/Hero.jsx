import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { profileData } from '../data/portfolio';

export default function Hero({ onScrollNext }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [hasUserToggled, setHasUserToggled] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const textY = useTransform(scrollYProgress, [0, 0.55, 1], ['42%', '-6%', '-20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.28, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.6], [0.92, 1.03]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    // Try unmuted autoplay first; fallback to muted autoplay if blocked by browser
    const tryAutoplay = async () => {
      try {
        video.muted = false;
        await video.play();
        setIsMuted(false);
      } catch {
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
        } catch {
          // ignore if even muted play fails
        }
      }
    };

    tryAutoplay();

    // Auto-unmute on the visitor's first click/tap if they haven't manually toggled
    const unlockAudio = async () => {
      if (hasUserToggled || !videoRef.current) return;
      try {
        videoRef.current.muted = false;
        await videoRef.current.play();
        setIsMuted(false);
      } catch {
        // still blocked
      }
    };

    window.addEventListener('pointerdown', unlockAudio, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
    };
  }, [hasUserToggled]);

  const toggleSound = async (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    setHasUserToggled(true);
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      try {
        await video.play();
      } catch {
        // ignore play rejection
      }
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[135vh] w-full overflow-x-clip bg-[#050508]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Video */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <video
            ref={videoRef}
            src={profileData.heroVideo}
            poster={profileData.heroImage}
            autoPlay
            loop
            playsInline
            muted={isMuted}
            preload="auto"
            className="h-full w-full object-cover object-center"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08040c]/55 via-rose-950/18 to-[#08070d]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_22%,rgba(5,5,8,0.62)_100%)]" />
        </motion.div>

        {/* Big scroll-revealed Hero Title */}
        <motion.div
          style={{ y: textY, opacity: textOpacity, scale: textScale }}
          className="pointer-events-none absolute inset-x-0 top-[21%] z-10 flex flex-col items-center px-4 text-center will-change-transform sm:top-[22%]"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-rose-300/30 bg-[#12060d]/55 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-rose-200 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-rose-400" />
            <span>Dark Blood · Portfolio Edition</span>
          </div>
          <span className="font-display text-4xl font-extrabold uppercase tracking-[0.06em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)] sm:text-6xl md:text-7xl lg:text-8xl">
            {profileData.heroTitleTop}
          </span>
          <span className="font-serif -mt-1 bg-gradient-to-b from-white via-rose-100 to-rose-300 bg-clip-text text-5xl font-bold uppercase tracking-[0.12em] text-transparent drop-shadow-[0_12px_40px_rgba(225,29,72,0.45)] sm:text-7xl md:text-8xl lg:text-[7.2rem]">
            {profileData.heroTitleBottom}
          </span>
        </motion.div>

        {/* Subtle foreground mist seam */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#08070d] via-[#08070d]/80 to-transparent" />

        {/* Sound Toggle Button */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Nyalakan suara' : 'Matikan suara'}
          className="absolute bottom-8 right-6 z-30 flex items-center gap-2 rounded-full border border-rose-300/35 bg-[#12060d]/70 px-4 py-2.5 text-xs font-semibold text-rose-100 backdrop-blur-md transition hover:border-rose-400 hover:bg-rose-600/40 sm:right-8"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-4 w-4 text-rose-300" />
              <span className="hidden sm:inline">Play Sound</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4 text-rose-400" />
              <span className="hidden sm:inline">Sound On</span>
              <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
                <motion.span
                  animate={{ height: ['30%', '100%', '40%'] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                  className="w-0.5 rounded-full bg-rose-400"
                />
                <motion.span
                  animate={{ height: ['80%', '30%', '100%'] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                  className="w-0.5 rounded-full bg-rose-300"
                />
                <motion.span
                  animate={{ height: ['40%', '90%', '30%'] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                  className="w-0.5 rounded-full bg-rose-400"
                />
              </span>
            </>
          )}
        </button>

        {/* Scroll down button */}
        <motion.button
          type="button"
          onClick={onScrollNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-rose-300/30 bg-[#12060d]/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-rose-100 backdrop-blur-md transition hover:border-rose-400 hover:bg-rose-600/35"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
