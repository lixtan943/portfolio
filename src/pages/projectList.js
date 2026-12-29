// src/pages/projectList.js
import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from '../components/navigation';
import { projects, accentFor, stackOf } from '../data/projectsData';
import { categories, tools, readFilters, toParams, toQuery, applyFilters } from '../data/projectFilters';

// Plain CSS so the sizes and colours always apply
const styles = `
.pl-field{background:transparent;border:1px solid rgba(139,148,158,.3);color:#E6EDF3;font-family:'JetBrains Mono',monospace;font-size:16px;padding:10px 12px;outline:none;color-scheme:dark;transition:border-color .3s}
.pl-field:focus{border-color:#F59E0B}
.pl-field::placeholder{color:rgba(139,148,158,.6)}
.pl-field option{background:#0d1117;color:#E6EDF3}
.pl-search{width:100%}
.pl-chip{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;padding:4px 8px;border:1px solid rgba(139,148,158,.25);color:#8B949E;background:transparent;cursor:pointer;transition:all .3s}
.pl-chip:hover{border-color:rgba(139,148,158,.6)}
.pl-chip.on{background:#F59E0B;border-color:#F59E0B;color:#06080A}
.pl-tag{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;padding:2px 6px;display:inline-block}
.pl-stack{font-family:'JetBrains Mono',monospace;font-size:10px;color:#8B949E;border:1px solid rgba(139,148,158,.2);padding:2px 8px}
.pl-item{border-bottom:1px solid rgba(139,148,158,.15);transition:border-color .3s}
.pl-item:hover{border-color:rgba(139,148,158,.35)}
.pl-row{display:flex;align-items:flex-start;gap:12px;padding:16px 4px;transition:padding-left .3s}
.pl-num{font-family:'JetBrains Mono',monospace;font-size:10px;color:rgba(139,148,158,.5);width:24px;flex-shrink:0;padding-top:4px}
.pl-main{flex:1;min-width:0}
.pl-title{font-size:15px;line-height:1.3;font-weight:700;color:#E6EDF3;transition:color .3s}
.pl-sum{color:#8B949E;font-size:12px;line-height:1.6;margin-top:4px}
.pl-arrow{color:#8B949E;font-size:14px;flex-shrink:0;padding-top:2px;transition:color .3s}
.pl-row:hover .pl-title,.pl-row:hover .pl-arrow{color:#F59E0B}
.pl-desk{display:none}
.pl-mtag{margin-top:10px}
@media (min-width:768px){
  .pl-field{font-size:12px;padding:12px 16px}
  .pl-search{width:288px}
  .pl-chip{font-size:10px;letter-spacing:.15em;padding:6px 12px}
  .pl-tag{font-size:10px;letter-spacing:.15em;padding:4px 8px}
  .pl-row{align-items:center;gap:16px;padding:20px 8px}
  .pl-num{font-size:12px;width:32px;padding-top:0}
  .pl-title{font-size:16px}
  .pl-sum{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .pl-arrow{padding-top:0}
  .pl-desk{display:flex}
  .pl-mtag{display:none}
}
@media (min-width:1024px){
  .pl-row{padding:24px 8px}
  .pl-row:hover{padding-left:16px}
  .pl-title{font-size:18px}
}
`;

const ProjectList = () => {
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);
  const list = applyFilters(filters);
  const query = toQuery(filters);
  const active = filters.category !== 'ALL' || filters.tool !== 'ALL' || filters.q.trim() !== '';
  const update = (patch) => setParams(toParams({ ...filters, ...patch }), { replace: true });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-void">
      <style>{styles}</style>
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <Link
            to="/"
            className="font-mono text-xs text-fog hover:text-amber-glow transition-colors tracking-widest flex items-center gap-2 mb-8"
          >
            ← BACK HOME
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-amber-glow" />
            <span className="font-mono text-xs text-amber-glow tracking-[0.25em]">ALL PROJECTS</span>
          </div>
          <h1
            className="font-orbitron font-black text-snow leading-none"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            THE COMPLETE
            <br />
            <span className="text-amber-glow">ARCHIVE</span>
          </h1>
        </motion.div>

        {/* Search + tool filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <input
            type="text"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search title, tool or topic…"
            aria-label="Search projects"
            className="pl-field pl-search"
          />
          <select
            value={filters.tool}
            onChange={(e) => update({ tool: e.target.value })}
            aria-label="Filter by tool"
            className="pl-field"
          >
            {tools.map((t) => (
              <option key={t} value={t}>
                {t === 'ALL' ? 'ALL TOOLS' : t}
              </option>
            ))}
          </select>
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => update({ category: c })}
              className={`pl-chip${filters.category === c ? ' on' : ''}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 mb-2">
          <span className="font-mono text-[10px] text-fog tracking-widest">
            {list.length} OF {projects.length} PROJECTS
          </span>
          {active && (
            <button
              onClick={() => setParams({}, { replace: true })}
              className="font-mono text-[10px] text-amber-glow tracking-widest hover:underline"
            >
              CLEAR FILTERS
            </button>
          )}
        </div>

        <div style={{ borderTop: '1px solid rgba(139,148,158,0.15)' }}>
          {list.length === 0 && (
            <p className="font-mono text-xs text-fog py-10">No projects match. Try clearing the filters.</p>
          )}

          {list.map((p, i) => {
            const accent = accentFor(p);
            const tags = stackOf(p).length ? stackOf(p) : [p.module];
            const tagStyle = { color: accent, border: `1px solid ${accent}30`, background: `${accent}08` };
            return (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: '-40px' }}
                transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.04 }}
                className="pl-item"
              >
                {/* The filter travels with the link, so "Next project" stays inside it */}
                <Link to={`/projects/${p.slug}${query}`} className="pl-row">
                  <span className="pl-num">{String(i + 1).padStart(2, '0')}</span>

                  <div className="pl-main">
                    <h3 className="pl-title">{p.title}</h3>
                    <p className="pl-sum">{p.summary}</p>
                    {/* Phones: small category chip under the text */}
                    <div className="pl-mtag">
                      <span className="pl-tag" style={tagStyle}>{p.category}</span>
                    </div>
                  </div>

                  {/* Tablets / desktops: tools and chip in line */}
                  <div className="pl-desk" style={{ flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end', maxWidth: 320 }}>
                    {tags.slice(0, 3).map((t) => (
                      <span key={t} className="pl-stack">{t}</span>
                    ))}
                  </div>
                  <div className="pl-desk" style={{ flexShrink: 0 }}>
                    <span className="pl-tag" style={tagStyle}>{p.category}</span>
                  </div>

                  <span className="pl-arrow">→</span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectList;