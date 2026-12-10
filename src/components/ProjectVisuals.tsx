import { useState } from 'react';
import { Compass, Layers, MapPin, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectVisualsProps {
  project: ProjectItem;
}

export function ProjectVisuals({ project }: ProjectVisualsProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (project.visualType === 'skillsync') {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-[#0F101A] via-[#151428] to-[#1D1636] p-5 flex flex-col justify-between select-none">
        {/* Subtle neural alignment network */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 260"
          className="absolute inset-0 h-full w-full opacity-25 pointer-events-none"
          fill="none"
        >
          <path
            d="M40 200 L145 120 L255 150 L360 65"
            stroke="#8B5CF6"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="145" cy="120" r="34" stroke="#6366F1" strokeWidth="0.9" />
          <circle cx="255" cy="150" r="26" stroke="#A78BFA" strokeWidth="0.9" />
          <circle cx="360" cy="65" r="18" stroke="#818CF8" strokeWidth="0.9" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs text-zinc-300">
          <span className="inline-flex items-center gap-1.5 font-medium tracking-wide">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            SkillSync AI
          </span>
          <span className="font-mono text-[11px] text-zinc-400">Live Web App</span>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2.5 my-auto pt-4">
          <div className="col-span-2 rounded-lg border border-white/10 bg-white/5 p-3">
            <p className="text-[11px] font-medium text-violet-300 mb-2">
              Skill Alignment Matrix
            </p>
            <div className="space-y-2">
              <div className="h-2 w-5/6 rounded bg-violet-400/35" />
              <div className="h-2 w-2/3 rounded bg-indigo-400/25" />
              <div className="h-2 w-3/4 rounded bg-white/15" />
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-violet-500/15 p-3 flex flex-col justify-between">
            <div className="h-4 w-4 rounded border border-violet-300/40 bg-violet-400/25" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-white/25" />
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
            </div>
          </div>
          <div className="col-span-3 rounded-lg border border-white/10 bg-white/5 p-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-sm bg-violet-400/70" />
              <div className="h-1.5 w-24 rounded bg-white/25" />
            </div>
            <div className="h-5 w-16 rounded bg-violet-500/35 border border-violet-400/40" />
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-400 pt-2 border-t border-white/10">
          <span>AI Skill &amp; Career Synchronization</span>
          <span className="font-mono">Vercel Live</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'wandersphere') {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-slate-900 via-[#141426] to-indigo-950 p-5 flex flex-col justify-between select-none">
        {/* Subtle topographic coordinate lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 260"
          className="absolute inset-0 h-full w-full opacity-25 pointer-events-none"
          fill="none"
        >
          <path
            d="M-20 190 C 80 140, 140 220, 230 160 C 310 105, 360 155, 420 110"
            stroke="#818CF8"
            strokeWidth="1.2"
          />
          <path
            d="M-20 220 C 90 170, 160 245, 250 185 C 330 130, 380 180, 420 140"
            stroke="#A78BFA"
            strokeWidth="0.9"
          />
          <circle cx="115" cy="95" r="42" stroke="#6366F1" strokeWidth="0.8" strokeDasharray="3 4" />
          <circle cx="290" cy="78" r="28" stroke="#A78BFA" strokeWidth="0.8" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs text-zinc-300">
          <span className="inline-flex items-center gap-1.5 font-medium tracking-wide">
            <Compass className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            WanderSphere Explorer
          </span>
          <span className="font-mono text-[11px] text-zinc-400">Travel Interface</span>
        </div>

        {/* Stylized editorial destination grid preview */}
        <div className="relative z-10 grid grid-cols-3 gap-2.5 my-auto pt-4">
          <div className="col-span-2 rounded-lg border border-white/10 bg-white/5 p-3 backdrop-blur-xs">
            <div className="flex items-center gap-1.5 text-[11px] text-violet-300 mb-1.5">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              <span>Coastal &amp; Alpine Routes</span>
            </div>
            <div className="h-2 w-3/4 rounded bg-white/25 mb-1.5" />
            <div className="h-2 w-1/2 rounded bg-white/15" />
          </div>
          <div className="rounded-lg border border-white/10 bg-violet-500/15 p-3 flex flex-col justify-between">
            <div className="h-4 w-4 rounded border border-violet-300/40 bg-violet-400/20" />
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-white/25" />
              <div className="h-1.5 w-2/3 rounded bg-white/15" />
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="h-1.5 w-2/3 rounded bg-white/20 mb-1.5" />
            <div className="h-1.5 w-full rounded bg-white/10" />
          </div>
          <div className="col-span-2 rounded-lg border border-white/10 bg-white/5 p-2.5 flex items-center justify-between">
            <div className="space-y-1.5 w-2/3">
              <div className="h-1.5 w-3/4 rounded bg-white/20" />
              <div className="h-1.5 w-1/2 rounded bg-white/10" />
            </div>
            <div className="h-6 w-12 rounded bg-violet-500/40 border border-violet-400/40" />
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-400 pt-2 border-t border-white/10">
          <span>Interactive Destination Discovery</span>
          <span className="font-mono">UI Showcase</span>
        </div>
      </div>
    );
  }

  if (project.imagePath && !imageFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
        <img
          src={project.imagePath}
          alt={`${project.title} showcase`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-950 flex flex-col items-center justify-center p-6 text-center">
      <Layers className="h-8 w-8 text-violet-600 dark:text-violet-400 mb-3" aria-hidden="true" />
      <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">{project.title}</p>
    </div>
  );
}
