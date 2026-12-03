import { useEffect, useState } from 'react';

interface TypingTextProps {
  phrases: string[];
}

export function TypingText({ phrases }: TypingTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || phrases.length === 0) {
      return;
    }

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let delay = isDeleting ? 38 : 68;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex, phrases, prefersReducedMotion]);

  const currentPhrase = phrases[phraseIndex % phrases.length] ?? '';
  const displayedText = prefersReducedMotion
    ? phrases[0] ?? ''
    : currentPhrase.slice(0, charIndex);

  return (
    <span className="inline-flex items-center min-h-[1.75rem] font-mono text-sm sm:text-base font-medium text-violet-600 dark:text-violet-400">
      <span>{displayedText}</span>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-4 w-[2px] bg-violet-600 dark:bg-violet-400 animate-pulse"
        />
      )}
    </span>
  );
}
