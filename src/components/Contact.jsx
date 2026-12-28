import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  MessageSquare,
  Send,
  Share2,
  ExternalLink,
  Upload,
  CheckCircle2,
  Linkedin,
  Instagram,
  Github,
  Music2,
} from 'lucide-react';
import { profileData, initialComments } from '../data/portfolio';

const STORAGE_KEY = 'portfolio_comments_v1';

const socialIconMap = {
  linkedin: Linkedin,
  instagram: Instagram,
  github: Github,
  tiktok: Music2,
};

export default function Contact() {
  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  // Comments state (persisted in localStorage)
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return initialComments;
  });

  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentAvatar, setCommentAvatar] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // ignore quota errors
    }
  }, [comments]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setContactSent(false), 4000);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 5 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => setCommentAvatar(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    const newComment = {
      id: `cm-${Date.now()}`,
      name: commentName.trim(),
      date: today,
      message: commentText.trim(),
      avatar: commentAvatar,
    };

    setComments((prev) => [newComment, ...prev]);
    setCommentName('');
    setCommentText('');
    setCommentAvatar('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section
      id="contact"
      className="topo-light relative w-full overflow-hidden border-t border-slate-200/70 pb-20 pt-24 text-slate-900 sm:pt-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900/90 sm:text-5xl md:text-6xl">
            Hubungi Saya
          </h2>
        </motion.div>

        {/* Main 2-column layout */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: Contact Form + Find Me */}
          <div className="space-y-8 lg:col-span-5">
            {/* Contact Card */}
            <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur sm:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">Hubungi</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Ada yang mau didiskusikan? Kirim pesan lewat form di bawah.
                  </p>
                </div>
                <Share2 className="h-5 w-5 text-rose-600" />
              </div>

              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Nama Anda"
                    value={contactForm.name}
                    onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="Email Anda"
                    value={contactForm.email}
                    onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <textarea
                    rows={4}
                    placeholder="Pesan Anda"
                    value={contactForm.message}
                    onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                    required
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-700 via-rose-600 to-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(225,29,72,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(225,29,72,0.5)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim Pesan</span>
                </button>

                {contactSent && (
                  <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Pesan simulasi terkirim! (Hubungkan ke Formspree/EmailJS untuk email asli.)
                  </p>
                )}
              </form>
            </div>

            {/* Find Me Card */}
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur">
              <div className="p-6 pb-4 sm:p-8 sm:pb-4">
                <h3 className="font-display text-2xl font-bold text-slate-900">Find Me</h3>

                <div className="mt-5 space-y-2.5">
                  {profileData.socials.map((social) => {
                    const Icon = socialIconMap[social.key] || ExternalLink;
                    return (
                      <a
                        key={social.key}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 transition hover:border-blue-200 hover:bg-blue-50/70"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-800 shadow-sm ring-1 ring-slate-200/80 transition group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{social.name}</p>
                            <p className="text-xs text-slate-500">{social.platform}</p>
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-slate-400 transition group-hover:text-blue-600" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Portrait footer accent matching the video */}
              <div className="relative mt-2 flex justify-center bg-gradient-to-b from-transparent via-slate-100/70 to-slate-200/60 px-6 pt-4">
                <div className="h-44 w-40 overflow-hidden rounded-t-2xl border border-b-0 border-white shadow-lg">
                  <img
                    src={profileData.contactPortrait}
                    alt={`Foto ${profileData.fullName}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Comment Form + Comments List */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur sm:p-8">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="h-5 w-5 text-rose-600" />
                <h3 className="font-display text-2xl font-bold text-slate-900">Tulis Komentar</h3>
              </div>

              <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Nama <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Masukkan nama kamu"
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Komentar <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tulis komentar kamu di sini..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    required
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Foto Profil <span className="font-normal text-slate-400">(opsional)</span>
                  </label>
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-center transition hover:border-blue-400">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                      id="comment-avatar-upload"
                    />
                    <label
                      htmlFor="comment-avatar-upload"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-rose-50 px-5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{commentAvatar ? 'Ganti Foto' : 'Choose Profile Photo'}</span>
                    </label>
                    <p className="mt-1.5 text-[11px] text-slate-400">Max file size: 5MB</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-700 via-rose-600 to-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(225,29,72,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(225,29,72,0.5)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim Komentar</span>
                </button>
              </form>

              {/* Comments List */}
              <div className="mt-10 border-t border-slate-100 pt-6">
                <div className="mb-4 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-rose-600" />
                  <h4 className="font-display text-lg font-bold text-slate-900">
                    Komentar{' '}
                    <span className="text-rose-600">({comments.length})</span>
                  </h4>
                </div>

                <div className="comments-scroll max-h-[380px] space-y-3 overflow-y-auto pr-2">
                  {comments.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/75 p-4 transition hover:border-slate-200 hover:bg-white"
                    >
                      {item.avatar ? (
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
                        />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold uppercase text-rose-700">
                          {item.name.slice(0, 1)}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-bold text-slate-900">
                            {item.name}
                          </span>
                          <span className="shrink-0 text-[11px] text-slate-400">{item.date}</span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-slate-200/80 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {profileData.fullName}. Dibuat dengan React, Tailwind CSS &amp; Framer Motion.
        </footer>
      </div>
    </section>
  );
}
