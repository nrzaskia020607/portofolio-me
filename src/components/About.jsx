import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, FolderKanban, GraduationCap, Briefcase, MoreHorizontal, Sparkles } from 'lucide-react';
import {
  profileData,
  educationData,
  experienceData,
  projectsData,
  certificatesData,
  awardsData,
} from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function FolderCard({ count, label, tabKey, onOpenTab, previews }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpenTab(tabKey)}
      whileHover="hover"
      initial="rest"
      className="group relative flex h-56 w-full flex-col justify-end text-left focus:outline-none"
    >
      {/* Folder back tab */}
      <div className="absolute left-0 top-0 h-10 w-28 rounded-t-2xl border border-b-0 border-rose-200/20 bg-gradient-to-b from-[#2a1522] to-[#1a0d17]" />

      {/* Folder back body */}
      <div className="absolute inset-x-0 bottom-0 top-7 rounded-2xl rounded-tl-none border border-rose-200/15 bg-gradient-to-b from-[#1a0d17] to-[#0c0710] shadow-2xl" />

      {/* Peeking cards inside folder */}
      <div className="pointer-events-none absolute inset-x-4 bottom-12 top-2 flex items-end justify-center gap-2 overflow-visible">
        {previews.map((preview, idx) => (
          <motion.div
            key={preview.title}
            variants={{
              rest: { y: idx === 1 ? 10 : 18, rotate: idx === 0 ? -8 : idx === 2 ? 8 : 0 },
              hover: {
                y: idx === 1 ? -18 : -8,
                rotate: idx === 0 ? -13 : idx === 2 ? 13 : 0,
                scale: 1.04,
                transition: { type: 'spring', stiffness: 300, damping: 20 },
              },
            }}
            className={`h-24 w-28 rounded-xl bg-gradient-to-br ${preview.gradient} p-2 shadow-lg ring-1 ring-white/25`}
          >
            <div className="h-2 w-10 rounded-full bg-white/40" />
            <div className="mt-2 h-1.5 w-16 rounded-full bg-white/25" />
            <div className="mt-4 text-[9px] font-bold uppercase tracking-wide text-white/95 line-clamp-2">
              {preview.title}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Folder front flap */}
      <div className="relative z-10 flex h-32 w-full items-end justify-between rounded-2xl border border-rose-200/20 bg-gradient-to-br from-[#160b14]/95 via-[#0e0810]/96 to-[#07050a]/98 p-6 backdrop-blur-md transition duration-300 group-hover:border-rose-500/60 group-hover:shadow-[0_20px_50px_rgba(225,29,72,0.28)]">
        <div>
          <div className="font-display text-5xl font-bold leading-none text-white">
            {count}
          </div>
          <div className="mt-1.5 text-sm font-medium text-rose-100/80">{label}</div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200/25 bg-white/5 text-rose-100 transition group-hover:border-rose-400 group-hover:bg-rose-600 group-hover:text-white">
          <MoreHorizontal className="h-4 w-4" />
        </div>
      </div>
    </motion.button>
  );
}

export default function About({ onNavigatePortfolio }) {
  const [portraitHovered, setPortraitHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const folderItems = [
    {
      count: projectsData.length,
      label: 'Projects',
      tabKey: 'projects',
      previews: [
        { title: 'RujukCepat', gradient: 'from-rose-700 to-red-900' },
        { title: 'RisetIn AI', gradient: 'from-slate-800 to-rose-700' },
        { title: 'Luma APPS', gradient: 'from-purple-800 to-rose-600' },
      ],
    },
    {
      count: certificatesData.length,
      label: 'Certificates',
      tabKey: 'certificates',
      previews: [
        { title: 'Speaker', gradient: 'from-rose-600 to-pink-800' },
        { title: 'Community', gradient: 'from-zinc-800 to-rose-600' },
        { title: 'Gen AI', gradient: 'from-indigo-900 to-rose-700' },
      ],
    },
    {
      count: awardsData.length,
      label: 'Awards',
      tabKey: 'awards',
      previews: [
        { title: 'Finalist', gradient: 'from-rose-800 to-amber-600' },
        { title: 'Best UI/UX', gradient: 'from-zinc-900 to-rose-500' },
        { title: '2nd Place', gradient: 'from-red-800 to-purple-800' },
      ],
    },
  ];

  return (
    <section
      id="about"
      className="topo-dark relative w-full overflow-hidden py-24 text-white sm:py-32"
    >
      {/* Top gradient seam from hero */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#08070d] to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <p className="font-serif text-xs font-semibold uppercase tracking-[0.35em] text-rose-400">
            Chapter 01 · Profile
          </p>
          <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            About Me
          </h2>
        </motion.div>

        {/* 3-Column Hero Intro */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="text-center lg:col-span-4 lg:text-left"
          >
            <p className="font-display text-4xl font-extrabold tracking-tight text-rose-500 sm:text-5xl">
              {profileData.greeting}
            </p>
            <h3 className="font-display mt-1 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {profileData.firstName}
              <br />
              {profileData.lastName}
            </h3>

            <div className="mt-8 flex justify-center lg:justify-start">
              <a
                href={profileData.cvUrl}
                target={profileData.cvUrl !== '#' ? '_blank' : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-red-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(225,29,72,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(225,29,72,0.68)]"
              >
                <Eye className="h-4 w-4" />
                <span>View CV</span>
              </a>
            </div>
          </motion.div>

          {/* Center column: Interactive Photocard (click/tap to flip to 2nd photo) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative mx-auto w-full max-w-[330px] lg:col-span-4"
            style={{ perspective: 1200 }}
            onMouseEnter={() => setPortraitHovered(true)}
            onMouseLeave={() => setPortraitHovered(false)}
          >
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              aria-label="Klik untuk ganti foto"
              className="group block w-full cursor-pointer text-left focus:outline-none"
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative aspect-[3/4] w-full"
              >
                {/* FRONT SIDE: Photo 1 */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] border border-rose-200/25 bg-[#0e0810] p-2 shadow-[0_24px_80px_rgba(225,29,72,0.22)] transition group-hover:border-rose-400/50"
                >
                  <div className="relative flex-1 overflow-hidden rounded-[1.5rem]">
                    <img
                      src={profileData.aboutPortrait}
                      alt={`Foto ${profileData.fullName}`}
                      className="h-full w-full object-cover object-top transition duration-500"
                      style={{
                        transform: portraitHovered ? 'scale(1.04)' : 'scale(1)',
                      }}
                    />
                    <motion.div
                      aria-hidden="true"
                      initial={false}
                      animate={{ opacity: portraitHovered ? 0.42 : 0.08 }}
                      transition={{ duration: 0.35 }}
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(225,29,72,0.75),transparent_62%)] mix-blend-screen"
                    />
                    <div
                      className={`photocard-shimmer pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                        portraitHovered ? 'opacity-60' : 'opacity-0'
                      }`}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08070d] via-[#08070d]/40 to-transparent" />
                  </div>
                  <div className="flex items-center justify-between px-3 pb-1.5 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-200/80">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-rose-400" />
                      Engene Edition
                    </span>
                    <span>No. 01 · Tap</span>
                  </div>
                </div>

                {/* BACK SIDE: Photo 2 */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] border border-rose-400/45 bg-[#12060d] p-2 shadow-[0_24px_80px_rgba(225,29,72,0.38)]"
                >
                  <div className="relative flex-1 overflow-hidden rounded-[1.5rem]">
                    <img
                      src={profileData.aboutPortraitAlt}
                      alt="Foto kedua"
                      className="h-full w-full object-cover object-top transition duration-500"
                      style={{
                        transform: portraitHovered ? 'scale(1.04)' : 'scale(1)',
                      }}
                    />
                    <div className="photocard-shimmer pointer-events-none absolute inset-0 opacity-30" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08070d] via-[#08070d]/40 to-transparent" />
                  </div>
                  <div className="flex items-center justify-between px-3 pb-1.5 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-200/90">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-rose-400" />
                      Dark Blood
                    </span>
                    <span>No. 02 · Tap</span>
                  </div>
                </div>
              </motion.div>
            </button>
            {/* Decorative floating status badge */}
            <div className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-rose-300/25 bg-[#130a12]/95 px-4 py-1.5 text-xs font-medium text-rose-200 shadow-lg backdrop-blur-md">
              {profileData.role}
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="text-center lg:col-span-4 lg:text-left"
          >
            <p className="text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {profileData.bio}
            </p>
            <div className="mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onNavigatePortfolio('projects')}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-700 via-rose-600 to-red-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(225,29,72,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(225,29,72,0.68)]"
              >
                <FolderKanban className="h-4 w-4" />
                <span>View Projects</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Education & Experience 2-column Tracklist Timeline */}
        <div className="mt-28 grid gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Education */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400 ring-1 ring-rose-500/35">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-3xl font-bold text-white">Education</h3>
            </div>

            <div className="space-y-5">
              {educationData.map((edu, index) => (
                <div
                  key={edu.id}
                  className="group relative flex items-start gap-4 rounded-2xl border border-rose-200/10 bg-[#120b14]/65 p-5 transition hover:border-rose-500/45 hover:bg-[#190e1b]/85"
                >
                  <span className="mt-1 w-6 shrink-0 font-mono text-xs font-semibold text-rose-400/80">
                    0{index + 1}
                  </span>
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${edu.color} text-xs font-extrabold tracking-tight text-white shadow-lg`}
                  >
                    {edu.badge}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-rose-100/85">{edu.school}</p>
                      <span className="rounded-full border border-rose-300/20 bg-rose-500/10 px-3 py-0.5 text-xs font-medium text-rose-200">
                        {edu.period}
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-bold text-white">{edu.degree}</h4>
                    <p className="mt-1 text-xs text-slate-400">
                      {edu.subtitle} · {edu.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400 ring-1 ring-rose-500/35">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="font-display text-3xl font-bold text-white">Experience</h3>
            </div>

            <div className="space-y-4">
              {experienceData.map((exp, index) => (
                <div
                  key={exp.id}
                  className="group relative flex items-start gap-4 rounded-2xl border border-rose-200/10 bg-[#120b14]/65 p-4 transition hover:border-rose-500/45 hover:bg-[#190e1b]/85"
                >
                  <span className="mt-1 w-6 shrink-0 font-mono text-xs font-semibold text-rose-400/80">
                    0{index + 1}
                  </span>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${exp.color} text-xs font-extrabold text-white shadow-lg`}
                  >
                    {exp.badge}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-rose-100/85">{exp.company}</p>
                      <span className="rounded-full border border-rose-300/20 bg-rose-500/10 px-3 py-0.5 text-xs font-medium text-rose-200">
                        {exp.period}
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-bold text-white">{exp.role}</h4>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {exp.location} · {exp.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 3 Interactive 3D Album/Folder Cards */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-28 grid gap-8 md:grid-cols-3"
        >
          {folderItems.map((folder) => (
            <FolderCard
              key={folder.tabKey}
              count={folder.count}
              label={folder.label}
              tabKey={folder.tabKey}
              previews={folder.previews}
              onOpenTab={onNavigatePortfolio}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
