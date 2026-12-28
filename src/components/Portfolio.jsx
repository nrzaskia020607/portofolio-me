import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Award,
  Trophy,
  ChevronRight,
  ExternalLink,
  Github,
  Eye,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import {
  projectsData,
  certificatesData,
  awardsData,
  galleryPhotos,
  profileData,
} from '../data/portfolio';

const tabs = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'awards', label: 'Awards', icon: Trophy },
];

function ProjectMockup({ project }) {
  return (
    <div className={`relative h-48 w-full overflow-hidden rounded-t-2xl ${project.softBg} p-4`}>
      {/* Mini browser frame */}
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-2 h-2 w-24 rounded-full bg-slate-200" />
        </div>
        <div className="flex flex-1 items-center gap-3 p-3.5">
          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-16 rounded-full bg-slate-200" />
            <div className="font-display text-sm font-bold leading-snug text-slate-900">
              {project.title}
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-full rounded-full bg-slate-100" />
              <div className="h-1.5 w-4/5 rounded-full bg-slate-100" />
            </div>
            <div
              className={`mt-2 inline-block rounded-full bg-gradient-to-r ${project.accent} px-2.5 py-0.5 text-[10px] font-semibold text-white`}
            >
              {project.year}
            </div>
          </div>
          <div
            className={`h-24 w-20 shrink-0 rounded-xl bg-gradient-to-br ${project.accent} opacity-90 shadow-md`}
          />
        </div>
      </div>
    </div>
  );
}

function CertificateVisual({ item, isAward = false }) {
  return (
    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br ${item.theme} p-4 text-white`}
      >
        {/* Subtle decorative circles */}
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15 blur-sm" />
        <div className="pointer-events-none absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-black/15 blur-sm" />

        <div className="relative flex items-start justify-between gap-2">
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
            {isAward ? item.rank : item.badge}
          </span>
          {isAward ? (
            <Trophy className="h-5 w-5 text-white/90" />
          ) : (
            <Award className="h-5 w-5 text-white/90" />
          )}
        </div>

        <div className="relative rounded-lg bg-white/95 p-3 text-slate-900 shadow-sm">
          <p className="text-[9px] font-bold uppercase tracking-widest text-blue-600">
            {isAward ? 'Sertifikat Penghargaan' : 'Certificate'}
          </p>
          <h4 className="font-display mt-0.5 text-sm font-bold leading-tight line-clamp-2">
            {item.title}
          </h4>
          <p className="mt-1 text-[10px] text-slate-500">
            {profileData.fullName} · {item.date}
          </p>
        </div>

        <div className="relative flex items-center justify-between text-[10px] font-medium text-white/90">
          <span className="truncate">{item.issuer}</span>
          {item.credentialId && <span className="font-mono opacity-80">{item.credentialId}</span>}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio({ activeTab, setActiveTab }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="portfolio"
      className="topo-light relative w-full overflow-hidden py-24 text-slate-900 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Segmented Tab Switcher */}
        <div className="mb-12 flex justify-center">
          <div className="inline-flex w-full max-w-3xl items-center justify-between rounded-2xl border border-slate-200 bg-white/90 p-2 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur-md">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex flex-1 flex-col items-center justify-center gap-1 rounded-xl px-4 py-3 text-sm font-semibold transition-colors sm:py-4 sm:text-base ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-rose-700 via-rose-600 to-red-600 shadow-[0_10px_28px_rgba(225,29,72,0.38)]"
                    />
                  )}
                  <Icon className="relative z-10 h-5 w-5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {projectsData.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-[0_8px_30px_rgba(136,19,55,0.06)] transition duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-[0_18px_45px_rgba(225,29,72,0.14)]"
                >
                  <ProjectMockup project={project} />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-700 to-rose-500 px-5 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(225,29,72,0.32)] transition hover:shadow-[0_10px_24px_rgba(225,29,72,0.45)]"
                      >
                        <span>Details</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          )}

          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {certificatesData.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert({ ...cert, isAward: false })}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_18px_45px_rgba(59,130,246,0.12)]"
                >
                  <CertificateVisual item={cert} />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-950/35 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg">
                      <Eye className="h-4 w-4" />
                      View Certificate
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'awards' && (
            <motion.div
              key="awards"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {awardsData.map((award) => (
                <div
                  key={award.id}
                  onClick={() => setSelectedCert({ ...award, isAward: true })}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_18px_45px_rgba(59,130,246,0.12)]"
                >
                  <CertificateVisual item={award} isAward />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-950/35 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg">
                      <Eye className="h-4 w-4" />
                      View Certificate
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Polaroid Photo Gallery Stack */}
        <div className="mt-28">
          <div className="mb-10 flex items-center justify-center gap-2 text-center">
            <Sparkles className="h-5 w-5 text-rose-600" />
            <h3 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Photocard &amp; Memories
            </h3>
          </div>

          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-6 px-2 py-4">
            {galleryPhotos.map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 24, rotate: photo.rotate }}
                whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ scale: 1.07, rotate: 0, zIndex: 20 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.05 }}
                className="relative w-52 cursor-pointer rounded-md border border-slate-200 bg-white p-2.5 pb-6 shadow-[0_14px_35px_rgba(15,23,42,0.14)] sm:w-56"
              >
                <div
                  className={`flex aspect-[4/3] w-full flex-col items-center justify-center rounded-sm bg-gradient-to-br ${photo.gradient} text-white`}
                >
                  <span className="text-4xl drop-shadow">{photo.emoji}</span>
                  <span className="mt-2 text-[10px] font-medium uppercase tracking-widest opacity-80">
                    Placeholder Photo
                  </span>
                </div>
                <p className="mt-3 text-center text-xs font-semibold text-slate-700">
                  {photo.caption}
                </p>
              </motion.div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">
            Ganti kartu polaroid di atas dengan foto kegiatan aslimu di{' '}
            <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
              src/data/portfolio.js
            </code>
          </p>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
              <ProjectMockup project={selectedProject} />
              <div className="p-6 sm:p-8">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  Project · {selectedProject.year}
                </span>
                <h3 className="font-display mt-3 text-2xl font-bold text-slate-900">
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {selectedProject.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.demoUrl}
                    target={selectedProject.demoUrl !== '#' ? '_blank' : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                  <a
                    href={selectedProject.repoUrl}
                    target={selectedProject.repoUrl !== '#' ? '_blank' : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate / Award Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white p-4 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
              <CertificateVisual item={selectedCert} isAward={selectedCert.isAward} />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Diterbitkan oleh {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                  Placeholder Preview
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
