import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import your logo asset
import logo from '../assets/portfolio_websitelogo.png';

const navLinks = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Contact',    href: '#contact'    },
];

const Navigation = () => {
  const [scrolled,    setScrolled]    = useState(false);
  const [activeSection, setActive]    = useState('home');
  const [menuOpen,    setMenuOpen]    = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // stops page scrolling behind open mobile menu
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      {/* ── Desktop Nav ── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 py-3 transition-all duration-300 ${
          scrolled ? 'border-b border-[#F59E0B]/20' : 'border-b border-transparent'
        }`}
        style={{ backgroundColor: 'var(--void)' }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Melvin Logo"
              className="w-8 h-8 object-contain"
            />
            <span className="font-['Orbitron'] text-sm font-bold tracking-[0.2em] text-[#F59E0B] uppercase">
              MELVIN<span className="text-[#22D3EE]">.</span>
            </span>
          </a>

          {/* Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => {
              const id     = href.replace('#', '');
              const active = activeSection === id;
              return (
                <li key={label}>
                  <a
                    href={href}
                    className={`relative font-['JetBrains_Mono'] text-xs tracking-widest uppercase transition-colors duration-300 ${
                      active ? 'text-[#F59E0B]' : 'text-[#8B949E] hover:text-[#E6EDF3]'
                    }`}
                  >
                    {label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-px bg-[#F59E0B]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 border border-[#F59E0B]/40 text-[#F59E0B] font-['JetBrains_Mono'] text-xs tracking-widest uppercase px-4 py-2 rounded-sm hover:bg-[#F59E0B]/10 transition-colors"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Resume ↗
          </motion.a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="md:hidden flex flex-col gap-1.5 p-1"
            aria-label="Menu"
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                className="block h-px w-6 bg-[#F59E0B]"
                animate={
                  menuOpen
                    ? i === 0 ? { rotate: 45,  y: 8  }
                    : i === 1 ? { opacity: 0           }
                    :           { rotate: -45, y: -8  }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.3 }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0   }}
            exit={{    opacity: 0, y: -20  }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#06080A]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-10"
          >
            {navLinks.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0  }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="font-['Orbitron'] text-3xl font-bold text-[#E6EDF3] hover:text-[#F59E0B] tracking-widest uppercase transition-colors"
              >
                {label}
              </motion.a>
            ))}

            {/* NEW: Resume link, shown on mobile only because the desktop one is hidden below md */}
            <motion.a
              href="https://docs.google.com/document/d/1fzLn4ntKUZNpiug6oFqUc5c_RydihkiRrLm-AqmCzUA/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.07, duration: 0.4 }}
              className="font-['JetBrains_Mono'] text-sm tracking-widest uppercase border border-[#F59E0B]/40 text-[#F59E0B] px-6 py-3"
            >
              Resume ↗
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;