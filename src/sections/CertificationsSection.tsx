import { useState } from 'react';
import { Award, Eye } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { CertificateModal } from '../components/CertificateModal';

export function CertificationsSection() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      className="border-t border-zinc-200/80 dark:border-zinc-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="05 · Certifications"
          title="Certifications & Coursework"
          description="Structured technical credentials and specialized learning programs."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] p-6 sm:p-7 transition-colors duration-150 hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-violet-600 dark:text-violet-400">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                    {cert.issuer}
                  </p>
                  <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {cert.focus}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80 pt-4">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {cert.assetUrl ? 'Credential attached' : 'Certificate placeholder'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(cert)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview Certificate</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
