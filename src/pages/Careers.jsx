import SEO from '../components/common/SEO';
import OptimizedImage from '../components/common/OptimizedImage';
import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/common/ScrollReveal';
import Icon from '../components/common/Icon';
import NotifyModal from '../components/careers/NotifyModal';
import { openings } from '../data/careers';

const values = [
  {
    title: 'Impact-Driven Work',
    desc: 'Every project directly impacts how businesses operate and grow. Your work creates tangible transformation.',
    icon: 'target',
  },
  {
    title: 'Continuous Learning',
    desc: 'Work across industries, technologies, and business challenges. Every engagement expands your expertise.',
    icon: 'book',
  },
  {
    title: 'Global Perspective',
    desc: 'Collaborate with organizations worldwide. Build cross-cultural understanding and global business acumen.',
    icon: 'market-expansion',
  },
  {
    title: 'Innovation Culture',
    desc: "We encourage experimentation, creative thinking, and building solutions that don't exist yet.",
    icon: 'lightbulb',
  },
];

const cardClass =
  'w-full h-full flex items-center gap-3 sm:gap-5 px-4 sm:px-6 py-4 sm:py-5 rounded-2xl border border-slate-200 bg-white shadow-sm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent';

function RoleCardContent({ role }) {
  return (
    <>
      <span className="shrink-0 text-brand-primary flex items-center justify-center">
        <Icon name={role.icon} className="w-8 h-8 sm:w-9 sm:h-9" />
      </span>

      <span className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
        <span className="min-w-0 text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug sm:truncate">
          {role.title}
        </span>
        {role.hiring && (
          <span className="self-start sm:self-auto sm:ml-auto shrink-0 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-emerald-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wide whitespace-nowrap">
            Currently Hiring
          </span>
        )}
      </span>

      <span className="w-9 h-9 shrink-0 rounded-full bg-brand-primary text-white flex items-center justify-center">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </>
  );
}

export default function Careers() {
  const [notifyRole, setNotifyRole] = useState(null);
  const closeNotify = useCallback(() => setNotifyRole(null), []);

  return (
    <main className="bg-slate-50">
      <SEO title="Careers" description="Join our team in Bangalore, India, and be part of a global technology consulting and software engineering firm." url="/careers" />
      {/* Premium Dark Hero Section */}
      <section className="relative h-[360px] sm:h-[500px] lg:h-[700px] flex flex-col justify-end pb-10 sm:pb-16 lg:pb-24 pt-16 overflow-hidden bg-brand-primary">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/careers_hero.png"
            alt="Careers at Digityze"
            className="w-full h-full object-cover opacity-50 object-center"
            width={1024}
            height={1024}
            loading="eager"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-darker/50 via-brand-primary/80 to-brand-primary" />
        </div>

        {/* Glowing Blurs */}
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-brand-accent/30 rounded-full blur-[150px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="w-full mx-auto text-center">
            <ScrollReveal>
              <h1 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.1] tracking-tight text-balance sm:whitespace-nowrap">
                Explore{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-400">
                  Career Opportunities
                </span>
              </h1>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-6 sm:mb-8">
              Current Opportunities
            </h2>
          </ScrollReveal>

          <ScrollReveal>
            <ul className="grid md:grid-cols-2 gap-4">
              {openings.map((role) => (
                <li key={role.title}>
                  {role.hiring ? (
                    <Link
                      to={`/careers/${role.slug}`}
                      aria-label={`Know more about the ${role.title} role, currently hiring`}
                      className={cardClass}
                    >
                      <RoleCardContent role={role} />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setNotifyRole(role.title)}
                      aria-haspopup="dialog"
                      aria-label={`${role.title}: get notified when this role opens`}
                      className={cardClass}
                    >
                      <RoleCardContent role={role} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {notifyRole && <NotifyModal role={notifyRole} onClose={closeNotify} />}

                  {/* Culture Section */}
                  <section className="py-14 sm:py-20 lg:py-24 bg-slate-50 relative border-b border-slate-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="max-w-3xl mb-8 sm:mb-12 lg:mb-16">
                        <ScrollReveal>
                          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3 sm:mb-4">
                            Why Build With Us
                          </h2>
                          <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed">
                            At Digityze International, you don't just execute projects — you shape the operating systems of global businesses.
                          </p>
                        </ScrollReveal>
                      </div>

                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        {values.map((value, i) => (
                          <ScrollReveal key={i} delay={i * 100}>
                            <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-brand-primary/10 transition-all duration-500 group h-full flex flex-col relative overflow-hidden">
                              <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                              <div className="relative z-10 flex flex-col h-full">
                                <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-blue-50 text-brand-primary flex items-center justify-center mb-4 sm:mb-6 shadow-inner group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                                  <Icon name={value.icon} className="w-6 h-6" />
                                </span>
                                <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2 sm:mb-3 group-hover:text-brand-accent transition-colors leading-snug">
                                  {value.title}
                                </h3>
                                <p className="text-slate-600 text-sm font-medium leading-relaxed flex-1">
                                  {value.desc}
                                </p>
                              </div>
                            </div>
                          </ScrollReveal>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Premium CTA */}
                  <section className="py-14 sm:py-20 lg:py-24 bg-white relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <ScrollReveal>
                        <div className="relative rounded-[28px] sm:rounded-[40px] overflow-hidden shadow-2xl bg-brand-primary">
                          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary to-brand-darker" />
                          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/20 rounded-full blur-[100px] pointer-events-none" />
                          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />

                          <div className="relative px-5 py-12 sm:px-8 sm:py-20 lg:px-16 lg:py-24 text-center max-w-4xl mx-auto">
                            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4 sm:mb-6">
                              Don't See Your Role?
                            </h2>
                            <p className="text-blue-100 text-base sm:text-xl font-medium leading-relaxed mb-8 sm:mb-10 max-w-2xl mx-auto">
                              We're expanding our core consulting and technical delivery teams. Send us your resume and let's explore opportunities.
                            </p>
                            <Link
                              to="/contact"
                              className="inline-flex items-center justify-center w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-white text-brand-primary text-base sm:text-lg font-bold rounded-2xl hover:bg-blue-50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group"
                            >
                              Connect With Us
                              <svg className="w-6 h-6 ml-2 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </ScrollReveal>
                    </div>
                  </section>
                </main>
                );
}
