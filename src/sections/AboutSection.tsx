import { SectionHeader } from '../components/SectionHeader';

const ABOUT_PILLARS = [
  {
    title: 'Academic Foundation in AI & ML',
    description:
      'Pursuing Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at REVA University, connecting core computer science principles with intelligent software systems.',
  },
  {
    title: 'Hackathon Volunteering & Collaboration',
    description:
      'Actively enjoys participating in collaborative team projects, volunteering at hackathons, and learning alongside peers to turn ideas into structured digital experiences.',
  },
  {
    title: 'Communication, Leadership & Growth',
    description:
      'Committed to sharpening technical problem-solving alongside clear communication and leadership habits—continuously evolving toward a career as an AI/ML Engineer.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="01 · About"
          title="About Me"
          description="Building technical depth through curiosity, teamwork, and practical engineering."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-6 space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            <p>
              I am an undergraduate Computer Science and Engineering student at REVA University specializing in Artificial Intelligence and Machine Learning. My interest in technology stems from a curiosity about how intelligent systems and clean software interfaces can solve everyday problems thoughtfully.
            </p>
            <p>
              Alongside classroom fundamentals, I enjoy exploring modern web development frameworks, experimenting with AI tools, and building practical projects that challenge my analytical and creative thinking.
            </p>
            <p>
              I thrive in collaborative environments—whether volunteering at hackathons, contributing to group builds, or taking initiative to organize ideas clearly. Every project is an opportunity to strengthen both my technical craft and my communication and leadership abilities.
            </p>
          </div>

          {/* Structured Editorial Pillars */}
          <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] px-6 sm:px-8 divide-y divide-zinc-200 dark:divide-zinc-800">
            {ABOUT_PILLARS.map((pillar) => (
              <div key={pillar.title} className="py-6 first:pt-7 last:pb-7">
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
