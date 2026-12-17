import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'Why Us' },
  { path: '/services', label: 'Services' },
  { path: '/industries', label: 'Industries' },
  { path: '/platforms', label: 'Platforms' },
  { path: '/insights', label: 'Insights' },
  { path: '/case-studies', label: 'Case Studies' },
  { path: '/careers', label: 'Careers' },
  { path: '/contact', label: 'Contact' },
];

// Desktop: grouped navigation (Home lives on the logo)
const navGroups = [
  {
    label: 'Services',
    items: [
      { path: '/services', label: 'All Services' },
      { path: '/platforms', label: 'Platforms' },
    ],
  },
  { path: '/industries', label: 'Industries' },
  { path: '/case-studies', label: 'Case Studies' },
  { path: '/insights', label: 'Insights' },
  { path: '/about', label: 'Why Us' },
  { path: '/careers', label: 'Careers' },
  { path: '/contact', label: 'Contact' },
];

const linkBase = 'px-3 py-2 text-[15px] font-medium rounded-lg transition-all duration-300';
const linkIdle = 'text-brand-primary hover:text-brand-accent hover:bg-slate-50';
const linkActive = 'text-brand-primary bg-blue-50/80 font-semibold';

function NavDropdown({ group, isOpen, onOpen, onClose, onToggle }) {
  const location = useLocation();
  const groupActive = group.items.some((item) => location.pathname.startsWith(item.path));

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className={`${linkBase} inline-flex items-center gap-1 ${groupActive ? linkActive : linkIdle}`}
      >
        {group.label}
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* pt-2 keeps the hover area continuous between button and panel */}
      <div
        className={`absolute left-0 top-full pt-2 transition-all duration-200 ${
          isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
        }`}
      >
        <div className="min-w-[200px] rounded-xl bg-white border border-slate-100 shadow-lg shadow-slate-900/5 p-1.5">
          {group.items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-[15px] transition-colors ${
                  isActive ? 'bg-blue-50/80 text-brand-primary font-semibold' : 'text-brand-primary hover:bg-slate-50 hover:text-brand-accent'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const [openMenu, setOpenMenu] = useState(null);
  const desktopNavRef = useRef(null);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    if (!openMenu) return;
    const onPointer = (e) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => e.key === 'Escape' && setOpenMenu(null);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileOpen(false);
    setOpenMenu(null);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white/95 backdrop-blur-xl ${isMobileOpen ? 'bg-white' : ''}`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18">
            {/* Logo - Increased size and displayed in original colors */}
            <Link to="/" className="flex-shrink-0 relative z-50 py-1" id="nav-logo" onClick={() => setIsMobileOpen(false)}>
              <img
                src="/digityze logo 01.png"
                alt="Digityze International"
                className="h-10 sm:h-12 lg:h-14 w-auto transition-all"
                width={206}
                height={70}
              />
            </Link>

            {/* Desktop Navigation */}
            <div ref={desktopNavRef} className="hidden lg:flex items-center gap-1">
              {navGroups.map((group) =>
                group.items ? (
                  <NavDropdown
                    key={group.label}
                    group={group}
                    isOpen={openMenu === group.label}
                    onOpen={() => setOpenMenu(group.label)}
                    onClose={() => setOpenMenu(null)}
                    onToggle={() => setOpenMenu(group.label)}
                  />
                ) : (
                  <NavLink
                    key={group.path}
                    to={group.path}
                    id={`nav-${group.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}
                  >
                    {group.label}
                  </NavLink>
                )
              )}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <Link
                to="/contact"
                id="nav-cta"
                className="px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-lg 
                  hover:bg-brand-dark transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/20"
              >
                Book Consultation
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              id="mobile-menu-toggle"
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-slate-900 rounded-full transition-all duration-300 ${
                  isMobileOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-slate-900 rounded-full transition-all duration-300 ${
                  isMobileOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-slate-900 rounded-full transition-all duration-300 ${
                  isMobileOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay - Moved OUTSIDE header to escape backdrop-blur stacking context */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-white transition-all duration-500 ${
          isMobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-start h-full overflow-y-auto gap-2 px-8 pt-24 pb-12">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `text-2xl font-medium py-2.5 transition-all duration-300 ${
                  isActive ? 'text-brand-primary font-semibold' : 'text-brand-primary hover:text-brand-accent'
                }`
              }
              style={{
                transitionDelay: isMobileOpen ? `${i * 50}ms` : '0ms',
                transform: isMobileOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: isMobileOpen ? 1 : 0,
              }}
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsMobileOpen(false)}
            className="mt-6 px-8 py-3 bg-brand-primary text-white font-semibold rounded-lg 
              hover:bg-brand-dark transition-all duration-300 flex-shrink-0"
            style={{
              transitionDelay: isMobileOpen ? `${navLinks.length * 50}ms` : '0ms',
              transform: isMobileOpen ? 'translateY(0)' : 'translateY(20px)',
              opacity: isMobileOpen ? 1 : 0,
            }}
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </>
  );
}
