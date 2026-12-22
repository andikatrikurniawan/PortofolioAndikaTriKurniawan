import { useState } from 'react';
import { Languages, Sparkles } from 'lucide-react';
import {
  LANGUAGE_LIST,
  SKILL_CATEGORIES,
  SKILLS_LIST,
  SOFT_SKILLS_LIST,
  type SkillCategory
} from '../data/portfolioData';
import { filterSkills } from '../utils/portfolioLogic';
import { GitHubLanguageMiniChart } from './GitHubLanguageMiniChart';
import { Reveal } from './Reveal';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | SkillCategory>('Semua');

  const visibleSkills = filterSkills(SKILLS_LIST, selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
              TECNICAL SKILLS & PROFICIENCY
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white min-[375px]:text-3xl sm:text-4xl [text-wrap:balance]"
            >
              Teknologi yang dipelajari dan diterapkan dalam proyek
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Setiap keterampilan dikelompokkan berdasarkan kategori beserta konteks penggunaannya, dilengkapi distribusi bahasa aktual dari repositori GitHub.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori keterampilan"
            className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#111827] xl:w-auto xl:shrink-0"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Skills Grid */}
        <Reveal delay={0.08}>
        <div
          data-testid="skills-grid"
          className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827] sm:p-5"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                    {skill.name}
                  </h3>
                  <span className="text-xs font-medium text-sky-600 dark:text-sky-400">
                    {skill.category}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.context}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Konteks: {skill.relatedProjects.join(' · ')}
              </div>
            </article>
          ))}
        </div>
        </Reveal>

        {/* Soft Skills & Language */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Soft Skills */}
            <article
              data-testid="soft-skills-card"
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] sm:p-6 lg:col-span-7"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                    Soft Skills
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Kompetensi interpersonal, Adaptability, Problem Solving & TeamWork.
                  </p>
                </div>
              </div>

              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SOFT_SKILLS_LIST.map((softSkill) => (
                  <li
                    key={softSkill}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#0B1120]/70 dark:text-slate-200"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                    />
                    <span>{softSkill}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Language */}
            <article
              data-testid="languages-card"
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] sm:p-6 lg:col-span-5"
            >
              <div>
                <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <Languages className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                      Language
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Kemampuan komunikasi lisan dan tulisan.
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-4">
                  {LANGUAGE_LIST.map((lang) => (
                    <li
                      key={lang.name}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-[#0B1120]/70"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                          {lang.name}
                        </span>
                        <span className="rounded-md bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
                          {lang.level}
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                      >
                        <div
                          className="h-full rounded-full bg-sky-500 dark:bg-sky-400"
                          style={{ width: `${lang.proficiencyPercent}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 border-t border-slate-200 pt-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                Digunakan untuk dokumentasi teknis, komunikasi tim, dan pengembangan aplikasi.
              </p>
            </article>
          </div>
        </Reveal>

        {/* GitHub Repository Language Distribution Mini-Chart */}
        <Reveal delay={0.12}>
          <GitHubLanguageMiniChart username="andikatrikurniawan" />
        </Reveal>
      </div>
    </section>
  );
}
