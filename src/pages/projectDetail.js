// src/pages/projectDetail.js
import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navigation from '../components/navigation';
import { heroArt } from '../data/heroArt';
import { projects, getProject, accentFor, imageFor, stackOf } from '../data/projectsData';
import { readFilters, applyFilters, toQuery } from '../data/projectFilters';

const condensed = { fontFamily: "'Oswald', sans-serif" };
const rv = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: '-60px' },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
};

const List = ({ label, items, accent }) => (
  <div>
    <p className="font-mono text-[10px] tracking-[0.25em] mb-4" style={{ color: accent }}>{label}</p>
    <ul>
      {items.map((t, i) => (
        <li key={i} className="text-fog text-sm leading-relaxed py-3 border-t border-fog/15">{t}</li>
      ))}
    </ul>
  </div>
);

// Rotating background: crossfades through the 3 generated images every 6 seconds
const HeroSlides = () => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((v) => (v + 1) % heroArt.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0">
      {heroArt.map((svg, k) => (
        <div
          key={k}
          className="absolute inset-0"
          style={{
            opacity: active === k ? 1 : 0,
            transform: active === k ? 'scale(1.06)' : 'scale(1)',
            transition: 'opacity 1800ms ease, transform 8000ms linear',
          }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ))}
    </div>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const project = getProject(slug);
  const [imgFailed, setImgFailed] = useState(false);
  const [nextHover, setNextHover] = useState(false);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 320]);
  const titleY = useTransform(scrollY, [0, 900], [0, -100]);
  const titleOpacity = useTransform(scrollY, [0, 520], [1, 0]);

  useEffect(() => { window.scrollTo(0, 0); setImgFailed(false); }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-void">
        <Navigation />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-40 pb-24">
          <p className="font-mono text-sm text-fog mb-6">PROJECT NOT FOUND</p>
          <Link to="/projects" className="font-mono text-xs text-amber-glow tracking-widest">← BACK TO ARCHIVE</Link>
        </div>
      </div>
    );
  }

  // Filters come from the web address, so "Next project" stays inside the visitor's filter
  const filters = readFilters(params);
  const filtered = applyFilters(filters);
  const inFiltered = filtered.some((p) => p.slug === slug);
  const scope = inFiltered ? filtered : projects; // no filter, or project not in it: use all
  const query = inFiltered ? toQuery(filters) : '';
  const index = scope.findIndex((p) => p.slug === slug);
  const next = scope[(index + 1) % scope.length];
  const prev = scope[(index - 1 + scope.length) % scope.length];
  const showPager = scope.length > 1;
  const filterLabel = inFiltered
    ? [
        filters.category !== 'ALL' && filters.category,
        filters.tool !== 'ALL' && filters.tool,
        filters.q.trim() && `“${filters.q.trim()}”`,
      ]
        .filter(Boolean)
        .join(' · ')
    : '';
  const accent = accentFor(project);
  const stack = stackOf(project);
  const num = `${String(index + 1).padStart(2, '0')} / ${String(scope.length).padStart(2, '0')}`;
  const img = imageFor(project, 2000);
  const record = [
    ['MODULE', project.module],
    ['TEAM', project.teamSize],
    ['TOOLS', stack.length ? stack.join(', ') : '—'],
  ];

  const isDesktop = typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches;
  return (
    <div className="min-h-screen bg-void">
      <Navigation />

      <motion.main key={slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        {/* Hero: rotating analytics background with parallax */}
        <header className="relative overflow-hidden flex items-end" style={{ minHeight: '88vh' }}>
          <motion.div className="absolute inset-x-0" style={{ y: bgY, top: '-10%', bottom: '-10%' }}>
            <HeroSlides />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(rgba(6,8,10,0.45), rgba(6,8,10,0.1) 40%, rgba(6,8,10,0.92))' }}
          />
                    <style>{`
            .pj-btn{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.15em;color:#E6EDF3;border:1px solid rgba(139,148,158,.35);background:rgba(6,8,10,.55);backdrop-filter:blur(6px);padding:6px 9px;transition:color .3s,border-color .3s}
            .pj-btn:hover{color:#F59E0B;border-color:#F59E0B}
            @media (min-width:768px){.pj-btn{font-size:10px;padding:7px 12px}}
          `}</style>
          <div style={{ position: 'absolute', top: 72, left: 0, right: 0, zIndex: 10 }}>
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-2">
              <div style={{ display: 'flex', gap: 8 }}>
                <Link to={`/projects${query}`} className="pj-btn">← ARCHIVE</Link>
                {showPager && (
                  <Link to={`/projects/${prev.slug}${query}`} className="pj-btn" title={`Previous: ${prev.title}`}>
                    ‹ PREV
                  </Link>
                )}
              </div>
              {showPager && (
                <Link to={`/projects/${next.slug}${query}`} className="pj-btn" title={`Next: ${next.title}`}>
                  NEXT ›
                </Link>
              )}
            </div>
          </div>

          {/* paddingTop keeps the title clear of the fixed top bar */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-10" style={{ paddingTop: 112 }}>
            <motion.h1
              style={{
                ...condensed,
                ...(isDesktop ? { y: titleY, opacity: titleOpacity } : {}),
                fontSize: 'clamp(2.25rem, 9vw, 8rem)',
                lineHeight: 0.95,
                maxWidth: isDesktop ? '16ch' : '100%',
                color: '#E6EDF3',
              }}
              className="font-bold uppercase"
            >
              {/* each word stays whole, so "Hi-Fi" no longer splits at the hyphen */}
              {project.title.split(' ').map((word, i) => (
                <span key={i} style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.25em' }}>
                  {word}
                </span>
              ))}
            </motion.h1>
            <p className="font-mono text-xs uppercase mt-5" style={{ color: '#22D3EE', letterSpacing: '0.2em' }}>
              <span style={{ color: accent }}>{num}</span> — {project.category} · {project.module}
            </p>
          </div>
        </header>

        {/* Meta strip */}
        <div className="bg-carbon border-y border-fog/15">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3">
            {record.map(([k, v]) => (
              <div key={k} className="px-6 py-5 flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.2em] text-fog">{k}</span>
                <span className="text-snow uppercase" style={{ ...condensed, fontSize: 'clamp(1rem, 1.8vw, 1.4rem)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Editorial summary + record */}
        <motion.section
          {...rv}
          className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-16"
        >
          <div>
            <h2
              style={{ ...condensed, fontSize: 'clamp(1.6rem, 3.4vw, 3rem)' }}
              className="font-light uppercase leading-[1.1] text-snow mb-7"
            >
              {project.summary}
            </h2>
            <p className="text-fog leading-relaxed max-w-xl">{project.about}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.25em] text-fog mb-3">RECORD</p>
            {[['CATEGORY', project.category], ...record].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3.5 border-t border-fog/15 text-sm">
                <span className="font-mono text-[10px] tracking-[0.2em] text-fog">{k}</span>
                <span className="text-snow text-right">{v}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* The project's own screenshot (hidden automatically if no image is set) */}
        {!imgFailed && (
          <motion.div {...rv} className="max-w-7xl mx-auto px-6 lg:px-12 pb-20">
            <img
              src={img}
              alt={`${project.title} screenshot`}
              onError={() => setImgFailed(true)}
              className="w-full border border-fog/10"
            />
          </motion.div>
        )}

        {/* Details */}
        <motion.section
          {...rv}
          className="max-w-7xl mx-auto px-6 lg:px-12 pb-20 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16"
        >
          <List label="TASK" items={project.task} accent={accent} />
          <List label="EXECUTION" items={project.execution} accent={accent} />
          <List label="CONTRIBUTORS" items={project.team} accent={accent} />
          <List label="PURPOSE" items={project.purpose} accent={accent} />
          {project.knowledge && <List label="KNOWLEDGE" items={[project.knowledge]} accent={accent} />}
        </motion.section>

        {project.video && (
          <motion.div {...rv} className="max-w-7xl mx-auto px-6 lg:px-12 pb-20">
            <p className="font-mono text-[10px] tracking-[0.25em] mb-4" style={{ color: accent }}>VIDEO</p>
            <div className="relative w-full border border-fog/10" style={{ aspectRatio: '16 / 9' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${project.video}`}
                title={project.videoLabel || 'Project video'}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            {project.videoLabel && (
              <p className="font-mono text-[10px] text-fog/60 tracking-widest mt-3">{project.videoLabel}</p>
            )}
          </motion.div>
        )}

        {/* Next project: follows the active filter; title turns amber on hover */}
        {scope.length > 1 && (
          <Link
            to={`/projects/${next.slug}${query}`}
            className="block"
            style={{ borderTop: '1px solid rgba(139,148,158,0.25)' }}
            onMouseEnter={() => setNextHover(true)}
            onMouseLeave={() => setNextHover(false)}
            onFocus={() => setNextHover(true)}
            onBlur={() => setNextHover(false)}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
              <p className="font-mono text-xs uppercase mb-5" style={{ color: '#F59E0B', letterSpacing: '0.25em' }}>
                NEXT PROJECT{filterLabel && ` · IN ${filterLabel.toUpperCase()}`}
              </p>
              <h2
                className="font-bold uppercase leading-none flex flex-wrap items-center gap-6 lg:gap-8"
                style={{
                  ...condensed,
                  fontSize: 'clamp(2.25rem, 8vw, 7rem)',
                  color: nextHover ? '#F59E0B' : '#E6EDF3',
                  transition: 'color 300ms ease',
                }}
              >
                {next.title}
                <svg
                  viewBox="0 0 125 40"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  style={{
                    width: 'clamp(60px, 9vw, 125px)',
                    transform: nextHover ? 'translateX(12px)' : 'translateX(0)',
                    transition: 'transform 300ms ease',
                  }}
                >
                  <path d="M0 20h120M102 4l18 16-18 16" />
                </svg>
              </h2>
            </div>
          </Link>
        )}

        <footer className="border-t border-fog/15 overflow-hidden px-6 pt-10 pb-6 text-center">
          <div
            style={{ ...condensed, fontSize: 'clamp(4rem, 18vw, 16rem)' }}
            className="font-bold leading-none whitespace-nowrap text-snow/[0.05] select-none"
          >
            MELVIN TAN
          </div>
          <Link to={`/projects${query}`} className="font-mono text-[10px] text-fog hover:text-amber-glow tracking-widest transition-colors">
            ← ALL PROJECTS
          </Link>
        </footer>
      </motion.main>
    </div>
  );
};

export default ProjectDetail;