import { useState } from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ResumeModal } from '../components/ResumeModal';

export function ResumeSection() {
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  return (
    <section
      id="resume"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] p-8 sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wider text-violet-600 dark:text-violet-400 mb-2 tabular-nums">
                06 · Resume
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                My Resume
              </h2>
              <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Explore my academic background, technical skills, projects and certifications through my professional resume.
              </p>
              <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400 inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>One-page PDF format · Harshitha.R</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href={PERSONAL_INFO.resumePath}
                download="Harshitha_R_Resume.pdf"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setIsViewerOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/70 px-6 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 cursor-pointer whitespace-nowrap"
              >
                <Eye className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>View Resume</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={isViewerOpen} onClose={() => setIsViewerOpen(false)} />
    </section>
  );
}
