import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, FolderKanban, GraduationCap, Briefcase, MoreHorizontal } from 'lucide-react';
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
      <div className="absolute left-0 top-0 h-10 w-28 rounded-t-2xl border border-b-0 border-white/15 bg-gradient-to-b from-slate-700/80 to-slate-800/90" />

      {/* Folder back body */}
      <div className="absolute inset-x-0 bottom-0 top-7 rounded-2xl rounded-tl-none border border-white/15 bg-gradient-to-b from-slate-800/95 to-slate-900 shadow-2xl" />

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
            <div className="mt-4 text-[9px] font-bold uppercase tracking-wide text-white/90 line-clamp-2">
              {preview.title}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Folder front flap */}
      <div className="relative z-10 flex h-32 w-full items-end justify-between rounded-2xl border border-white/20 bg-gradient-to-br from-slate-900/92 via-[#0d1424]/95 to-slate-950/98 p-6 backdrop-blur-md transition duration-300 group-hover:border-blue-400/50 group-hover:shadow-[0_20px_50px_rgba(59,130,246,0.2)]">
        <div>
          <div className="font-display text-5xl font-bold leading-none text-white">
            {count}
          </div>
          <div className="mt-1.5 text-sm font-medium text-slate-300">{label}</div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 transition group-hover:border-blue-400 group-hover:bg-blue-500 group-hover:text-white">
          <MoreHorizontal className="h-4 w-4" />
        </div>
      </div>
    </motion.button>
  );
}

export default function About({ onNavigatePortfolio }) {
  const [portraitHovered, setPortraitHovered] = useState(false);

  const folderItems = [
    {
      count: projectsData.length,
      label: 'Projects',
      tabKey: 'projects',
      previews: [
        { title: 'RujukCepat', gradient: 'from-emerald-500 to-teal-600' },
        { title: 'RisetIn AI', gradient: 'from-blue-600 to-indigo-600' },
        { title: 'Luma APPS', gradient: 'from-violet-500 to-purple-600' },
      ],
    },
    {
      count: certificatesData.length,
      label: 'Certificates',
      tabKey: 'certificates',
      previews: [
        { title: 'Speaker', gradient: 'from-rose-500 to-amber-400' },
        { title: 'GDG Member', gradient: 'from-emerald-400 to-blue-500' },
        { title: 'Gen AI', gradient: 'from-cyan-500 to-indigo-600' },
      ],
    },
    {
      count: awardsData.length,
      label: 'Awards',
      tabKey: 'awards',
      previews: [
        { title: 'Finalist', gradient: 'from-blue-700 to-sky-400' },
        { title: 'Best UI/UX', gradient: 'from-amber-500 to-yellow-400' },
        { title: '2nd Place', gradient: 'from-indigo-600 to-cyan-400' },
      ],
    },
  ];

  return (
    <section
      id="about"
      className="topo-dark relative w-full overflow-hidden py-24 text-white sm:py-32"
    >
      {/* Top gradient seam from hero */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070c17] to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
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
            <p className="font-display text-4xl font-extrabold tracking-tight text-blue-500 sm:text-5xl">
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
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(59,130,246,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(59,130,246,0.6)]"
              >
                <Eye className="h-4 w-4" />
                <span>View CV</span>
              </a>
            </div>
          </motion.div>

          {/* Center column: Portrait with interactive hover effect */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative mx-auto w-full max-w-[340px] lg:col-span-4"
            onMouseEnter={() => setPortraitHovered(true)}
            onMouseLeave={() => setPortraitHovered(false)}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#080e1c] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
              <img
                src={profileData.aboutPortrait}
                alt={`Foto ${profileData.fullName}`}
                className="aspect-[3/4] w-full object-cover object-top transition duration-500"
                style={{
                  transform: portraitHovered ? 'scale(1.03)' : 'scale(1)',
                }}
              />
              {/* Interactive red cyber glow overlay inspired by the video */}
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ opacity: portraitHovered ? 0.42 : 0 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(239,68,68,0.85),transparent_58%)] mix-blend-screen"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070c17] via-[#070c17]/40 to-transparent" />
            </div>
            {/* Decorative floating status badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-slate-900/90 px-4 py-1.5 text-xs font-medium text-blue-300 backdrop-blur-md">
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
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(59,130,246,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(59,130,246,0.6)]"
              >
                <FolderKanban className="h-4 w-4" />
                <span>View Projects</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Education & Experience 2-column Timeline */}
        <div className="mt-28 grid gap-14 lg:grid-cols-2 lg:gap-16">
          {/* Education */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-3xl font-bold text-white">Education</h3>
            </div>

            <div className="space-y-6">
              {educationData.map((edu, index) => (
                <div
                  key={edu.id}
                  className="group relative flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/50 p-5 transition hover:border-blue-500/40 hover:bg-slate-900/80"
                >
                  <span className="mt-1 w-4 shrink-0 text-sm font-semibold text-slate-500">
                    {index + 1}
                  </span>
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${edu.color} text-xs font-extrabold tracking-tight text-white shadow-lg`}
                  >
                    {edu.badge}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-slate-300">{edu.school}</p>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 text-xs font-medium text-slate-300">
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
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="font-display text-3xl font-bold text-white">Experience</h3>
            </div>

            <div className="space-y-4">
              {experienceData.map((exp, index) => (
                <div
                  key={exp.id}
                  className="group relative flex items-start gap-4 rounded-2xl border border-white/10 bg-slate-900/50 p-4 transition hover:border-blue-500/40 hover:bg-slate-900/80"
                >
                  <span className="mt-1 w-4 shrink-0 text-sm font-semibold text-slate-500">
                    {index + 1}
                  </span>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${exp.color} text-xs font-extrabold text-white shadow-lg`}
                  >
                    {exp.badge}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-slate-300">{exp.company}</p>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 text-xs font-medium text-slate-300">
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

        {/* 3 Interactive 3D Folder Cards */}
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
