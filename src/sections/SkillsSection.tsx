import {
  Atom,
  Bot,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wind,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { SKILL_CATEGORIES, type SkillItem } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';

function getSkillIcon(iconKey: SkillItem['iconKey']): ReactNode {
  const iconClass = 'h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0';
  switch (iconKey) {
    case 'c':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'python':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'javascript':
      return <Braces className={iconClass} aria-hidden="true" />;
    case 'html':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'css':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'react':
      return <Atom className={iconClass} aria-hidden="true" />;
    case 'tailwind':
      return <Wind className={iconClass} aria-hidden="true" />;
    case 'nodejs':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'express':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'supabase':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'sql':
      return <FileCode2 className={iconClass} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'github':
      return <Github className={iconClass} aria-hidden="true" />;
    case 'vscode':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'aistudio':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'antigravity':
      return <Bot className={iconClass} aria-hidden="true" />;
    default:
      return <Code2 className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="03 · Skills"
          title="Technical Skills"
          description="Core languages, frameworks, backend databases, and developer tools I work with."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] p-6 sm:p-7"
            >
              <div className="mb-5">
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 rounded-lg border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/60 px-3.5 py-2.5 transition-colors duration-150 hover:border-violet-500/40 dark:hover:border-violet-500/40"
                  >
                    {getSkillIcon(skill.iconKey)}
                    <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
