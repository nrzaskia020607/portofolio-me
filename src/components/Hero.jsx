import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { profileData } from '../data/portfolio';

export default function Hero({ onScrollNext }) {
  const containerRef = useRef(null);
  const slides = profileData.heroImages?.length
    ? profileData.heroImages
    : [profileData.heroImage];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 0.55, 1], ['42%', '-6%', '-20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.28, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.6], [0.92, 1.03]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[135vh] w-full overflow-x-clip bg-[#050508]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Slideshow with smooth crossfade & gentle zoom */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={slides[activeSlide]}
              src={slides[activeSlide]}
              alt={`Background slide ${activeSlide + 1}`}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.15, ease: 'easeInOut' },
                scale: { duration: 5.5, ease: 'easeOut' },
              }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08040c]/55 via-rose-950/18 to-[#08070d]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_22%,rgba(5,5,8,0.65)_100%)]" />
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

        {/* Slide switcher dots */}
        {slides.length > 1 && (
          <div className="absolute bottom-20 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
            {slides.map((src, idx) => (
              <button
                key={src}
                type="button"
                aria-label={`Tampilkan foto ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeSlide
                    ? 'w-7 bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.8)]'
                    : 'w-2 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}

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
