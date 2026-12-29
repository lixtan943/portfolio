// src/components/projects.js
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects, accentFor, stackOf } from '../data/projectsData';

const featured = projects.filter((p) => p.featured);
const slides = featured.length >= 3 ? featured : projects; // curated set; falls back to everything
const COPIES = 3; // desktop carousel is rendered 3 times so the loop never runs out
const SPEED = 28; // pixels per second (slow drift)
const MOBILE_LIMIT = 4; // how many projects the phone list shows before "View all"
const MASK = 'linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)';
const vp = { once: false, margin: '-60px' };

// True on phones (below 768px). Tablets and desktops keep the carousel.
const useIsMobile = () => {
  const query = '(max-width: 767px)';
  const [mobile, setMobile] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMobile(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange); // older Safari
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  return mobile;
};

// ─── Desktop / tablet carousel card ───
const Card = ({ project, copy }) => {
  const accent = accentFor(project);
  const stack = stackOf(project);
  const offscreen = copy !== 1; // only the middle copy is reachable by keyboard / screen readers

  return (
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={offscreen ? -1 : 0}
      aria-hidden={offscreen}
      className="group relative flex-shrink-0 w-[300px] sm:w-[380px] flex flex-col p-6 border border-fog/10 bg-graphite/20 hover:bg-graphite/50 overflow-hidden transition-all duration-500 hover:-translate-y-1"
    >
      <div
        className="absolute top-0 left-0 h-0.5 w-[30%] group-hover:w-full transition-all duration-500"
        style={{ backgroundColor: accent }}
      />
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span
          className="font-mono text-[9px] tracking-widest px-2 py-0.5"
          style={{ color: accent, border: `1px solid ${accent}30`, background: `${accent}10` }}
        >
          {project.category}
        </span>
      </div>
      <h3 className="font-orbitron font-bold text-snow text-base leading-tight mb-3 group-hover:text-amber-glow transition-colors">
        {project.title}
      </h3>
      <p className="text-fog text-sm leading-relaxed mb-5 flex-1">{project.summary}</p>
      <div className="flex flex-wrap gap-1.5">
        {(stack.length ? stack : [project.module]).slice(0, 4).map((t) => (
          <span key={t} className="font-mono text-[10px] text-fog border border-fog/15 px-2 py-0.5 bg-void/50">{t}</span>
        ))}
      </div>
    </Link>
  );
};

// ─── Phone card: full width, easy to read, big tap target ───
const MobileCard = ({ project, index }) => {
  const accent = accentFor(project);
  const stack = stackOf(project);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="block p-5 border border-fog/10 bg-graphite/20 active:bg-graphite/60 transition-colors"
        style={{ borderLeft: `3px solid ${accent}` }}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
          <span className="font-mono text-[10px] tracking-widest" style={{ color: accent }}>{project.category}</span>
        </div>
        <h3 className="font-orbitron font-bold text-snow text-[17px] leading-snug mb-2">{project.title}</h3>
        <p className="text-fog text-sm leading-relaxed mb-4">{project.summary}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(stack.length ? stack : [project.module]).slice(0, 3).map((t) => (
              <span key={t} className="font-mono text-[10px] text-fog border border-fog/15 px-2 py-0.5 bg-void/50">{t}</span>
            ))}
          </div>
          <span className="text-amber-glow text-lg flex-shrink-0">→</span>
        </div>
      </Link>
    </motion.div>
  );
};

const Projects = () => {
  const isMobile = useIsMobile();
  const trackRef = useRef(null);
  const paused = useRef(false);
  const resumeAt = useRef(0);

  // The drifting carousel only runs on tablets / desktops
  useEffect(() => {
    if (isMobile) return undefined;
    const el = trackRef.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setWidth = () => el.scrollWidth / COPIES;
    el.scrollLeft = setWidth(); // start in the middle copy
    let pos = el.scrollLeft;
    let last = performance.now();
    let raf;

    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const w = setWidth();
      if (!reduce && !paused.current && now > resumeAt.current) {
        pos += SPEED * dt;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft; // follow the visitor's own scrolling
      }
      // keep the view inside the middle copy so it loops forever
      if (el.scrollLeft >= 2 * w) { el.scrollLeft -= w; pos -= w; }
      else if (el.scrollLeft < w / 2) { el.scrollLeft += w; pos += w; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isMobile]);

  const nudge = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    resumeAt.current = performance.now() + 3000;
    el.scrollBy({ left: dir * 400, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="relative bg-void py-32 overflow-hidden">
      <style>{`.pj-track{scrollbar-width:none}.pj-track::-webkit-scrollbar{display:none}`}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-amber-glow" />
            <span className="font-mono text-xs text-amber-glow tracking-[0.25em]">03. PROJECTS</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-orbitron font-bold text-snow leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              SELECTED WORK
              <br />
              <span className="text-amber-glow">& BUILDS</span>
            </h2>
            <div className="flex items-center gap-2">
              {!isMobile && (
                <>
                  <button
                    onClick={() => nudge(-1)}
                    aria-label="Previous projects"
                    className="w-9 h-9 border border-fog/20 text-snow hover:border-amber-glow hover:text-amber-glow transition-all duration-300"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => nudge(1)}
                    aria-label="Next projects"
                    className="w-9 h-9 border border-fog/20 text-snow hover:border-amber-glow hover:text-amber-glow transition-all duration-300"
                  >
                    →
                  </button>
                </>
              )}
              <Link
                to="/projects"
                className="font-mono text-xs text-fog border border-fog/20 px-4 py-2.5 hover:border-amber-glow hover:text-amber-glow transition-all duration-300"
              >
                VIEW ALL →
              </Link>
            </div>
          </div>
        </motion.div>

        {isMobile ? (
          /* Phones: simple vertical list, no motion */
          <div className="space-y-3">
            {slides.slice(0, MOBILE_LIMIT).map((p, i) => (
              <MobileCard key={p.slug} project={p} index={i} />
            ))}
            <Link
              to="/projects"
              className="block w-full text-center font-mono text-xs tracking-widest bg-amber-glow text-void font-bold py-4"
            >
              VIEW ALL {projects.length} PROJECTS →
            </Link>
          </div>
        ) : (
          /* Tablets / desktops: slow drifting carousel, pauses on hover, focus and touch */
          <>
            <div
              ref={trackRef}
              className="pj-track flex gap-4 overflow-x-auto"
              style={{ WebkitMaskImage: MASK, maskImage: MASK }}
              onMouseEnter={() => { paused.current = true; }}
              onMouseLeave={() => { paused.current = false; }}
              onFocusCapture={() => { paused.current = true; }}
              onBlurCapture={() => { paused.current = false; }}
              onTouchStart={() => { paused.current = true; }}
              onTouchEnd={() => { paused.current = false; resumeAt.current = performance.now() + 2500; }}
            >
              {Array.from({ length: COPIES }).flatMap((_, copy) =>
                slides.map((p) => <Card key={`${copy}-${p.slug}`} project={p} copy={copy} />)
              )}
            </div>
            <p className="font-mono text-[10px] text-fog/40 tracking-widest mt-4">
              HOVER TO PAUSE · SWIPE OR USE THE ARROWS TO BROWSE
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;