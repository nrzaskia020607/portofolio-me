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
      className="pointer-events-none flex flex-col items-center drop-shadow-[0_4px_10px_rgba(0,0,0,0.28)]"
    >
      <svg width="34" height="32" viewBox="0 0 36 34" fill="none">
        {/* Cute floating character body */}
        <path
          d="M18 3C10.268 3 4 9.268 4 17V25.5C4 27.2 5.9 28.2 7.3 27.2L9.8 25.4C10.8 24.7 12.1 24.8 13 25.6L15 27.3C16.7 28.7 19.3 28.7 21 27.3L23 25.6C23.9 24.8 25.2 24.7 26.2 25.4L28.7 27.2C30.1 28.2 32 27.2 32 25.5V17C32 9.268 25.732 3 18 3Z"
          fill="#FFFFFF"
        />
        {/* Little hair/antenna tuft */}
        <circle cx="18" cy="4" r="2.2" fill="#FFFFFF" />
        {/* Eyes */}
        <ellipse cx="13.5" cy="15.5" rx="2.1" ry="2.6" fill="#0f172a" />
        <ellipse cx="22.5" cy="15.5" rx="2.1" ry="2.6" fill="#0f172a" />
        <circle cx="14.2" cy="14.6" r="0.7" fill="#ffffff" />
        <circle cx="23.2" cy="14.6" r="0.7" fill="#ffffff" />
        {/* Subtle blush */}
        <ellipse cx="10.2" cy="18.2" rx="1.6" ry="1" fill="#93c5fd" opacity="0.65" />
        <ellipse cx="25.8" cy="18.2" rx="1.6" ry="1" fill="#93c5fd" opacity="0.65" />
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
            ? 'border-slate-200/90 bg-white/80 shadow-[0_10px_35px_rgba(15,23,42,0.12)]'
            : 'border-white/15 bg-slate-950/60 shadow-[0_10px_35px_rgba(0,0,0,0.45)]'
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
                  ? 'text-slate-700 hover:text-slate-950'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              {isActive && (
                <>
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 shadow-[0_6px_20px_rgba(59,130,246,0.45)]"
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
