import { useEffect } from 'react';
import { Award, FileText, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-violet-600 dark:text-violet-400 mb-1">
              {certificate.issuer}
            </p>
            <h3
              id="certificate-modal-title"
              className="text-xl font-bold text-zinc-950 dark:text-zinc-50"
            >
              {certificate.title}
            </h3>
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

        {/* Certificate document placeholder / replaceable frame */}
        {certificate.assetUrl && certificate.assetType === 'image' ? (
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 mb-5">
            <img
              src={certificate.assetUrl}
              alt={`${certificate.title} credential`}
              referrerPolicy="no-referrer"
              className="w-full object-contain max-h-[380px]"
            />
          </div>
        ) : certificate.assetUrl && certificate.assetType === 'pdf' ? (
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 mb-5 h-[360px]">
            <iframe
              src={certificate.assetUrl}
              title={certificate.title}
              className="h-full w-full border-0"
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
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
              Awarded to {PERSONAL_INFO.name} · {certificate.focus}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121218] px-3 py-2 text-xs text-zinc-600 dark:text-zinc-400">
              <FileText className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" aria-hidden="true" />
              <span>
                Replaceable credential slot — attach image or PDF in{' '}
                <code className="text-violet-600 dark:text-violet-400">portfolioData.ts</code>
              </span>
            </div>
          </div>
        )}

        <div className="flex justify-end">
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
