import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="02 · Education"
          title="Academic Timeline"
          description="Formal education shaping my foundation in computer science, mathematics, and artificial intelligence."
        />

        <div className="relative space-y-6">
          {EDUCATION_ITEMS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] p-6 sm:p-8 transition-colors duration-150 hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-violet-600 dark:text-violet-400">
                      {item.level}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.graduation}</span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {item.degree}
                  </h3>

                  {item.branch && (
                    <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300">
                      {item.branch}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
                      <GraduationCap className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" aria-hidden="true" />
                      {item.institution}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
