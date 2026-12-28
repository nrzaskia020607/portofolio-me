import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { profileData } from '../data/portfolio';

export default function Hero({ onScrollNext }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 0.55, 1], ['48%', '-8%', '-22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.25, 0.78, 1], [0.22, 1, 1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.6], [0.92, 1.03]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[135vh] w-full overflow-x-clip bg-[#050811]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background scenic landscape */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={profileData.heroImage}
            alt="Pemandangan gunung berkabut"
            className="h-full w-full object-cover object-center"
          />
          {/* Subtle atmospheric overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-transparent to-[#070c17]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,8,17,0.55)_100%)]" />
        </motion.div>

        {/* Big scroll-revealed Hero Title */}
        <motion.div
          style={{ y: textY, opacity: textOpacity, scale: textScale }}
          className="pointer-events-none absolute inset-x-0 top-[20%] z-10 flex flex-col items-center px-4 text-center will-change-transform sm:top-[22%]"
        >
          <span className="font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:text-6xl md:text-7xl lg:text-8xl">
            {profileData.heroTitleTop}
          </span>
          <span className="font-display -mt-1 text-5xl font-extrabold uppercase tracking-[0.06em] text-white/95 drop-shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            {profileData.heroTitleBottom}
          </span>
        </motion.div>

        {/* Subtle foreground ridge vignette to blend into About section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#070c17] via-[#070c17]/75 to-transparent" />

        {/* Scroll down button */}
        <motion.button
          type="button"
          onClick={onScrollNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-slate-950/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-md transition hover:border-blue-400/60 hover:bg-blue-600/30"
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
