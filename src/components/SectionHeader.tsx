interface SectionHeaderProps {
  indexLabel: string;
  title: string;
  description?: string;
}

export function SectionHeader({ indexLabel, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-12 max-w-2xl">
      <p className="text-xs font-medium tracking-wider text-violet-600 dark:text-violet-400 mb-2 tabular-nums">
        {indexLabel}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
