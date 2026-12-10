import { useEffect } from 'react';
import { Award, ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import { PERSONAL_INFO, type CertificationItem } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] p-5 sm:p-7 shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-medium text-violet-600 dark:text-violet-400 mb-1">
              {certificate.issuer}
            </p>
            <h3
              id="certificate-modal-title"
              className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50"
            >
              {certificate.title}
            </h3>
            {(certificate.issuedDate || certificate.credentialId) && (
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                {[certificate.issuedDate, certificate.credentialId ? `ID: ${certificate.credentialId}` : null]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Certificate preview */}
        {(certificate.previewImageUrl || (certificate.assetUrl && certificate.assetType === 'image')) ? (
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 mb-5 flex items-center justify-center">
            <img
              src={certificate.previewImageUrl || certificate.assetUrl}
              alt={`${certificate.title} credential`}
              referrerPolicy="no-referrer"
              className="w-full object-contain max-h-[60vh]"
            />
          </div>
        ) : certificate.assetUrl && certificate.assetType === 'pdf' ? (
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 mb-5 h-[56vh] min-h-[320px]">
            <iframe
              src={certificate.assetUrl}
              title={certificate.title}
              className="h-full w-full border-0 bg-white"
            />
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50 p-8 text-center mb-5">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] text-violet-600 dark:text-violet-400">
              <Award className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
              {certificate.title}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Awarded to {PERSONAL_INFO.name} · {certificate.focus}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {certificate.assetUrl && (
              <a
                href={certificate.assetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Full File</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400 transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                <span>Verify Badge</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-sm font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
