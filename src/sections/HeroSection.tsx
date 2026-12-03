import { useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, MapPin, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { TypingText } from '../components/TypingText';

export function HeroSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-28"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
        {/* Left Column: Typographic Hierarchy & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-800 dark:text-zinc-200">
              <MapPin className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
              ·
            </span>
            <span>REVA University</span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold tracking-tight leading-[1.05] text-zinc-950 dark:text-white text-balance">
            {PERSONAL_INFO.displayName}
          </h1>

          <p className="mt-3 text-lg sm:text-xl font-medium text-zinc-800 dark:text-zinc-200">
            {PERSONAL_INFO.title}
          </p>

          <div className="mt-3 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <span className="shrink-0">Focus:</span>
            <TypingText phrases={PERSONAL_INFO.typingRoles} />
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {PERSONAL_INFO.introduction}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-violet-500 active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090D] whitespace-nowrap shrink-0"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.resumePath}
              download="Harshitha_R_Resume.pdf"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#121218] px-6 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-zinc-100/70 dark:hover:bg-zinc-800/70 active:scale-[0.99] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3 pt-6 border-t border-zinc-200/80 dark:border-zinc-800/80">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mr-1">
              Connect
            </span>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Harshitha.R LinkedIn profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Harshitha.R GitHub profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Right Column: Profile Portrait */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#121218] min-h-[380px] lg:min-h-[480px]">
            {!portraitFailed ? (
              <img
                src={PERSONAL_INFO.profileImage}
                alt="Portrait of Harshitha.R"
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-[#151422] to-violet-950 p-8 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-violet-300">
                  <User className="h-10 w-10" aria-hidden="true" />
                </div>
                <p className="font-display text-lg font-bold text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Profile Photo Placeholder
                </p>
              </div>
            )}

            {/* Measured bottom contrast scrim */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
              <p className="font-display text-sm font-semibold text-white">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-xs text-zinc-200 mt-0.5">
                B.Tech CSE · Artificial Intelligence &amp; Machine Learning
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
