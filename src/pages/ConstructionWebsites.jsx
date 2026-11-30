import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';
import SEO from '../components/common/SEO';
import ScrollReveal from '../components/common/ScrollReveal';

/* ------------------------------------------------------------------
   Construction Websites — outbound sales landing page for U.S.
   construction companies without a website.

   Personalised links: callers can send
     /construction-websites?company=Acme%20Builders
   and the headlines + mockups will show the prospect's own company name.

   Visual language: safety yellow + black, hazard stripes, blueprint grids,
   concrete greys, condensed signage type (Oswald, font-display).
------------------------------------------------------------------- */

const img = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

const PHOTOS = {
  crewOnSite: '1541888946425-d81bb19240f5',
  finishedHome: '1600585154340-be6161a56a0c',
  blueprint: '1503387762-592deb58ef4e',
  electrician: '1621905251189-08b45d6a269e',
  rebarCrew: '1504307651254-35680f356dfd',
  renovation: '1517581177682-a085bb7ffb15',
  villa: '1600596542815-ffad4c1539a9',
  crane: '1535732759880-bbd5c7265e3f',
};

const HAZARD = { backgroundImage: 'repeating-linear-gradient(-45deg,#facc15 0 18px,#0c0a09 18px 36px)' };
const BLUEPRINT_GRID = {
  backgroundImage:
    'linear-gradient(rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.09) 1px,transparent 1px),' +
    'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)',
  backgroundSize: '96px 96px,96px 96px,24px 24px,24px 24px',
};
const CONCRETE_GRID = {
  backgroundImage:
    'linear-gradient(rgba(12,10,9,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(12,10,9,.05) 1px,transparent 1px)',
  backgroundSize: '48px 48px',
};

const TRADES = [
  'General Contractors', 'Roofing', 'Remodeling', 'Concrete', 'Electrical', 'Plumbing',
  'HVAC', 'Home Builders', 'Framing', 'Painting', 'Landscaping', 'Excavation',
];

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA',
  'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR',
  'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
];

const INTERESTS = [
  'Website + free personalized demo',
  'Website only',
  'Website + custom software',
  'Just have questions',
];

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Only allow plain company-name characters from the URL, capped in length.
function cleanCompany(raw) {
  if (!raw) return '';
  return raw.replace(/[^\p{L}\p{N} &.,'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 60);
}

function scrollToForm() {
  document.getElementById('get-started')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourcompany';
}

/* ------------------------- Shared pieces ------------------------- */

function HazardBar({ className = 'h-3' }) {
  return <div className={className} style={HAZARD} aria-hidden="true" />;
}

/** Job-site sign style section label. */
function SignLabel({ children, tone = 'yellow' }) {
  const tones = {
    yellow: 'bg-yellow-400 text-stone-950',
    dark: 'bg-stone-950 text-yellow-400',
    outline: 'ring-2 ring-white/70 text-white',
  };
  return (
    <span className={`inline-block font-display uppercase tracking-[0.18em] text-xs sm:text-sm font-semibold px-3 py-1.5 ${tones[tone]}`}>
      {children}
    </span>
  );
}

function YellowButton({ children, className = '' }) {
  return (
    <button
      type="button"
      onClick={scrollToForm}
      className={`inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-4 whitespace-nowrap bg-yellow-400 text-stone-950 font-display uppercase tracking-wider text-base sm:text-lg font-semibold
        shadow-[6px_6px_0_0_#0c0a09] hover:shadow-[3px_3px_0_0_#0c0a09] hover:translate-x-[3px] hover:translate-y-[3px] transition-all ${className}`}
    >
      {children}
    </button>
  );
}

function Check({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="square" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  );
}

/* ---------------------------- Mockups ---------------------------- */

/** A fictional contractor homepage, rendered in code so it can carry any brand name. */
function SiteMockup({ brand, tagline, headline, photo, accent, eager = false }) {
  return (
    <div className="rounded-lg overflow-hidden bg-stone-900 shadow-2xl shadow-black/50 ring-1 ring-white/10">
      <div className="relative flex items-center gap-1.5 px-3 h-7 bg-stone-800">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="absolute left-1/2 -translate-x-1/2 text-[10px] text-stone-400 truncate max-w-[60%]">
          {slugify(brand)}.com
        </span>
      </div>
      <div className="relative aspect-[16/10] text-white">
        <img src={img(photo, 1400)} alt="" loading={eager ? 'eager' : 'lazy'} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/50" />
        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-[4%] py-[3%]">
          <span className="flex items-center gap-2 min-w-0">
            <span className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" style={{ background: accent }} />
            <span className="font-display font-semibold text-xs sm:text-sm tracking-wide truncate uppercase">{brand}</span>
          </span>
          <span className="hidden sm:flex items-center gap-5 text-[11px] font-semibold text-white/80">
            <span>Projects</span><span>Services</span><span>About</span><span>Contact</span>
          </span>
        </div>
        <div className="absolute bottom-0 inset-x-0 px-[5%] pb-[6%]">
          <span className="block text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.2em] mb-1.5" style={{ color: accent }}>
            {tagline}
          </span>
          <span className="block font-display uppercase text-lg sm:text-3xl font-semibold leading-[1.05] max-w-[75%]">{headline}</span>
          <span className="mt-3 sm:mt-4 inline-flex gap-2">
            <span className="text-[9px] sm:text-[11px] font-bold px-3 py-1.5 sm:px-4 sm:py-2 text-stone-950" style={{ background: accent }}>Free Estimate</span>
            <span className="text-[9px] sm:text-[11px] font-bold px-3 py-1.5 sm:px-4 sm:py-2 ring-1 ring-white/60">Our Work</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** A realistic phone showing the same fictional homepage. */
function PhoneMockup({ brand, photo, accent, className = '' }) {
  return (
    <div className={`rounded-[2.6rem] bg-black p-[7px] shadow-2xl shadow-black/60 ring-1 ring-white/15 ${className}`}>
      <div className="relative aspect-[9/19.5] rounded-[2.2rem] overflow-hidden text-white">
        <img src={img(photo, 700)} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/55" />
        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-6 pt-3 text-[10px] font-semibold">
          <span>9:41</span>
          <span className="absolute left-1/2 -translate-x-1/2 top-2.5 w-[34%] h-5 rounded-full bg-black" />
          <span className="w-3.5 h-2 rounded-sm bg-white/90" />
        </div>
        <div className="absolute top-10 inset-x-0 flex items-center justify-between gap-3 px-5">
          <span className="flex items-center gap-2 min-w-0">
            <span className="w-5 h-5 shrink-0" style={{ background: accent }} />
            <span className="font-display text-xs font-semibold uppercase tracking-wide truncate">{brand}</span>
          </span>
          <span className="flex flex-col gap-[3px]">
            <span className="w-4 h-0.5 bg-white" /><span className="w-4 h-0.5 bg-white" /><span className="w-4 h-0.5 bg-white" />
          </span>
        </div>
        <div className="absolute bottom-0 inset-x-0 px-5 pb-7">
          <span className="block text-[9px] font-bold uppercase tracking-[0.2em] mb-2" style={{ color: accent }}>Licensed &amp; Insured</span>
          <span className="block font-display uppercase text-[26px] font-semibold leading-[1.02] mb-5">Built Right.<br />Built to Last.</span>
          <span className="block py-3 text-center text-xs font-bold text-stone-950 mb-2" style={{ background: accent }}>Call Now</span>
          <span className="block py-3 text-center text-xs font-bold ring-1 ring-white/50">Free Estimate</span>
        </div>
        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1/3 h-1 rounded-full bg-white/80" />
      </div>
    </div>
  );
}

/** Blueprint-style callout: label + dashed leader line pointing at the mockup. */
function Callout({ label, className, up = false }) {
  return (
    <div className={`absolute flex ${up ? 'flex-col-reverse' : 'flex-col'} items-start ${className}`} aria-hidden="true">
      <span className="font-display uppercase tracking-widest text-[10px] sm:text-xs text-white bg-[#0a3161] ring-1 ring-white/60 px-2 py-1 whitespace-nowrap">
        {label}
      </span>
      <span className="ml-4 h-6 sm:h-8 border-l border-dashed border-white/80" />
    </div>
  );
}

/* ----------------------------- Form ------------------------------ */

const emptyForm = { fullName: '', company: '', email: '', phone: '', state: '', interest: INTERESTS[0], message: '' };

function LeadForm({ refCompany }) {
  const [form, setForm] = useState({ ...emptyForm, company: refCompany });
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStatus('sending');
    try {
      await addDoc(collection(db, 'constructionLeads'), {
        fullName: form.fullName.trim(),
        company: form.company.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        state: form.state,
        interest: form.interest,
        message: form.message.trim(),
        refCompany,
        source: 'construction-websites',
        createdAt: serverTimestamp(),
      });
      setStatus('done');
    } catch (err) {
      console.error('Failed to submit construction lead:', err);
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div className="text-center py-10">
        <div className="mx-auto w-16 h-16 bg-yellow-400 flex items-center justify-center mb-6">
          <Check className="w-8 h-8 text-stone-950" />
        </div>
        <h3 className="font-display uppercase text-3xl font-semibold text-stone-950 mb-3">Request received.</h3>
        <p className="text-stone-600 max-w-sm mx-auto">
          Thanks, {form.fullName.split(' ')[0]}. We'll call you within one business day to talk about your website.
        </p>
      </div>
    );
  }

  const input =
    'w-full px-4 py-3.5 bg-stone-100 border-2 border-stone-200 text-stone-950 placeholder:text-stone-400 ' +
    'focus:outline-none focus:border-stone-950 focus:bg-white transition text-base'; // 16px+ stops iOS zooming in on focus
  const label = 'block font-display uppercase tracking-wider text-xs font-semibold text-stone-600 mb-1.5';

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cw-name" className={label}>Your name *</label>
          <input id="cw-name" name="fullName" required maxLength={120} value={form.fullName} onChange={onChange} className={input} placeholder="John Smith" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="cw-company" className={label}>Company name *</label>
          <input id="cw-company" name="company" required maxLength={120} value={form.company} onChange={onChange} className={input} placeholder="Smith Construction LLC" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="cw-phone" className={label}>Phone *</label>
          <input id="cw-phone" name="phone" type="tel" required maxLength={30} value={form.phone} onChange={onChange} className={input} placeholder="(555) 123-4567" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="cw-email" className={label}>Email *</label>
          <input id="cw-email" name="email" type="email" required maxLength={254} value={form.email} onChange={onChange} className={input} placeholder="john@example.com" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="cw-state" className={label}>State</label>
          <select id="cw-state" name="state" value={form.state} onChange={onChange} className={input}>
            <option value="">Select…</option>
            {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cw-interest" className={label}>I'm interested in</label>
          <select id="cw-interest" name="interest" value={form.interest} onChange={onChange} className={input}>
            {INTERESTS.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="cw-message" className={label}>Your trade &amp; service area <span className="normal-case tracking-normal font-normal text-stone-400">(optional)</span></label>
        <textarea id="cw-message" name="message" rows={3} maxLength={2000} value={form.message} onChange={onChange} className={input} placeholder="e.g. Roofing & siding, Dallas–Fort Worth area" />
      </div>

      {(error || status === 'error') && (
        <p className="text-sm font-semibold text-red-600">
          {error || 'Something went wrong. Please try again, or email us at team@digityzeinternational.com.'}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending' || !form.fullName.trim() || !form.company.trim() || !form.phone.trim() || !form.email.trim()}
        className="w-full py-4 bg-yellow-400 text-stone-950 font-display uppercase tracking-wider text-xl font-semibold hover:bg-yellow-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? 'Sending…' : 'Get My Free Estimate →'}
      </button>
      <p className="text-xs text-stone-400 text-center">No obligation. No pressure. We never share your details.</p>
    </form>
  );
}

/* ----------------------------- Page ------------------------------ */

const BENEFITS = [
  { title: 'Show Your Work', text: 'Every finished job, front and center.', photo: PHOTOS.finishedHome },
  { title: 'Build Trust', text: 'Licensed, insured, reviewed. Prove it.', photo: PHOTOS.blueprint },
  { title: 'Win More Bids', text: 'Quote requests straight to your phone.', photo: PHOTOS.electrician },
  { title: 'Look Bigger', text: 'Outshine the competition down the road.', photo: PHOTOS.rebarCrew },
];

const SHOWCASE = [
  { trade: 'Roofing', brand: null, fallback: 'Northgate Roofing Co.', tagline: 'Roofing & Exteriors', headline: 'Roofs Built for Every Season.', photo: PHOTOS.crane, accent: '#ef4444' },
  { trade: 'Remodeling', brand: 'Cedar & Stone Remodeling', tagline: 'Kitchens · Baths · Additions', headline: 'Remodels That Feel Like Home.', photo: PHOTOS.renovation, accent: '#22c55e' },
  { trade: 'Home Builder', brand: 'Bluepeak Custom Homes', tagline: 'Custom Home Builder', headline: 'Your Dream Home, Built Right.', photo: PHOTOS.finishedHome, accent: '#3b82f6' },
  { trade: 'Commercial', brand: 'Ironline Builders', tagline: 'Commercial Construction', headline: 'On Time. On Budget. Every Job.', photo: PHOTOS.rebarCrew, accent: '#facc15' },
];

const PHASES = [
  ['Survey', 'Tell us about your business: a quick call or the form below.'],
  ['Blueprint', 'We design a free demo with your name, services and style.'],
  ['Build', 'You approve it. We build it, fast.'],
  ['Handover', 'Your site goes live. Customers start calling.'],
];

const LINE_ITEMS = [
  'Custom design for your trade',
  'Mobile-friendly on every phone',
  'Project photo gallery',
  'Click-to-call & estimate form',
  'Google-ready setup',
  'Your own .com domain',
];

export default function ConstructionWebsites() {
  const [params] = useSearchParams();
  const company = cleanCompany(params.get('company'));
  const yourBrand = company || 'Your Company';
  // Long company names get a smaller headline so whole words always fit on narrow phones.
  const longName = company.length > 20;

  // Sticky CTA: show after the hero, hide while the form is on screen.
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === heroRef.current) setPastHero(!e.isIntersecting);
        if (e.target === formRef.current) setFormVisible(e.isIntersecting);
      });
    }, { threshold: 0.05 });
    if (heroRef.current) io.observe(heroRef.current);
    if (formRef.current) io.observe(formRef.current);
    return () => io.disconnect();
  }, []);
  const showSticky = pastHero && !formVisible;

  return (
    <main className="bg-stone-950 overflow-hidden text-stone-950">
      <SEO
        title="Websites for Construction Companies from $1,000"
        description="Professional, mobile-friendly websites for U.S. contractors and construction companies. Show your projects, build trust and win more bids. Ask for a free personalized demo."
        url="/construction-websites"
        image={img(PHOTOS.crewOnSite, 1200)}
      />
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&display=swap" rel="stylesheet" />
      </Helmet>

      {/* 01 · Hero */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-center pt-24 pb-16 lg:pt-28">
        <img
          src={img(PHOTOS.crewOnSite, 2000)}
          alt="Construction crew on a job site"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-stone-950/95 via-stone-950/80 to-stone-950/55" />
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <SignLabel>{company ? `For ${company}` : 'Websites for Contractors'}</SignLabel>
            </div>
            <h1 className={`font-display uppercase font-bold text-white leading-[0.95] tracking-tight mb-9 break-words ${
              longName ? 'text-[min(44px,10.5vw)] sm:text-6xl lg:text-7xl' : 'text-[min(56px,13vw)] sm:text-7xl lg:text-[88px]'
            }`}>
              {company ? (
                <>Get {company} <span className="text-yellow-400">Online.</span></>
              ) : (
                <>Built for <span className="text-yellow-400">Builders.</span></>
              )}
            </h1>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-4">
              <YellowButton>Free Estimate →</YellowButton>
              <span className="text-left leading-none text-white">
                <span className="block font-display text-xs text-stone-400 uppercase tracking-[0.2em] mb-1">From</span>
                <span className="font-display text-3xl sm:text-4xl font-semibold">$1,000</span>
              </span>
            </div>
          </div>

          {/* Mobile: realistic phone. Desktop: browser + phone. */}
          <div className="relative flex justify-center lg:block">
            <PhoneMockup
              brand={company || 'Ironline Builders'}
              photo={PHOTOS.finishedHome}
              accent="#facc15"
              className="w-[240px] sm:w-[270px] lg:hidden"
            />
            <div className="hidden lg:block mr-16">
              <SiteMockup
                brand={company || 'Ironline Builders'}
                tagline="General Contractor"
                headline="Quality Construction You Can Count On."
                photo={PHOTOS.villa}
                accent="#facc15"
                eager
              />
            </div>
            <PhoneMockup
              brand={company || 'Ironline Builders'}
              photo={PHOTOS.finishedHome}
              accent="#facc15"
              className="hidden lg:block absolute -bottom-16 right-0 w-[190px]"
            />
          </div>
        </div>
      </section>

      {/* Trades ticker */}
      <HazardBar />
      <div className="bg-yellow-400 py-3 overflow-hidden" aria-label="Trades we build websites for">
        <div className="flex w-max animate-marquee">
          {[...TRADES, ...TRADES].map((t, i) => (
            <span key={i} className="font-display uppercase tracking-[0.15em] text-stone-950 text-lg font-semibold px-6 flex items-center gap-6 whitespace-nowrap">
              {t} <span className="w-2 h-2 bg-stone-950 rotate-45" />
            </span>
          ))}
        </div>
      </div>

      {/* 02 · Why a website */}
      <section className="py-20 sm:py-28 bg-stone-100" style={CONCRETE_GRID}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <SignLabel tone="dark">Why a website</SignLabel>
              <h2 className="mt-5 font-display uppercase text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
                Your Next Job Starts <br className="hidden sm:block" />With a <span className="inline-block bg-yellow-400 px-2 pt-1 leading-none">Search.</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BENEFITS.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 80}>
                <div className="group relative h-80 overflow-hidden bg-stone-900 shadow-[8px_8px_0_0_#0c0a09]">
                  <img src={img(b.photo, 800)} alt={b.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/30 to-transparent" />
                  <span className="absolute top-0 left-0 bg-yellow-400 text-stone-950 font-display font-bold text-lg px-3 py-1">0{i + 1}</span>
                  <div className="absolute bottom-0 p-6">
                    <h3 className="font-display uppercase text-3xl font-semibold text-white leading-none">{b.title}</h3>
                    <p className="text-stone-300 text-sm mt-2">{b.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · Showcase */}
      <HazardBar className="h-2" />
      <section className="py-20 sm:py-28 bg-stone-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <SignLabel>Sample builds</SignLabel>
              <h2 className="mt-5 font-display uppercase text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
                Built for <span className="text-yellow-400">Every Trade.</span>
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid lg:grid-cols-2 gap-x-8 gap-y-12">
            {SHOWCASE.map((s, i) => (
              <ScrollReveal key={s.trade} delay={(i % 2) * 100}>
                <SiteMockup
                  brand={s.brand || company || s.fallback}
                  tagline={s.tagline}
                  headline={s.headline}
                  photo={s.photo}
                  accent={s.accent}
                />
                <div className="mt-4 flex items-center gap-3">
                  <span className="w-3 h-3" style={{ background: s.accent }} />
                  <span className="font-display uppercase tracking-[0.2em] text-sm text-stone-300">{s.trade}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="text-center text-xs text-stone-500 mt-12">Sample designs. Brand names are for illustration.</p>
        </div>
      </section>

      {/* 04 · Personalized demo — blueprint */}
      <section className="relative py-20 sm:py-28 bg-[#0a3161] text-white" style={BLUEPRINT_GRID}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <ScrollReveal>
            <SignLabel tone="outline">Free · No obligation</SignLabel>
            <h2 className={`mt-5 font-display uppercase font-bold leading-[0.95] tracking-tight mb-6 break-words ${
              longName ? 'text-[min(40px,9.5vw)] sm:text-5xl lg:text-6xl' : 'text-[min(48px,12vw)] sm:text-6xl lg:text-7xl'
            }`}>
              We'll Draw Up <span className="text-yellow-400">{company ? `${company}'s` : 'Your'} Website.</span> Free.
            </h2>
            <p className="text-xl text-blue-100 mb-8">See it before you spend a dollar.</p>
            <ul className="space-y-3 mb-10">
              {['Your company name & logo', 'Your services & service area', 'Your project photos'].map((t) => (
                <li key={t} className="flex items-center gap-4 font-display uppercase tracking-wide text-lg">
                  <span className="w-7 h-7 bg-yellow-400 text-stone-950 flex items-center justify-center shrink-0"><Check /></span>
                  {t}
                </li>
              ))}
            </ul>
            <YellowButton>Request My Free Demo →</YellowButton>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="relative pt-14 pb-14">
              <Callout label="Your name" className="top-0 left-[4%]" />
              <Callout label="Your services" className="top-0 right-[6%] hidden sm:flex" />
              <SiteMockup
                brand={yourBrand}
                tagline="Licensed & Insured"
                headline={company ? `${company}. Built on Trust.` : 'Built on Trust.'}
                photo={PHOTOS.finishedHome}
                accent="#facc15"
              />
              <Callout label="Your projects" className="bottom-0 left-[30%]" up />
              <Callout label="Estimate button" className="bottom-0 right-[6%] hidden sm:flex" up />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How it works — build phases */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SignLabel tone="dark">The schedule</SignLabel>
            <h2 className="mt-5 font-display uppercase text-5xl sm:text-6xl font-bold leading-[0.95] tracking-tight">
              From Groundbreak <br className="sm:hidden" />to Go-Live.
            </h2>
          </div>
          <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {/* Steel beam */}
            <div className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-2" style={HAZARD} aria-hidden="true" />
            {PHASES.map(([t, d], i) => (
              <div key={t} className="relative text-center">
                <div className="relative mx-auto w-14 h-14 bg-stone-950 text-yellow-400 font-display text-2xl font-bold flex items-center justify-center mb-5 ring-4 ring-white">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display uppercase text-2xl font-semibold mb-2">{t}</h3>
                <p className="text-stone-500 text-sm max-w-[220px] mx-auto">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · Estimate + form */}
      <HazardBar />
      <section id="get-started" ref={formRef} className="relative py-20 sm:py-28 scroll-mt-20 bg-stone-900" style={BLUEPRINT_GRID}>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          {/* The estimate sheet */}
          <div className="text-white">
            <SignLabel>The estimate</SignLabel>
            <h2 className="mt-5 font-display uppercase text-5xl sm:text-6xl font-bold leading-[0.95] tracking-tight mb-8">
              Professional Websites Starting At
            </h2>
            <div className="border-2 border-white/20 bg-stone-950/70 p-6 sm:p-8">
              <div className="flex items-end justify-between border-b-2 border-dashed border-white/20 pb-5 mb-5">
                <span className="font-display uppercase tracking-[0.2em] text-stone-400 text-sm">Total from</span>
                <span className="font-display text-7xl sm:text-8xl font-bold text-yellow-400 leading-none">$1,000</span>
              </div>
              <ul className="space-y-3">
                {LINE_ITEMS.map((t) => (
                  <li key={t} className="flex items-baseline gap-3 text-sm sm:text-base">
                    <span className="text-stone-200">{t}</span>
                    <span className="flex-1 border-b border-dotted border-white/25 translate-y-[-4px]" />
                    <span className="font-display uppercase tracking-wider text-yellow-400 text-sm">Included</span>
                  </li>
                ))}
              </ul>
              <p className="text-stone-500 text-xs mt-6">Final price depends on your requirements and project scope.</p>
            </div>
          </div>

          {/* The form */}
          <div className="bg-white shadow-[10px_10px_0_0_#facc15]">
            <HazardBar className="h-2.5" />
            <div className="p-6 sm:p-10">
              <h3 className="font-display uppercase text-3xl sm:text-4xl font-bold leading-none mb-2">Request a Free Estimate</h3>
              <p className="text-stone-500 mb-7">We'll get back to you within one business day.</p>
              <LeadForm refCompany={company} />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky CTA */}
      <div
        className={`fixed z-40 transition-all duration-300 inset-x-0 bottom-0 p-3 bg-stone-950/95 backdrop-blur sm:inset-x-auto sm:bottom-6 sm:right-6 sm:p-0 sm:bg-transparent ${
          showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full sm:translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={scrollToForm}
          className="w-full sm:w-auto px-5 sm:px-7 py-4 whitespace-nowrap bg-yellow-400 text-stone-950 font-display uppercase tracking-wider text-base sm:text-lg font-semibold shadow-2xl hover:bg-yellow-300 transition"
        >
          Free Estimate · From $1,000 →
        </button>
      </div>
    </main>
  );
}
