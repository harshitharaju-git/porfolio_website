import { useState } from 'react';
import { Award, ExternalLink, Eye, FileText } from 'lucide-react';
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
          description="Verified technical credentials, government-funded academic coursework, and specialized AI/data science programs."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div>
                {/* Visual Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(cert)}
                  aria-label={`View ${cert.title} certificate`}
                  className="relative mb-5 block aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  {(cert.previewImageUrl || (cert.assetType === 'image' && cert.assetUrl)) ? (
                    <img
                      src={cert.previewImageUrl || cert.assetUrl}
                      alt={`${cert.title} certificate`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-100 via-white to-violet-50 dark:from-[#161622] dark:via-[#12121A] dark:to-violet-950/30 p-5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700/70 bg-white dark:bg-zinc-900 text-violet-600 dark:text-violet-400">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                          <FileText className="h-3 w-3" aria-hidden="true" />
                          PDF
                        </span>
                      </div>

                      <div>
                        <p className="text-[11px] font-medium text-violet-600 dark:text-violet-400 line-clamp-1">
                          {cert.issuer}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-zinc-900 dark:text-zinc-100 line-clamp-2">
                          {cert.title}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80 pt-2.5 text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                        <span>{cert.issuedDate ?? 'Verified Credential'}</span>
                        <span>Click to inspect</span>
                      </div>
                    </div>
                  )}
                </button>

                <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                  {cert.issuer}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {cert.focus}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-3">
                {(cert.issuedDate || cert.credentialId) && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums truncate">
                    {[cert.issuedDate, cert.credentialId ? `ID: ${cert.credentialId}` : null]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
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
