// src/components/navigation.js
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/portfolio_websitelogo.png';

const RESUME_URL = '/TanLiXinMelvin_Resume.pdf'; // the file lives in the "public" folder
const NAV_OFFSET = 72; // height of the fixed top bar, so headings aren't hidden under it

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Icon = ({ children }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

// Phone bottom bar: short labels so it stays slim
const tabs = [
  {
    id: 'about',
    label: 'About',
    icon: (
      <Icon>
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </Icon>
    ),
  },
  {
    id: 'experience',
    label: 'Work',
    icon: (
      <Icon>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </Icon>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: (
      <Icon>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </Icon>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: (
      <Icon>
        <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
        <path d="M22 6l-10 7L2 6" />
      </Icon>
    ),
  },
];

const tabLabel = {
  fontSize: 9,
  letterSpacing: '0.12em',
  fontFamily: "'JetBrains Mono', monospace",
  textTransform: 'uppercase',
};

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActive] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  // Border + highlighted link while scrolling the home page
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((l) => l.href.replace('#', ''));
      let current = 'home';
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = sections[i];
          break;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Landing on the home page with a #section (or after clicking the logo): scroll there
  useEffect(() => {
    if (location.pathname !== '/') return undefined;
    const id = location.state?.targetId || location.hash.slice(1);
    if (!id && !location.state?.top) return undefined;

    const timer = setTimeout(() => {
      let top = 0;
      if (id) {
        const el = document.getElementById(id);
        if (!el) return;
        top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET);
      }
      if (location.state?.jump) {
        // coming from another page: jump straight there instead of a long smooth scroll
        const html = document.documentElement;
        const prev = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, top);
        html.style.scrollBehavior = prev;
      } else {
        window.scrollTo({ top, behavior: 'smooth' });
      }
      if (location.hash) window.history.replaceState(null, '', '/');
    }, 80);
    return () => clearTimeout(timer);
  }, [location]);

  // id = 'about', 'experience'... or '' for the logo (top of the home page)
  const goTo = (e, id) => {
    e.preventDefault();
    const jump = location.pathname !== '/';
    if (id) navigate('/', { state: { targetId: id, jump } });
    else navigate('/', { state: { top: true, jump } });
  };

  return (
    <>
      <style>{`
        .nv-link{color:#8B949E;transition:color .3s}
        .nv-link:hover{color:#E6EDF3}
        .nv-link.on{color:#F59E0B}
        .nv-cta{color:#F59E0B;border:1px solid rgba(245,158,11,.4);transition:background .3s}
        .nv-cta:hover{background:rgba(245,158,11,.1)}
      `}</style>

      {/* ── Top bar ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 py-3"
        style={{
          backgroundColor: 'var(--void)',
          borderBottom: scrolled ? '1px solid rgba(245,158,11,0.2)' : '1px solid transparent',
          transition: 'border-color .3s',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="/" onClick={(e) => goTo(e, '')} className="flex items-center gap-2">
            <img src={logo} alt="Melvin Logo" className="w-8 h-8 object-contain" />
            <span
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#F59E0B',
              }}
            >
              MELVIN<span style={{ color: '#22D3EE' }}>.</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => {
              const id = href.replace('#', '');
              const active = activeSection === id;
              return (
                <li key={label}>
                  <a
                    href={`/${href}`}
                    onClick={(e) => goTo(e, id)}
                    className={`nv-link relative${active ? ' on' : ''}`}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 12,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        style={{ position: 'absolute', left: 0, right: 0, bottom: -4, height: 1, background: '#F59E0B' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop resume */}
          <motion.a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nv-cta hidden md:flex items-center gap-2 px-4 py-2"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              borderRadius: 2,
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Resume ↗
          </motion.a>
        </div>
      </motion.nav>

      {/* ── Phone bottom bar: always visible, thumb height, one thin row ── */}
      <nav
        aria-label="Quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 grid grid-cols-5"
        style={{
          background: 'rgba(6,8,10,0.96)',
          borderTop: '1px solid rgba(245,158,11,0.25)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        {tabs.map(({ id, label, icon }) => (
          <a
            key={id}
            href={`/#${id}`}
            onClick={(e) => goTo(e, id)}
            className="flex flex-col items-center justify-center py-2"
            style={{ color: activeSection === id ? '#F59E0B' : '#8B949E', gap: 3 }}
          >
            {icon}
            <span style={tabLabel}>{label}</span>
          </a>
        ))}
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2"
          style={{ color: '#8B949E', gap: 3 }}
        >
          <Icon>
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
          </Icon>
          <span style={tabLabel}>CV</span>
        </a>
      </nav>
    </>
  );
};

export default Navigation;