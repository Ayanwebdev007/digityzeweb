import { useEffect } from 'react';
import ApplicationForm from './ApplicationForm';

export default function ApplyModal({ role, onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Don't pop the on-screen keyboard immediately on phones.
    if (window.matchMedia('(min-width: 768px)').matches) document.getElementById('app-name')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 bg-slate-900/60"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-title"
        className="relative w-full max-w-4xl max-h-[92dvh] sm:max-h-[90dvh] bg-white rounded-t-2xl sm:rounded-2xl overflow-hidden grid md:grid-cols-[2fr_3fr]"
      >
        <div className="relative hidden md:block">
          <img src={role.heroImage} alt="" className="absolute inset-0 w-full h-full object-cover object-[30%_center]" />
        </div>

        <div className="relative overflow-y-auto overscroll-contain max-h-[92dvh] sm:max-h-[90dvh] px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-slate-500"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <h2 id="apply-title" className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight pr-10 mb-4 sm:mb-5">
            Apply for {role.details.jobTitle}
          </h2>

          <ApplicationForm role={role} />
        </div>
      </div>
    </div>
  );
}
