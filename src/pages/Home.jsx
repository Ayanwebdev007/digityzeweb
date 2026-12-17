import SEO from '../components/common/SEO';
import OptimizedImage from '../components/common/OptimizedImage';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GiantWordmark from '../components/common/GiantWordmark';
import ScrollReveal from '../components/common/ScrollReveal';

// Hero background photo
const PHOTOS = {
  hero: '/images/hero_team.webp',
};





/* ============================================
   REDESIGNED PREMIUM HOME PAGE
   ============================================ */

// ─── Hero headline ───
function HeroHeadline() {
  return (
    <h1
      className="text-[22px] leading-[1.2] sm:text-4xl lg:text-5xl font-normal sm:leading-none sm:whitespace-nowrap tracking-[0.01em] text-white"
      style={{ WebkitTextStroke: '0.6px currentColor', textShadow: '0 2px 18px rgba(2, 6, 23, 0.55)' }}
    >
      Software that powers businesses <span className="font-mono font-normal tracking-normal">worldwide</span>
    </h1>
  );
}

// ─── Hero Section with Edge-Spaced Banner & Customer Success Cards ───
// Hero intro timing (ms, counted from when the name has fully risen): short hold, slide down, headline in
const NAME_HOLD = 300;
const NAME_HOLD_MOBILE = 1500; // phones (and reduced-motion devices): longer, so the name can be read
const HEADLINE_DELAY = 550;

function Hero() {
  const [stage, setStage] = useState(0); // 0 name showing, 1 name dropping, 2 headline in
  const [nameRisen, setNameRisen] = useState(false);
  useEffect(() => {
    if (!nameRisen) return;
    // Desktop keeps the quick hold; phones (and "reduce motion" devices) hold the name longer
    const mobile = window.matchMedia?.('(max-width: 639px)').matches;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const hold = mobile || reduce ? NAME_HOLD_MOBILE : NAME_HOLD;
    const t1 = setTimeout(() => setStage(1), hold);
    const t2 = setTimeout(() => setStage(2), hold + HEADLINE_DELAY);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [nameRisen]);
  return (
    <section id="hero" className="relative bg-white pt-14 sm:pt-16 lg:pt-18 pb-4">
      {/* Edge-spaced rounded banner */}
      <div className="mx-4 sm:mx-8 lg:mx-12 mt-2 mb-2 rounded-2xl sm:rounded-[32px] overflow-hidden relative h-[470px] sm:h-[525px] lg:h-[580px] bg-slate-900">
        <OptimizedImage
          src={PHOTOS.hero}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-[center_85%] scale-[1.05] origin-bottom"
          width={2048}
          height={768}
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
        />
        {/* Gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 via-30% to-transparent to-70%" />

        {/* Intro: giant name on the bottom of the photo, then it slides down and the headline takes its place */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {/* giant name, edge to edge, tails included */}
          <div
            aria-hidden={stage >= 1}
            className="absolute inset-x-0 bottom-0 px-5 sm:px-8 pb-6 sm:pb-4 transition-all duration-[600ms] ease-[cubic-bezier(0.6,0,0.3,1)]"
            style={{ transform: stage >= 1 ? 'translateY(110%)' : 'translateY(0)', opacity: stage >= 1 ? 0 : 1 }}
          >
            <GiantWordmark tone="light" fitTails onRisen={() => setNameRisen(true)} />
          </div>
          {/* headline comes in and stays */}
          <div className="absolute inset-0 flex flex-col items-center justify-end text-center px-6 pb-10 sm:px-12 sm:pb-12 lg:pb-14">
            <div
              className="transition-all duration-[700ms] ease-[cubic-bezier(0.2,0.9,0.2,1)]"
              style={{ transform: stage >= 2 ? 'translateY(0)' : 'translateY(24px)', opacity: stage >= 2 ? 1 : 0 }}
            >
              <HeroHeadline />
            </div>
          </div>
        </div>
      </div>

      {/* Customer Success Gallery directly under the banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8 mb-10 relative">
        <ScrollReveal delay={100}>
          
          {/* Official Registrations / Logos Section */}
          <div className="flex flex-row items-center justify-center gap-4 sm:gap-16 mb-8 pb-2 sm:mb-10 px-2">
            <div className="flex flex-col items-center group flex-1 sm:flex-initial">
              <img src="/images/dpiit-logo.png" alt="Startup India DPIIT Recognized" className="h-10 sm:h-14 object-contain opacity-90 group-hover:opacity-100 transition-all duration-500 hover:scale-105 mb-2" />
              <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Recognized By</span>
            </div>
            
            <div className="w-px h-12 sm:h-16 bg-slate-200 flex-shrink-0"></div>
            
            <div className="flex flex-col items-center group flex-1 sm:flex-initial">
              <img src="/images/msme-udyam.jpeg" alt="MSME Udyam Registered" className="h-10 sm:h-14 object-contain opacity-90 group-hover:opacity-100 transition-all duration-500 hover:scale-105 mix-blend-multiply mb-2" />
              <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Registered With</span>
            </div>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none">
              Real Growth. Real Customers.
            </h2>
          </div>
        </ScrollReveal>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: WhatsApp Leads Ads (2/3 Split Width) */}
          <ScrollReveal delay={150} className="lg:col-span-2">
            <div className="group relative bg-navy-50 rounded-3xl border border-navy-100 hover:border-emerald-300 hover:-translate-y-1 transition-all duration-500 flex flex-col md:flex-row h-full min-h-[380px] overflow-hidden">
              
              {/* Soft colorful gradient spotlight backdrop */}
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gradient-to-br from-emerald-50/60 to-teal-50/20 blur-3xl pointer-events-none -z-10" />
              
              {/* Left Side: Full-Bleed Portrait */}
              <div className="w-full md:w-5/12 h-64 md:h-auto relative flex-shrink-0 overflow-hidden bg-slate-50 border-r border-navy-100/60">
                <OptimizedImage 
                  src="/images/customer_marketing.png" 
                  alt="Anita Sen"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  width={1024}
                  height={695}
                  sizes="(max-width: 1024px) 100vw, 660px"
                />
              </div>

              {/* Right Side: Content */}
              <div className="w-full md:w-7/12 p-8 flex flex-col justify-between relative z-10">
                <div>
                  {/* Service taken - BIG AND BOLD */}
                  <div className="mb-6">
                    <span className="text-[11px] font-extrabold text-emerald-600 uppercase tracking-widest block mb-1">Service Taken</span>
                    <h3 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent leading-none">
                      WHATSAPP LEAD ADS
                    </h3>
                  </div>

                  <div className="w-full h-px bg-slate-100 my-4" />

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-slate-800 font-extrabold text-base">Anita Sen</h3>
                      <p className="text-slate-500 text-xs font-semibold">Founder, Sen E-Commerce</p>
                    </div>
                    <p className="text-slate-600 text-sm font-medium leading-relaxed">
                      Gets 100+ inquiries daily directly on WhatsApp, removing manual sales follow-ups.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Client Impact</span>
                  <span className="px-4 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 font-black text-xl tracking-tight border border-emerald-100">
                    +120% Leads
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Custom Software (1/3 Width Card) */}
          <ScrollReveal delay={250} className="lg:col-span-1">
            <div className="group relative bg-navy-50 rounded-3xl border border-navy-100 hover:border-cyan-300 hover:-translate-y-1 transition-all duration-500 flex flex-col h-full justify-between overflow-hidden">
              
              {/* Soft colorful gradient spotlight backdrop */}
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-br from-cyan-50/60 to-blue-50/20 blur-3xl pointer-events-none -z-10" />

              {/* Top Full-Bleed Image */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-50 border-b border-navy-100/60 flex-shrink-0">
                <OptimizedImage 
                  src="/images/customer_software.png" 
                  alt="Rajesh Kumar"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  width={884}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>

              {/* Bottom Content */}
              <div className="p-8 flex-grow flex flex-col justify-between relative z-10">
                <div>
                  {/* Service taken - BIG AND BOLD */}
                  <div className="mb-4">
                    <span className="text-[11px] font-extrabold text-cyan-600 uppercase tracking-widest block mb-1">Service Taken</span>
                    <h3 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent leading-none">
                      BILLING PORTAL
                    </h3>
                  </div>

                  <div className="w-full h-px bg-slate-100 my-3" />

                  <div className="space-y-3">
                    <div>
                      <h3 className="text-slate-800 font-extrabold text-base">Rajesh Kumar</h3>
                      <p className="text-slate-500 text-xs font-semibold">Owner, Kumar Retail Chains</p>
                    </div>
                    <p className="text-slate-600 text-sm font-medium leading-relaxed">
                      Saves 15 hours of manual register bookkeeping weekly with automated invoice entries.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Client Impact</span>
                  <span className="px-3.5 py-1.5 rounded-xl bg-cyan-50 text-cyan-700 font-black text-sm tracking-tight border border-cyan-100">
                    15+ Hrs Saved
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3: SaaS Platforms (3/3 Full-Width Banner) */}
          <ScrollReveal delay={350} className="lg:col-span-3">
            <div className="group relative bg-navy-50 rounded-3xl border border-navy-100 hover:border-violet-300 hover:-translate-y-1 transition-all duration-500 flex flex-col md:flex-row h-full min-h-[320px] overflow-hidden">
              
              {/* Soft colorful gradient spotlight backdrop */}
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-br from-violet-50/60 to-fuchsia-50/20 blur-3xl pointer-events-none -z-10" />

              {/* Left Content */}
              <div className="w-full md:w-8/12 p-8 flex flex-col justify-between order-2 md:order-1 relative z-10">
                <div>
                  {/* Service taken - BIG AND BOLD */}
                  <div className="mb-6">
                    <span className="text-[11px] font-extrabold text-violet-600 uppercase tracking-widest block mb-1">Service Taken</span>
                    <h3 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent leading-none">
                      MULTI-TENANT SAAS
                    </h3>
                  </div>

                  <div className="w-full h-px bg-slate-100 my-4" />

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-slate-800 font-extrabold text-base">Dr. Anjali Mehta</h3>
                      <p className="text-slate-500 text-xs font-semibold">Director, Mehta Clinics</p>
                    </div>
                    <p className="text-slate-600 text-sm font-medium leading-relaxed">
                      Hosts records securely and automates clinic bookings across 5+ hospital locations.
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Client Impact</span>
                  <span className="px-4 py-1.5 rounded-xl bg-violet-50 text-violet-700 font-black text-xl tracking-tight border border-violet-100">
                    99.9% Uptime
                  </span>
                </div>
              </div>

              {/* Right Side: Full-Bleed Portrait */}
              <div className="w-full md:w-4/12 h-64 md:h-auto relative flex-shrink-0 order-1 md:order-2 overflow-hidden bg-slate-50 border-l border-navy-100/60">
                <OptimizedImage 
                  src="/images/customer_saas.png" 
                  alt="Dr. Anjali Mehta"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  width={1024}
                  height={695}
                  sizes="(max-width: 1024px) 100vw, 660px"
                />
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}

// ─── CallEasy Section (Premium App Showcase) ───
function DigityzeCalling() {
  return (
    <section id="calleasy-crm" className="py-10 sm:py-12 bg-gradient-to-r from-[#001a33] via-[#003d7a] to-[#001a33] bg-[length:200%_200%] animate-[gradient-shift_8s_ease_infinite] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* The Premium Showcase Box */}
        <div className="relative rounded-[40px] overflow-hidden px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 group">
          
          {/* Background layer to prevent backdrop-blur clipping bugs */}
          <div className="absolute inset-0 rounded-[40px] bg-[#0a0a0a] border border-[#1f1f1f] shadow-[0_0_50px_rgba(0,0,0,0.8)] -z-10" />

          {/* Watermark Logo in Background */}
          <div className="absolute -bottom-40 -left-20 pointer-events-none z-0 opacity-[0.02]">
            <img src="/images/callEasy logo icon.png" alt="" className="w-[600px] lg:w-[800px] h-auto object-contain brightness-0 invert" />
          </div>
          
          {/* Glowing Orbs inside the card */}
          <div className="absolute top-0 left-0 w-[800px] h-[400px] bg-lime-500/10 rounded-full blur-[100px] pointer-events-none transition-opacity duration-700 group-hover:opacity-70 opacity-40" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[500px] bg-green-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 relative z-10">
            
            {/* Left Column: Copy & CTA */}
            <div className="lg:col-span-7 text-left pb-12 lg:pb-16 flex flex-col justify-center h-full">
              <ScrollReveal>
                <div className="mb-0 flex justify-start -mt-2 lg:-mt-6">
                  <img src="/images/callEasy logo.png" alt="CallEasy Logo" className="h-14 sm:h-20 w-auto object-contain drop-shadow-[0_0_15px_rgba(163,230,53,0.3)] -ml-2 lg:-ml-4" />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <h2 className="font-black text-white leading-[1.1] tracking-tight mb-8">
                  <span className="block text-xl sm:text-2xl font-bold text-zinc-300 tracking-normal mb-2">India's most needed</span>
                  <span className="block text-3xl sm:text-4xl lg:text-4xl xl:text-5xl">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-green-500 drop-shadow-[0_0_30px_rgba(163,230,53,0.2)]">Calling Partner</span> for MSMEs
                  </span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="flex flex-col items-start gap-4 mb-10">
                  <p className="text-zinc-500 text-xs sm:text-sm font-bold uppercase tracking-widest">Seamlessly Integrated With</p>
                  <div className="flex flex-wrap items-center gap-6 sm:gap-8 bg-[#111111]/80 backdrop-blur-md py-3 px-6 rounded-2xl border border-[#222]">
                    <img src="https://cdn.simpleicons.org/meta/0668E1" alt="Meta" className="h-4 sm:h-5 hover:scale-110 transition-transform duration-300" />
                    <img src="https://www.vectorlogo.zone/logos/google/google-icon.svg" alt="Google" className="h-5 sm:h-6 hover:scale-110 transition-transform duration-300" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="h-6 sm:h-7 hover:scale-110 transition-transform duration-300" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" alt="Gmail" className="h-4 sm:h-5 hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <Link
                  to="/calleasy"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-lime-400 to-green-500 text-black font-extrabold text-lg rounded-full hover:from-lime-300 hover:to-green-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(163,230,53,0.5)] group/btn"
                >
                  Get CallEasy Now
                  <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </ScrollReveal>

            </div>

            {/* Right Column: UI Mockup */}
            <div className="lg:col-span-5 relative w-full h-full flex flex-col items-center lg:items-start justify-end pt-8 lg:pt-16 overflow-hidden lg:overflow-visible">
              <ScrollReveal delay={400} className="relative w-full max-w-[500px] lg:w-[600px] lg:max-w-none lg:-ml-10 mx-auto">
                
                {/* Floating Feature Cards */}
                <div className="hidden md:flex absolute lg:left-6 -top-16 lg:-top-24 z-20 flex-row gap-4 lg:gap-6 scale-75 lg:scale-100 origin-bottom">
                  {/* Card 1 */}
                  <div className="animate-[bounce_6s_infinite] bg-[#111111]/90 backdrop-blur-xl border border-lime-500/20 p-4 rounded-2xl shadow-[0_0_30px_rgba(163,230,53,0.15)] flex items-center gap-4">
                    <div className="flex items-center gap-2.5">
                        <img src="https://cdn.simpleicons.org/meta/0668E1" className="w-5 h-5 object-contain" alt="Meta" />
                        <img src="https://www.vectorlogo.zone/logos/google/google-icon.svg" className="w-5 h-5 object-contain" alt="Google" />
                    </div>
                    <div className="text-left border-l border-zinc-700 pl-3">
                      <p className="text-white font-bold text-sm">Direct Lead Sync</p>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="animate-[bounce_7s_infinite] bg-[#111111]/90 backdrop-blur-xl border border-green-500/20 p-4 rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.15)] flex items-center gap-4">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-6 h-6 object-contain ml-1" alt="WhatsApp" />
                    <div className="text-left border-l border-zinc-700 pl-3">
                      <p className="text-white font-bold text-sm">Native WhatsApp</p>
                    </div>
                  </div>
                </div>

                {/* Mockup Image */}
                <div className="relative rounded-t-3xl border-t border-x border-[#222222] shadow-[0_0_80px_rgba(163,230,53,0.15)] bg-[#0a0a0a] translate-y-0 group-hover:-translate-y-4 transition-transform duration-1000 ease-out flex justify-center w-full mt-auto">
                  <img
                    src="/images/callEasy ui.png"
                    alt="CallEasy CRM Dashboard"
                    className="w-full h-auto object-cover scale-[1.02] rounded-t-2xl drop-shadow-2xl transform origin-bottom"
                  />
                  {/* Subtle Gradient overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
                </div>

              </ScrollReveal>
            </div>

          </div>
        </div>

        {/* Powered by Signature below the card */}
        <ScrollReveal delay={500}>
          <div className="mt-12 flex justify-center items-center gap-1.5 opacity-70 hover:opacity-100 transition-opacity duration-300">
            <span className="text-zinc-300 text-sm font-light font-sans mr-1">by</span>
            <img src="/digityze logo white.png" alt="Digityze Logo" className="h-5 sm:h-6 w-auto object-contain drop-shadow-md -mr-1" />
            <span className="text-white font-light text-sm tracking-wide font-sans">Digityze International™</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ─── Global Reach / Country Scale ───
function GlobalReach() {
  const countries = [
    {
      name: 'India',
      hub: 'Engineering HQ',
      flag: (
        <svg className="w-10 h-7 rounded border border-slate-200/50" viewBox="0 0 900 600">
          <rect width="900" height="200" fill="#FF9933"/>
          <rect y="200" width="900" height="200" fill="#FFFFFF"/>
          <rect y="400" width="900" height="200" fill="#128807"/>
          <circle cx="450" cy="300" r="60" fill="none" stroke="#000080" strokeWidth="6"/>
          <circle cx="450" cy="300" r="10" fill="#000080"/>
        </svg>
      )
    },
    {
      name: 'United States',
      hub: 'Commercial Ops',
      flag: (
        <svg className="w-10 h-7 rounded border border-slate-200/50" viewBox="0 0 19 10">
          <rect width="19" height="10" fill="#B22234"/>
          <rect y="0.77" width="19" height="0.77" fill="#FFFFFF"/>
          <rect y="2.31" width="19" height="0.77" fill="#FFFFFF"/>
          <rect y="3.85" width="19" height="0.77" fill="#FFFFFF"/>
          <rect y="5.38" width="19" height="0.77" fill="#FFFFFF"/>
          <rect y="6.92" width="19" height="0.77" fill="#FFFFFF"/>
          <rect y="8.46" width="19" height="0.77" fill="#FFFFFF"/>
          <rect width="7.6" height="5.38" fill="#3C3B6E"/>
          <circle cx="1.0" cy="1.0" r="0.15" fill="#FFFFFF"/>
          <circle cx="2.5" cy="1.0" r="0.15" fill="#FFFFFF"/>
          <circle cx="4.0" cy="1.0" r="0.15" fill="#FFFFFF"/>
          <circle cx="5.5" cy="1.0" r="0.15" fill="#FFFFFF"/>
          <circle cx="6.6" cy="1.0" r="0.15" fill="#FFFFFF"/>
          <circle cx="1.75" cy="2.2" r="0.15" fill="#FFFFFF"/>
          <circle cx="3.25" cy="2.2" r="0.15" fill="#FFFFFF"/>
          <circle cx="4.75" cy="2.2" r="0.15" fill="#FFFFFF"/>
          <circle cx="6.0" cy="2.2" r="0.15" fill="#FFFFFF"/>
          <circle cx="1.0" cy="3.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="2.5" cy="3.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="4.0" cy="3.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="5.5" cy="3.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="6.6" cy="3.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="1.75" cy="4.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="3.25" cy="4.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="4.75" cy="4.4" r="0.15" fill="#FFFFFF"/>
          <circle cx="6.0" cy="4.4" r="0.15" fill="#FFFFFF"/>
        </svg>
      )
    },
    {
      name: 'United Kingdom',
      hub: 'Client Support',
      flag: (
        <svg className="w-10 h-7 rounded border border-slate-200/50" viewBox="0 0 20 10">
          <rect width="20" height="10" fill="#00247D"/>
          <path d="M0,0 L20,10 M0,10 L20,0" stroke="#FFFFFF" strokeWidth="2"/>
          <path d="M0,0 L20,10 M0,10 L20,0" stroke="#CF142B" strokeWidth="1"/>
          <path d="M10,0 V10 M0,5 H20" stroke="#FFFFFF" strokeWidth="3.5"/>
          <path d="M10,0 V10 M0,5 H20" stroke="#CF142B" strokeWidth="2"/>
        </svg>
      )
    },
    {
      name: 'United Arab Emirates',
      hub: 'Deployment Hub',
      flag: (
        <svg className="w-10 h-7 rounded border border-slate-200/50" viewBox="0 0 2 1">
          <rect width="2" height="1" fill="#FFFFFF"/>
          <rect width="2" height="0.333" fill="#00732F"/>
          <rect y="0.333" width="2" height="0.333" fill="#FFFFFF"/>
          <rect y="0.667" width="2" height="0.333" fill="#000000"/>
          <rect width="0.5" height="1" fill="#FF0000"/>
        </svg>
      )
    },
    {
      name: 'Singapore',
      hub: 'APAC Infra Hub',
      flag: (
        <svg className="w-10 h-7 rounded border border-slate-200/50" viewBox="0 0 3 2">
          <rect width="3" height="1" fill="#ED2939"/>
          <rect y="1" width="3" height="1" fill="#FFFFFF"/>
          <path d="M0.5 0.35 A 0.25 0.25 0 0 0 0.5 0.85 A 0.22 0.22 0 0 1 0.56 0.35 A 0.25 0.25 0 0 0 0.5 0.35 Z" fill="#FFFFFF"/>
          <circle cx="0.70" cy="0.45" r="0.03" fill="#FFFFFF"/>
          <circle cx="0.78" cy="0.52" r="0.03" fill="#FFFFFF"/>
          <circle cx="0.74" cy="0.62" r="0.03" fill="#FFFFFF"/>
          <circle cx="0.64" cy="0.62" r="0.03" fill="#FFFFFF"/>
          <circle cx="0.60" cy="0.52" r="0.03" fill="#FFFFFF"/>
        </svg>
      )
    }
  ];

  return (
    <section id="global-reach" className="bg-white pt-16 sm:pt-20 pb-6 overflow-hidden">
      {/* Headings */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-2">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none">
            Global Scale, Local Precision
          </h2>
        </ScrollReveal>
      </div>

      {/* Centered Map (Spans wider) */}
      <div className="max-w-[90rem] mx-auto px-4 sm:px-8 lg:px-12 mt-4 sm:mt-6">
        <ScrollReveal>
          {/* The map file is square with empty space above and below: crop to the map itself */}
          <div className="relative w-full max-w-5xl mx-auto aspect-[1024/520] overflow-hidden">
            <OptimizedImage
              src="/images/world_map_highlighted.png"
              alt="World map highlighting India, United States, United Arab Emirates, United Kingdom, and Singapore"
              className="absolute inset-0 w-full h-full object-cover object-center select-none mix-blend-multiply hover:scale-[1.02] transition-transform duration-700 ease-out"
              width={1024}
              height={1024}
              draggable={false}
              sizes="(max-width: 768px) 100vw, 90vw"
            />
          </div>
        </ScrollReveal>
      </div>

      {/* Countries list */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 sm:mt-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal delay={100}>
            {/* Endless horizontal loop: the list is rendered twice and slides by half its width */}
            <div className="overflow-hidden pt-2 pb-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex w-max animate-marquee [animation-duration:30s] hover:[animation-play-state:paused]">
              {[...countries, ...countries].map((country, idx) => (
                <div key={idx} className="pr-4 flex-shrink-0" aria-hidden={idx >= countries.length || undefined}>
                <div
                  className="bg-white rounded-2xl border border-slate-100 px-6 py-4 flex items-center gap-4 hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 group"
                >
                  <div className="w-14 h-9.5 flex items-center justify-center rounded overflow-hidden bg-slate-50 border border-slate-100 group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
                    {country.flag}
                  </div>
                  <div className="text-left">
                    <h3 className="text-slate-800 font-extrabold text-sm leading-none">{country.name}</h3>
                  </div>
                </div>
                </div>
              ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

// ─── Main Services Provided ───
function MainServices() {
  const serviceShowcase = [
    {
      num: '01',
      title: 'BUSINESS CONSULTING',
      image: '/images/client_presentation.png',
      badge: 'Consult & Strategise',
      span: 'lg:col-span-7 md:col-span-2',
      height: 'h-[440px]',
      tags: ['Workflow Mapping', 'Friction Audits', 'Modernization Plans']
    },
    {
      num: '02',
      title: 'BRAND BUILDING',
      image: '/images/executive_leader.png',
      badge: 'Brand Authority',
      span: 'lg:col-span-5 md:col-span-1',
      height: 'h-[440px]',
      tags: ['Corporate Identity', 'Market Positioning', 'Authority Building']
    },
    {
      num: '03',
      title: 'UI/UX DESIGN',
      image: '/images/team_collaboration.png',
      badge: 'Design Excellence',
      span: 'lg:col-span-5 md:col-span-1',
      height: 'h-[440px]',
      tags: ['Clean Interfaces', 'Interactive Prototypes', 'Mobile-First Layouts']
    },
    {
      num: '04',
      title: 'SOFTWARE DEVELOPMENT',
      image: '/images/customer_software.png',
      position: 'object-[center_45%]',
      badge: 'Custom Engineering',
      span: 'lg:col-span-7 md:col-span-2',
      height: 'h-[440px]',
      tags: ['Custom Portals', 'API Integrations', 'Secure Cloud Hosting']
    },
    {
      num: '05',
      title: 'DIGITAL MARKETING',
      image: '/images/digital_marketing_landscape.png',
      badge: 'Acquisition & Scale',
      span: 'lg:col-span-12 md:col-span-2',
      height: 'h-[380px]',
      position: 'object-bottom',
      tags: ['WhatsApp Lead Ads', 'Social Funnels', 'Targeted Ad Campaigns']
    }
  ];

  return (
    <section id="main-services" className="bg-white py-12 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-50/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headings */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none">
              Consultation <span className="gradient-text-brand">Streams</span>
            </h2>
          </ScrollReveal>
        </div>

        {/* Premium Zigzag Bento Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {serviceShowcase.map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 100} className={`${item.span}`}>
              <div className={`relative ${item.height} rounded-[36px] overflow-hidden group border border-navy-100 bg-navy-50 hover:border-brand-accent/30 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.3,1)]`}>
                
                {/* Background Image of happy Indian users/clients */}
                <OptimizedImage
                  src={item.image}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-cover ${item.position || 'object-top'} transition-all duration-700 ease-out group-hover:scale-[1.025] brightness-[0.9]`}
                  width={1024}
                  height={1024}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 60vw"
                />
                
                {/* Rich Gradient Overlay for high text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 via-35% to-transparent to-65%" />
                

                {/* Bottom content with Title, Bullet Tags & Button */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col justify-end text-left z-10">
                  <h3 className="text-[20px] sm:text-2xl lg:text-[28px] font-black text-white leading-[1.1] tracking-tight mb-4">
                    {item.title}
                  </h3>
                  

                  {/* Case Studies Button */}
                  <Link
                    to="/case-studies"
                    className="inline-flex items-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-brand-primary text-white hover:bg-brand-accent transition-colors duration-300 w-fit group/btn"
                  >
                    Case Studies
                    <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 ml-1.5 sm:ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Rolls a value like "14+", "+85%" or "-30%" from the previous slide's number to this one
const numberIn = (v) => {
  const m = String(v).match(/\d+/);
  return m ? parseInt(m[0], 10) : 0;
};
function CountUp({ value, from, run, duration = 1200 }) {
  const match = String(value).match(/^([^\d]*)(\d+)(.*)$/);
  const target = match ? parseInt(match[2], 10) : 0;
  const start0 = numberIn(from);
  const hasNumber = Boolean(match);
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!hasNumber || !run) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setN(Math.round(start0 + (target - start0) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, start0, duration, hasNumber]);

  if (!match) return value;
  return `${match[1]}${n}${match[3]}`;
}

// ─── How Industries Benefit (Sectors Served) ───
function IndustriesBenefit() {
  const sectorsServed = [
    {
      title: 'Clinics & Healthcare',
      icon: 'healthcare',
      image: '/images/executive_leader.png',
      category: 'Services & Finance',
      metrics: {
        campaigns: '14+',
        websites: '8+',
        apps: '6+',
        crms: '3+',
        growth: '+85%'
      }
    },
    {
      title: 'Retail Stores & Shops',
      icon: 'retail',
      image: '/images/customer_software.png',
      category: 'Retail & Commerce',
      metrics: {
        campaigns: '32+',
        websites: '15+',
        apps: '12+',
        crms: '4+',
        growth: '+45%'
      }
    },
    {
      title: 'Transports & Cargo',
      icon: 'logistics',
      image: '/images/tech_infrastructure.png',
      category: 'Logistics & Manufacturing',
      metrics: {
        campaigns: '8+',
        websites: '4+',
        apps: '5+',
        crms: '3+',
        growth: '+60%'
      }
    },
    {
      title: 'E-Commerce Brands',
      icon: 'ecommerce',
      image: '/images/customer_marketing.png',
      category: 'Retail & Commerce',
      metrics: {
        campaigns: '45+',
        websites: '6+',
        apps: '3+',
        crms: '5+',
        growth: '+120%'
      }
    },
    {
      title: 'Factories & Mfg',
      icon: 'manufacturing',
      image: '/images/factory_platform.png',
      category: 'Logistics & Manufacturing',
      metrics: {
        campaigns: '12+',
        websites: '3+',
        apps: '8+',
        crms: '4+',
        growth: '-30%'
      }
    },
    {
      title: 'Finance & Banking',
      icon: 'finance',
      image: '/images/strategy_session.png',
      category: 'Services & Finance',
      metrics: {
        campaigns: '15+',
        websites: '5+',
        apps: '4+',
        crms: '2+',
        growth: '+50%'
      }
    },
    {
      title: 'Schools & Colleges',
      icon: 'education',
      image: '/images/institute_success.png',
      category: 'Services & Finance',
      metrics: {
        campaigns: '9+',
        websites: '4+',
        apps: '6+',
        crms: '3+',
        growth: '99%'
      }
    },
    {
      title: 'Real Estate & Property',
      icon: 'real-estate',
      image: '/images/design_workstation.png',
      category: 'Retail & Commerce',
      metrics: {
        campaigns: '18+',
        websites: '10+',
        apps: '5+',
        crms: '4+',
        growth: '+40%'
      }
    }
  ];

  const total = sectorsServed.length;
  const [slide, setSlide] = useState({ active: 0, prev: 0 });
  const { active, prev } = slide;
  const setActive = (next) =>
    setSlide(s => ({ prev: s.active, active: typeof next === 'function' ? next(s.active) : next }));
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const handlePrev = () => setActive(i => (i - 1 + total) % total);
  const handleNext = () => setActive(i => (i + 1) % total);

  // Auto-advance in an endless loop; the timer restarts after any manual change
  useEffect(() => {
    const t = setTimeout(() => setActive(i => (i + 1) % total), 3500);
    return () => clearTimeout(t);
  }, [active, total]);

  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 50) handleNext();
    else if (distance < -50) handlePrev();
    setTouchStart(null);
    setTouchEnd(null);
  };

  return (
    <section id="sectors-served" className="pt-14 pb-12 overflow-hidden bg-[radial-gradient(900px_520px_at_85%_0%,rgba(0,116,237,0.28),transparent_70%),linear-gradient(180deg,#003366_0%,#001a33_100%)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headings */}
        <div className="text-center mb-10">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white">
              Industry Domains We Serve
            </h2>
          </ScrollReveal>
        </div>

        {/* Extraordinary Carousel Container */}
        <div className="relative select-none">
          

          {/* Slider Viewport */}
          <div 
            className="overflow-hidden w-full rounded-[36px]"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="flex flex-col lg:flex-row items-stretch select-none">

              {/* Sector photos: cross-fade */}
              <div className="w-full lg:w-1/2 flex-shrink-0 h-56 sm:h-80 lg:h-auto lg:min-h-[480px] overflow-hidden relative">
                {sectorsServed.map((sector, idx) => (
                  <OptimizedImage 
                    key={idx}
                    src={sector.image} 
                    alt={idx === active ? sector.title : ''} 
                    aria-hidden={idx !== active}
                    className={`absolute inset-0 w-full h-full object-cover ${idx === active ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                    style={{
                      transitionProperty: 'opacity, transform',
                      transitionTimingFunction: 'ease-out',
                      // fade 1s; slow 4s zoom-out while shown, reset only after it has faded away
                      transitionDuration: idx === active ? '1000ms, 4000ms' : '1000ms, 0ms',
                      transitionDelay: idx === active ? '0ms, 0ms' : '0ms, 1000ms',
                    }}
                    width={1024}
                    height={570}
                    draggable={false}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ))}
              </div>

              {/* Sector details */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center p-6 sm:p-8 lg:p-12 bg-white">
                {/* Title: cross-fade */}
                <div className="grid mb-6 sm:mb-10">
                  {sectorsServed.map((sector, idx) => (
                    <h3
                      key={idx}
                      aria-hidden={idx !== active}
                      className={`[grid-area:1/1] text-[22px] sm:text-3xl lg:text-4xl font-semibold text-brand-primary tracking-tight leading-tight transition-opacity duration-700 ease-in-out ${idx === active ? 'opacity-100' : 'opacity-0'}`}
                    >
                      {sector.title}
                    </h3>
                  ))}
                </div>

                {/* Numbers: stay in place and roll to the new values (no fade) */}
                <div className="grid grid-cols-2 gap-x-6 sm:gap-x-10 gap-y-6 sm:gap-y-9">
                  {[
                    ['Marketing', 'campaigns', 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z'],
                    ['Websites', 'websites', 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9'],
                    ['Apps', 'apps', 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z'],
                    ['CRMs', 'crms', 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4'],
                  ].map(([label, key, icon]) => (
                    <div key={label} className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-brand-accent/10 text-brand-accent flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                        </svg>
                      </div>
                      <div>
                        <p className="text-2xl sm:text-4xl font-medium text-brand-primary tracking-tight leading-none tabular-nums"><CountUp value={sectorsServed[active].metrics[key]} from={sectorsServed[prev].metrics[key]} run /></p>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-500">{label}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Growth */}
                <div className="mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-slate-500">Verified Growth</span>
                  <span className="inline-flex items-center gap-1.5 text-lg sm:text-2xl font-medium text-brand-accent tracking-tight">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <span className="tabular-nums"><CountUp value={sectorsServed[active].metrics.growth} from={sectorsServed[prev].metrics.growth} run /></span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          
          {/* Page Indicators */}
          <div className="flex items-center justify-center gap-4 mt-8">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous Industry"
            className="flex flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-white border border-slate-200 hover:border-brand-primary text-slate-700 hover:text-brand-primary rounded-full items-center justify-center transition-all duration-300 cursor-pointer shadow-none"
          >
            <svg className="w-5 h-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex items-center justify-center gap-1.5 sm:gap-2.5">
            {sectorsServed.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`transition-all duration-300 rounded-full flex items-center justify-center w-8 h-8 ${
                  active === idx 
                    ? 'bg-brand-primary/10' 
                    : 'bg-transparent hover:bg-slate-100 cursor-pointer'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              >
                <span className={`block rounded-full transition-all duration-300 ${active === idx ? 'w-5 h-2 bg-brand-primary' : 'w-2 h-2 bg-slate-300'}`} />
              </button>
            ))}
          </div>
          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            aria-label="Next Industry"
            className="flex flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-white border border-slate-200 hover:border-brand-primary text-slate-700 hover:text-brand-primary rounded-full items-center justify-center transition-all duration-300 cursor-pointer shadow-none"
          >
            <svg className="w-5 h-5 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          </div>

        </div>

        {/* View all button link */}
        <div className="text-center mt-12">
          <ScrollReveal delay={100}>
            <Link
              to="/industries"
              className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-white hover:text-brand-primary transition-all duration-300"
            >
              Explore Full Sector Details
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}

// ─── Customer Reviews / Testimonials ───
function CustomerReviews() {
  const reviews = [
    {
      quote: "Our billing queues disappeared within 3 days. Serving customers is now fast, and we collect cash register reports automatically.",
      author: "Rajesh Kumar",
      title: "Retail Store Owner",
      image: "/images/rajesh_kumar.png",
    },
    {
      quote: "The WhatsApp booking bot handles 80% of our daily appointments while we sleep. The support team handles updates immediately.",
      author: "Dr. Anjali Mehta",
      title: "Healthcare Specialist",
      image: "/images/anjali_mehta.png",
    },
    {
      quote: "Our dispatchers no longer receive constant calls. The live tracking links saved our logistics flow and pleased our global buyers.",
      author: "Vikram Singh",
      title: "Logistics Director",
      image: "/images/vikram_singh.png",
    },
  ];

  return (
    <section id="testimonials" className="bg-white pt-12 pb-14 relative overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-brand-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-blue-400/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-5 tracking-tight">
            Trusted by Business Owners
          </h2>

        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <ScrollReveal key={idx} delay={idx * 120}>
              <div className="relative rounded-[24px] overflow-hidden h-[480px] group cursor-default">
                {/* Full-bleed person image */}
                <OptimizedImage 
                  src={rev.image} 
                  alt={rev.author} 
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  width={811}
                  height={1024}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                {/* Subtle gradient only at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/50 via-40% to-transparent" />

                {/* Content at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed mb-4">
                    "{rev.quote}"
                  </p>
                  <h3 className="text-white font-bold text-lg">{rev.author}</h3>
                  <p className="text-blue-200 text-xs font-semibold tracking-wide uppercase mt-1">{rev.title}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section (Navy Contrast Block) ───
function CTASection() {
  return (
    <section id="cta-section" className="bg-white pt-10 pb-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative rounded-[28px] sm:rounded-[40px] mx-0 sm:mx-8 lg:mx-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] mt-8 md:mt-12">
            {/* Background Layer with Overflow Hidden for the gradient */}
            <div className="absolute inset-0 rounded-[28px] sm:rounded-[40px] bg-gradient-to-br from-brand-primary to-[#051130] overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[120px]" />
            </div>

            <div className="relative flex flex-col md:flex-row items-center justify-between px-5 py-8 sm:px-10 md:px-12 lg:px-16 lg:py-12 gap-6 sm:gap-8">
              
              {/* Breaking Out Cutout Image (Hidden on mobile, Desktop right) */}
              <div className="w-full md:w-5/12 hidden md:flex justify-center md:justify-end z-20 order-1 md:order-2 md:absolute md:bottom-0 md:-right-4 lg:right-4 xl:right-12 pointer-events-none">
                <div className="w-64 sm:w-96 md:w-[450px] lg:w-[550px] xl:w-[600px] h-auto -mt-32 sm:-mt-48 md:mt-0 relative flex items-end">
                  <OptimizedImage
                    src="/images/business_professional_cutout.png"
                    alt="Business Automation Expert"
                    className="w-full h-auto object-bottom pointer-events-auto scale-110 sm:scale-[1.25] md:scale-[1.35] lg:scale-[1.45] origin-bottom transition-transform duration-500 md:hover:scale-[1.38] lg:hover:scale-[1.48]"
                    width={600}
                    height={800}
                    sizes="(max-width: 768px) 256px, (max-width: 1024px) 450px, 600px"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="w-full md:w-7/12 text-center md:text-left z-10 order-2 md:order-1 pt-0 pb-0">
                
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-3 sm:mb-5 tracking-tight">
                  Ready to Automate <br className="hidden lg:block"/> Your Business?
                </h2>
                <p className="text-blue-100/90 text-[13px] sm:text-xl max-w-xl mb-6 sm:mb-8 leading-relaxed font-medium mx-auto md:mx-0">
                  Book a free call with our delivery leads to map your workflows and increase your daily profit margins.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 sm:px-8 sm:py-4.5 bg-white text-brand-primary font-bold sm:font-extrabold text-sm sm:text-lg rounded-xl sm:rounded-2xl
                      hover:bg-brand-accent hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_30px_-10px_rgba(37,99,235,0.5)] group"
                  >
                    Book Your Call
                    <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ─── Page Component ───
export default function Home() {
  return (
    <main>
      <SEO title="" description="Digityze International is a global technology and business transformation company helping organizations modernize and scale operations worldwide." url="/" />
      <Hero />
      <DigityzeCalling />
      <GlobalReach />
      <MainServices />
      <IndustriesBenefit />

      <CustomerReviews />
      <CTASection />
    </main>
  );
}
