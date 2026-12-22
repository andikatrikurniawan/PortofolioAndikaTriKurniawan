import { useEffect, useState } from 'react';
import { Check, Download, Globe, Mail, Phone, Github, Printer, Star, X } from 'lucide-react';
import { CV_DATA, PROFILE_DATA } from '../data/portfolioData';
import { downloadPortfolioPdf } from '../utils/pdfGenerator';
import { ProfileAvatar } from './ProfileAvatar';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function CvSectionBanner({ title }: { title: string }) {
  return (
    <div className="bg-gradient-to-r from-[#146525] via-[#1c7d31] to-[#2e8f3f] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
      {title}
    </div>
  );
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadPortfolioPdf();
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3000);
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-testid="resume-modal"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/80 p-2.5 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#0B1120] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="mb-4 flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-white"
              >
                Curriculum Vitae (CV)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pratinjau dokumen CV 2 halaman siap unduh dalam format PDF.
              </p>
            </div>

            <button
              type="button"
              aria-label="Tutup pratinjau CV"
              onClick={onClose}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 sm:hidden dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleDownloadPdf()}
              disabled={downloading}
              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 disabled:opacity-70 sm:flex-initial sm:px-4 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>PDF Terunduh</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloading ? 'Menyiapkan PDF...' : 'Unduh CV (PDF)'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Cetak</span>
            </button>

            <button
              type="button"
              aria-label="Tutup pratinjau CV"
              onClick={onClose}
              className="hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 sm:inline-flex dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable A4 CV Sheet (2 Pages matching user's PDF) */}
        <div id="cv-printable-sheet" className="space-y-6 text-slate-900">
          {/* PAGE 1 */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-8 dark:border-slate-800">
            {/* Header */}
            <div className="flex flex-col items-center gap-4 border-b border-slate-200 pb-4 text-center sm:flex-row sm:items-center sm:gap-6 sm:text-left">
              <div className="shrink-0 rounded-full bg-red-600 p-1 shadow-xs">
                <ProfileAvatar
                  alt={`Pas foto ${PROFILE_DATA.name}`}
                  className="h-24 w-24 rounded-full border-2 border-white sm:h-28 sm:w-28"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                  {CV_DATA.fullName}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.14em] text-slate-800 uppercase sm:text-sm">
                  {CV_DATA.roleTitle}
                </p>
                <a
                  href={CV_DATA.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex max-w-full items-center gap-1.5 break-all text-xs text-slate-700 hover:text-[#146525] hover:underline"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0 text-slate-700" aria-hidden="true" />
                  <span>{CV_DATA.websiteUrl}</span>
                </a>
              </div>
            </div>

            {/* Summary */}
            <p className="mt-4 border-b border-slate-200 pb-4 text-xs leading-relaxed text-slate-800 sm:text-[13px]">
              {CV_DATA.summary}
            </p>

            {/* Page 1 Two-Column Content */}
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
              {/* Left Column */}
              <div className="space-y-5 md:col-span-5">
                {/* CONTACT */}
                <section>
                  <CvSectionBanner title="CONTACT" />
                  <ul className="mt-2.5 space-y-2 text-xs text-slate-800">
                    <li className="flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-slate-600" aria-hidden="true" />
                      <span className="font-mono">{CV_DATA.phone}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-slate-600" aria-hidden="true" />
                      <span className="break-all">{CV_DATA.email}</span>
                    </li>
                     <li className="flex items-center gap-2">
                      <Github className="h-3.5 w-3.5 shrink-0 text-slate-600" aria-hidden="true" />
                      <span className="break-all">{CV_DATA.github}</span>
                    </li>
                  </ul>
                </section>

                {/* EDUCATION */}
                <section>
                  <CvSectionBanner title="EDUCATION" />
                  <div className="mt-2.5 text-xs text-slate-800">
                    <p className="font-bold text-slate-950">{CV_DATA.education.institution}</p>
                    <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 text-slate-700">
                      <span>{CV_DATA.education.program}</span>
                      <span className="font-medium">{CV_DATA.education.period}</span>
                    </div>
                    <p className="mt-1 font-semibold text-slate-900">
                      IPK : {CV_DATA.education.gpa}
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[11px] leading-relaxed text-slate-700">
                      {CV_DATA.education.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* RELEVANT COURSEWORK */}
                <section>
                  <CvSectionBanner title="RELEVANT COURSEWORK" />
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs text-slate-800">
                    {CV_DATA.relevantCoursework.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </section>

                {/* TECHNICAL SKILLS */}
                <section>
                  <CvSectionBanner title="TECHNICAL SKILLS" />
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-800">
                    {CV_DATA.technicalSkills.map((group) => (
                      <li key={group.label}>
                        <span className="font-semibold text-slate-900">{group.label}:</span>{' '}
                        {group.value}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Right Column */}
              <div className="space-y-5 md:col-span-7">
                {/* WORK EXPERIENCES */}
                <section>
                  <CvSectionBanner title="WORK EXPERIENCES" />
                  <div className="mt-2.5 text-xs text-slate-800">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-1.5">
                      <p className="font-bold text-slate-950">{CV_DATA.workExperience.title}</p>
                      <span className="text-[11px] font-medium text-slate-700">
                        {CV_DATA.workExperience.period}
                      </span>
                    </div>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-4 leading-relaxed text-slate-800">
                      {CV_DATA.workExperience.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* ACADEMIC PROJECTS */}
                <section>
                  <CvSectionBanner title="ACADEMIC PROJECTS" />
                  <div className="mt-2.5 text-xs text-slate-800">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-1.5">
                      <p className="font-bold text-slate-950">{CV_DATA.academicProject.title}</p>
                      <span className="shrink-0 text-[11px] font-medium text-slate-700">
                        {CV_DATA.academicProject.period}
                      </span>
                    </div>
                    <p className="mt-2 leading-relaxed text-slate-800">
                      {CV_DATA.academicProject.description}
                    </p>
                  </div>
                </section>

                {/* SOFT SKILLS */}
                <section>
                  <CvSectionBanner title="SOFT SKILLS" />
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-800">
                    {CV_DATA.softSkills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <Star
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-[#1c7d31] text-[#1c7d31]"
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>

          {/* PAGE 2 */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-8 dark:border-slate-800 print:break-before-page">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {/* Left Column: CERTIFICATIONS & TRAINING */}
              <div className="md:col-span-5">
                <CvSectionBanner title="CERTIFICATIONS & TRAINING" />
                <ul className="mt-3 list-disc space-y-3 pl-4 text-xs text-slate-800">
                  {CV_DATA.certifications.map((cert) => (
                    <li key={cert.id} className="leading-relaxed">
                      <p className="font-bold text-slate-950">{cert.title}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-600">{cert.meta}</p>
                      <p className="mt-0.5 text-[11px] text-slate-700">{cert.description}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: PROJECTS + LANGUAGE */}
              <div className="space-y-6 md:col-span-7">
                <section>
                  <CvSectionBanner title="PROJECTS" />
                  <div className="mt-3 space-y-4">
                    {CV_DATA.projects.map((proj) => (
                      <div key={proj.id} className="text-xs text-slate-800">
                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-1">
                          <p className="font-bold text-slate-950">{proj.title}</p>
                          <span className="text-[11px] font-medium text-slate-700">
                            {proj.period}
                          </span>
                        </div>
                        <ul className="mt-2 list-disc space-y-1 pl-4 leading-relaxed text-slate-800">
                          {proj.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-full bg-slate-200/80 px-3.5 py-1 text-[11px] font-semibold text-slate-900">
                          <span>{proj.technologies.join(' · ')}</span>
                          <span className="border-l border-slate-400 pl-2.5">{proj.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <CvSectionBanner title="LANGUAGE" />
                  <ul className="mt-3 list-disc space-y-2 pl-4 text-xs text-slate-800">
                    {CV_DATA.languages.map((lang) => (
                      <li key={lang.name}>
                        <p className="font-bold text-slate-950">{lang.name}</p>
                        <p className="text-[11px] text-slate-700">{lang.level}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
