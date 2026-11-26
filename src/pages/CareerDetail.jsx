import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SEO from '../components/common/SEO';
import ApplyModal from '../components/careers/ApplyModal';
import { openings } from '../data/careers';

const overviewIcons = {
  Company:
    'M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1M9 13h1m4 0h1M9 17h1m4 0h1',
  'Employment type':
    'M20 7H4a1 1 0 00-1 1v11a1 1 0 001 1h16a1 1 0 001-1V8a1 1 0 00-1-1zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M3 13h18',
  Compensation:
    'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z',
  Shift: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z',
  Location:
    'M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
};

function CheckList({ items }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] sm:text-base text-slate-700 leading-snug">
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function JdSection({ title, children }) {
  return (
    <section className="py-6 sm:py-8 border-t border-slate-200 first:border-t-0 first:pt-0">
      <h2 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight mb-3 sm:mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default function CareerDetail() {
  const { slug } = useParams();
  const role = openings.find((r) => r.slug === slug && r.hiring && r.details);
  const [applyOpen, setApplyOpen] = useState(false);
  const closeApply = useCallback(() => setApplyOpen(false), [setApplyOpen]);

  // Reserve space at the bottom of the page (incl. footer) for the mobile apply bar.
  useEffect(() => {
    document.body.classList.add('pb-20', 'lg:pb-0');
    return () => document.body.classList.remove('pb-20', 'lg:pb-0');
  }, []);

  if (!role) return <Navigate to="/careers" replace />;

  const { details } = role;

  return (
    <main className="bg-white">
      <SEO
        title={`${details.jobTitle} | Careers`}
        description={`Join Digityze International as a ${details.jobTitle}. Remote from India, US night shift.`}
        url={`/careers/${role.slug}`}
      />

      {/* Hero */}
      <section className="relative bg-white pt-14 sm:pt-16 lg:pt-18 pb-1 sm:pb-2">
        <div className="mx-3 sm:mx-8 lg:mx-12 mt-2 rounded-[20px] sm:rounded-[32px] overflow-hidden relative h-[260px] min-[420px]:h-[320px] sm:h-[450px] lg:h-[550px] bg-slate-900">
          <img
            src={role.heroImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-[center_15%]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 px-5 sm:px-10 lg:px-14 pb-5 sm:pb-12 lg:pb-14 text-right">
            <h1 className="text-[1.75rem] sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              {details.jobTitle}
            </h1>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-semibold text-slate-500">
          <li>
            <Link to="/careers" className="text-brand-primary">
              Careers
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>{role.title}</li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-700 whitespace-nowrap">
            Job Description
          </li>
        </ol>
      </nav>

      {/* Job description + summary */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-12 grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8 sm:gap-10 lg:gap-16 items-start">
        <aside className="lg:col-start-2 lg:row-start-1 lg:sticky lg:top-24 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="px-5 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5 border-b border-slate-200">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Job Summary</p>
            <p className="text-lg font-black text-slate-900 tracking-tight mt-1">{details.jobTitle}</p>
          </div>
          <dl className="px-5 sm:px-6 py-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {details.overview.map(({ label, value }) => (
              <div key={label} className="flex gap-3">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-slate-100 text-brand-primary flex items-center justify-center">
                  <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={overviewIcons[label]} />
                  </svg>
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold text-slate-500">{label}</dt>
                  <dd className="text-sm font-bold text-slate-900 leading-snug">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="px-5 sm:px-6 pb-5 sm:pb-6">
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              aria-haspopup="dialog"
              className="flex items-center justify-center w-full px-6 py-3.5 bg-brand-primary text-white font-bold rounded-xl"
            >
              Apply Now
            </button>
            <p className="text-xs text-slate-500 text-center mt-3 leading-relaxed">
              We review every application and contact shortlisted candidates for a short call.
            </p>
          </div>
        </aside>

        <article className="lg:col-start-1 lg:row-start-1">
          <JdSection title="About the Role">
            <p className="text-slate-700 leading-relaxed text-base sm:text-lg">{details.about}</p>
          </JdSection>

          <JdSection title="Key Responsibilities">
            <CheckList items={details.responsibilities} />
          </JdSection>

          <JdSection title="What We Offer">
            <CheckList items={details.offer} />
            <div className="mt-5 sm:mt-6 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
              <svg className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">How compensation works: </strong>
                your first 1–2 deals are commission-based only, with no fixed salary during the initial evaluation.
                After that, you'll be considered for a full-time salaried position.
              </p>
            </div>
          </JdSection>

          <JdSection title="Requirements">
            <CheckList items={details.requirements} />
          </JdSection>
        </article>
      </div>

      {/* Mobile apply bar */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-slate-200 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-3">
        <p className="flex-1 min-w-0 text-sm font-black text-slate-900 truncate">{details.jobTitle}</p>
        <button
          type="button"
          onClick={() => setApplyOpen(true)}
          aria-haspopup="dialog"
          className="shrink-0 px-5 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-lg"
        >
          Apply Now
        </button>
      </div>

      {applyOpen && <ApplyModal role={role} onClose={closeApply} />}
    </main>
  );
}
