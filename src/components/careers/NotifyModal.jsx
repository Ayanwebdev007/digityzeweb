import { useEffect, useRef, useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { EMAIL_PATTERN } from '../../data/careers';

export default function NotifyModal({ role, onClose }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const inputRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Don't pop the on-screen keyboard immediately on phones.
    if (window.matchMedia('(min-width: 768px)').matches) inputRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await addDoc(collection(db, 'careerNotifications'), {
        email: email.trim().toLowerCase(),
        role,
        createdAt: serverTimestamp(),
      });
      setStatus('done');
    } catch (err) {
      console.error('Failed to save notification request:', err);
      setStatus('error');
    }
  };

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
        aria-labelledby="notify-title"
        className="relative w-full sm:max-w-md max-h-[92dvh] overflow-y-auto overscroll-contain bg-white rounded-t-2xl sm:rounded-2xl px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8"
      >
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

        {status === 'done' ? (
          <div className="text-center py-4">
            <h3 id="notify-title" className="text-xl font-black text-slate-900 tracking-tight">
              You're on the list
            </h3>
            <p className="text-slate-600 mt-2">
              We'll email you as soon as the {role} role opens.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-5 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-xl"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 id="notify-title" className="text-xl font-black text-slate-900 tracking-tight leading-snug pr-8">
              <span className="block">We're currently not hiring for</span>
              <span className="block text-brand-primary">{role}</span>
            </h3>
            <p className="text-slate-600 mt-3 sm:whitespace-nowrap">
              Leave your email to get notified when it opens.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-3">
              <label htmlFor="notify-email" className="sr-only">
                Email address
              </label>
              <input
                ref={inputRef}
                id="notify-email"
                type="email"
                required
                pattern={EMAIL_PATTERN}
                title="Please enter a valid email address"
                maxLength={254}
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
              />
              {status === 'error' && (
                <p className="text-sm text-red-600">Something went wrong. Please try again.</p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-5 py-3 bg-brand-primary text-white text-sm font-bold rounded-xl disabled:opacity-60"
              >
                {status === 'sending' ? 'Submitting…' : 'Notify Me'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
