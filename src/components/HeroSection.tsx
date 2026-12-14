import {
  ArrowDownRight,
  Github,
  Linkedin,
  Mail,
  Maximize2,
  Moon,
  Sun,
  Code2,
  Sparkles,
  Smartphone,
  MapPin,
  GraduationCap,
  Layers3,
  Zap,
  CheckCircle2,
} from 'lucide-react';

import { PROFILE_DATA, PROJECTS_LIST } from '../data/portfolioData';
import { ProfileAvatar } from './ProfileAvatar';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenPhoto: () => void;
}

const technologies = [
  'Flutter',
  'Dart',
  'React',
  'TypeScript',
  'Java',
  'SQLite',
  'MySQL',
];

export function HeroSection({
  theme,
  onToggleTheme,
  onOpenPhoto,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-[#0b1120]"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-sky-400/10 blur-[110px] dark:bg-sky-500/10" />

        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-400/10 blur-[120px] dark:bg-blue-500/10" />

        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px] dark:bg-cyan-500/5" />

        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.5) 1px, transparent 1px)',
            backgroundSize: '45px 45px',
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-16 md:py-20 lg:px-8 lg:py-24">

        {/* Main Hero */}
        <div className="grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-12">

          {/* LEFT CONTENT */}
          <Reveal
            immediate
            delay={0.05}
            className="flex min-w-0 flex-col justify-center lg:col-span-7"
          >
            {/* Availability Badge */}
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 sm:py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Terbuka untuk Peluang Karier
              </span>

              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {PROFILE_DATA.location}
              </span>
            </div>

            {/* Heading */}
            <p className="text-xs font-semibold tracking-wide text-sky-600 dark:text-sky-400 sm:text-sm">
              {PROFILE_DATA.subHeadline}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 max-w-3xl break-words font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white min-[360px]:text-3xl min-[430px]:text-4xl sm:mt-4 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
            >
              {PROFILE_DATA.nameHedline}
              <span className="mt-1.5 block bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {PROFILE_DATA.headline}
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:mt-7 sm:text-base sm:leading-8">
              {PROFILE_DATA.summary}
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">

              <a
                href="#projects"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/30 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
              >
                Lihat Proyek
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 hover:text-sky-600 sm:w-auto dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
              >
                Hubungi Saya
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-pressed={theme === 'dark'}
                aria-label={
                  theme === 'dark'
                    ? 'Aktifkan tema terang'
                    : 'Aktifkan tema gelap'
                }
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500 sm:w-auto dark:border-slate-700 dark:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4 text-amber-400" />
                    <span>Tema Terang</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-sky-600" />
                    <span>Tema Gelap</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:mt-11 sm:gap-x-7 sm:pt-7">

              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-sky-500"
              >
                <Github className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[36px] items-center gap-2 transition-colors hover:text-sky-500"
              >
                <Linkedin className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="group inline-flex min-h-[36px] min-w-0 max-w-full items-center gap-2 transition-colors hover:text-sky-500"
              >
                <Mail className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5" />
                <span className="break-all">{PROFILE_DATA.email}</span>
              </a>
            </div>
          </Reveal>

          {/* RIGHT CONTENT - DEVELOPER SHOWCASE */}
          <Reveal
            immediate
            delay={0.18}
            className="relative mx-auto w-full min-w-0 max-w-md pb-5 lg:col-span-5 lg:max-w-none lg:pb-0"
          >
            <div className="group relative">

              {/* Glow Behind Card */}
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-blue-500/10 to-cyan-400/20 opacity-70 blur-2xl transition duration-500 group-hover:opacity-100 sm:-inset-3" />

              {/* Main Card */}
              <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white/85 p-5 shadow-2xl shadow-slate-900/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-sky-400/50 dark:border-slate-700/80 dark:bg-[#111827]/90 dark:shadow-black/30 sm:rounded-[1.7rem] sm:p-7">

                {/* Card Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>

                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:tracking-[0.2em]">
                    Developer Profile
                  </span>

                  <Code2 className="h-4 w-4 shrink-0 text-sky-500" />
                </div>

                {/* Profile Visual */}
                <div className="relative mt-6 flex flex-col items-center text-center sm:mt-8">

                  {/* Decorative Circles */}
                  <div className="absolute top-0 h-36 w-36 rounded-full border border-dashed border-sky-400/30 motion-safe:animate-[spin_35s_linear_infinite] sm:h-44 sm:w-44" />

                  <div className="absolute top-3 h-28 w-28 rounded-full border border-blue-400/20 sm:h-36 sm:w-36" />

                  {/* Avatar */}
                  <button
                    type="button"
                    onClick={onOpenPhoto}
                    aria-label={`Perbesar foto profil ${PROFILE_DATA.name}`}
                    className="group/avatar relative z-10 rounded-full p-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
                  >
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-400 opacity-80 blur-md transition-opacity duration-300 group-hover/avatar:opacity-100" />

                    <ProfileAvatar
                      alt={`Foto profil ${PROFILE_DATA.name}`}
                      className="relative h-28 w-28 rounded-full border-4 border-white object-cover shadow-xl dark:border-[#111827] sm:h-32 sm:w-32"
                    />

                    <span className="absolute bottom-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white shadow-md dark:border-[#111827] sm:bottom-2 sm:right-2 sm:h-8 sm:w-8">
                      <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>

                    <span className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-950/50 text-white opacity-0 transition-opacity duration-300 group-hover/avatar:opacity-100">
                      <Maximize2 className="h-5 w-5" />
                    </span>
                  </button>

                  {/* Floating Badges (tablet/desktop only so avatar is never covered on small phones) */}
                  <div className="absolute left-0 top-5 z-20 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg motion-safe:animate-bounce dark:border-slate-700 dark:bg-slate-800 sm:flex">
                    <Code2 className="h-4 w-4 text-sky-500" />
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200">
                      Developer
                    </span>
                  </div>

                  <div className="absolute right-0 top-24 z-20 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:flex">
                    <Smartphone className="h-4 w-4 text-cyan-500" />
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-200">
                      Mobile Web Desktop
                    </span>
                  </div>

                  {/* Mobile inline badges */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:hidden">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      <Code2 className="h-3.5 w-3.5 text-sky-500" />
                      Developer
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      <Smartphone className="h-3.5 w-3.5 text-cyan-500" />
                      Mobile · Web · Desktop
                    </span>
                  </div>

                  {/* Name */}
                  <h2 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white sm:mt-7 sm:text-xl">
                    {PROFILE_DATA.name}
                  </h2>

                  <p className="mt-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 sm:mt-2 sm:text-sm">
                    {PROFILE_DATA.headline}
                  </p>

                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 sm:mt-3">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{PROFILE_DATA.location}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700 sm:my-7" />

                {/* Education */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 transition-colors hover:border-sky-400/50 dark:border-slate-700/70 dark:bg-slate-800/40 sm:p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
                      <GraduationCap className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Pendidikan
                      </p>

                      <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        {PROFILE_DATA.institution}
                      </h3>

                      <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {PROFILE_DATA.degree} {PROFILE_DATA.program}
                      </p>

                      <p className="mt-1 text-[11px] text-sky-600 dark:text-sky-400">
                        {PROFILE_DATA.educationStatus}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-5 sm:mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Layers3 className="h-4 w-4 text-sky-500" />
                      <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        Technologies & Tools
                      </h3>
                    </div>

                    <Sparkles className="h-4 w-4 text-amber-400" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                      <span
                        key={tech}
                        style={{ animationDelay: `${index * 80}ms` }}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-600 sm:px-3 sm:py-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-sky-500 dark:hover:bg-sky-500/10 dark:hover:text-sky-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Status */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-700 sm:mt-6 sm:pt-5">
                  <div className="flex min-w-0 items-center gap-2">
                    <Zap className="h-4 w-4 shrink-0 text-amber-400" />
                    <span className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Focused on building applications
                    </span>
                  </div>

                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                </div>
              </div>

              {/* Floating Decorative Element */}
              <div className="absolute -bottom-4 right-2 z-20 flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 shadow-xl transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-800 sm:-bottom-5 sm:-right-4 sm:gap-3 sm:p-3 lg:-right-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white sm:h-10 sm:w-10">
                  <Code2 className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Portfolio
                  </p>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {PROJECTS_LIST.length} Projects
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* SUMMARY CARDS */}
        <Reveal
          immediate
          delay={0.25}
          className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {[
            {
              label: 'Fokus Pengembangan',
              value: 'Mobile · Web · Desktop',
              icon: Smartphone,
            },
            {
              label: 'Institusi Akademik',
              value: 'UNIVERSITAS INDRAPRASTA PGRI',
              icon: GraduationCap,
            },
            {
              label: 'Inventaris Proyek',
              value: `${PROJECTS_LIST.length} Proyek Terdokumentasi`,
              icon: Layers3,
            },
            {
              label: 'Komitmen Konten',
              value: 'Status & Peran Transparan',
              icon: CheckCircle2,
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                style={{ transitionDelay: `${index * 60}ms` }}
                className="group rounded-2xl border border-slate-200 bg-white/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-sky-400/60 hover:shadow-xl hover:shadow-sky-500/5 dark:border-slate-800 dark:bg-[#111827]/70"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>

                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>

                <p className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}