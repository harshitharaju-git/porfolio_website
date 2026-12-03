import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#09090D]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          {/* Branding & Closing Line */}
          <div className="space-y-3">
            <a
              href="#home"
              className="inline-block font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
            >
              {PERSONAL_INFO.brandMark}
            </a>
            <p className="max-w-xs text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Designed and developed with creativity, curiosity and a passion for learning.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-3">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-zinc-600 dark:text-zinc-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Connect
            </p>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:text-violet-600 dark:hover:text-violet-400 transition-colors break-all"
            >
              <Mail className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harshitha.R on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#121218] text-zinc-700 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Harshitha.R on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#121218] text-zinc-700 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-200 dark:border-zinc-800/80 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <p className="tabular-nums">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
