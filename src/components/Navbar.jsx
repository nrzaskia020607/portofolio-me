import { motion } from 'framer-motion';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

function MascotIcon() {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      className="pointer-events-none flex flex-col items-center drop-shadow-[0_4px_12px_rgba(225,29,72,0.45)]"
    >
      <svg width="34" height="32" viewBox="0 0 36 34" fill="none">
        {/* Cute vampire-bat-eared floating ghost mascot */}
        <path
          d="M10 9L7 2L14 6.5C15.2 6.1 16.6 5.8 18 5.8C19.4 5.8 20.8 6.1 22 6.5L29 2L26 9C29.4 11.4 31.5 14.9 31.5 18.8V25.5C31.5 27.2 29.6 28.2 28.2 27.2L25.7 25.4C24.7 24.7 23.4 24.8 22.5 25.6L20.5 27.3C18.8 28.7 16.2 28.7 14.5 27.3L12.5 25.6C11.6 24.8 10.3 24.7 9.3 25.4L6.8 27.2C5.4 28.2 3.5 27.2 3.5 25.5V18.8C3.5 14.9 5.6 11.4 10 9Z"
          fill="#FFFFFF"
        />
        {/* Tiny crimson crescent gem on forehead */}
        <circle cx="17.5" cy="10.2" r="1.8" fill="#e11d48" />
        {/* Eyes */}
        <ellipse cx="13" cy="16.5" rx="2.1" ry="2.5" fill="#180b14" />
        <ellipse cx="22" cy="16.5" rx="2.1" ry="2.5" fill="#180b14" />
        <circle cx="13.7" cy="15.6" r="0.7" fill="#fda4af" />
        <circle cx="22.7" cy="15.6" r="0.7" fill="#fda4af" />
        {/* Subtle rose blush */}
        <ellipse cx="9.8" cy="19.2" rx="1.6" ry="0.9" fill="#fb7185" opacity="0.6" />
        <ellipse cx="25.2" cy="19.2" rx="1.6" ry="0.9" fill="#fb7185" opacity="0.6" />
      </svg>
    </motion.div>
  );
}

export default function Navbar({ activeSection, onNavigate }) {
  const isLight = activeSection === 'portfolio' || activeSection === 'contact';

  return (
    <header className="fixed left-1/2 top-5 z-50 -translate-x-1/2 pt-3">
      <nav
        aria-label="Navigasi utama"
        className={`relative flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl transition-all duration-300 ${
          isLight
            ? 'border-rose-200/90 bg-white/80 shadow-[0_10px_35px_rgba(136,19,55,0.12)]'
            : 'border-rose-200/20 bg-[#0d0812]/70 shadow-[0_10px_35px_rgba(0,0,0,0.6)]'
        }`}
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200 sm:px-6 ${
                isActive
                  ? 'text-white'
                  : isLight
                  ? 'text-slate-700 hover:text-rose-700'
                  : 'text-slate-200 hover:text-rose-200'
              }`}
            >
              {isActive && (
                <>
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-red-600 shadow-[0_6px_22px_rgba(225,29,72,0.55)]"
                  />
                  <motion.div
                    layoutId="nav-mascot"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className="absolute -top-7 left-1/2 -translate-x-1/2"
                  >
                    <MascotIcon />
                  </motion.div>
                </>
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
