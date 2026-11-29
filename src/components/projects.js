// src/components/projects.js
import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Customer Churn Predictor',
    category: 'MACHINE LEARNING',
    description: 'End-to-end ML pipeline predicting telecom customer churn with 84% accuracy. Features data cleaning, EDA, model selection, and a Streamlit dashboard.',
    tags: ['Python', 'Scikit-learn', 'Streamlit', 'Pandas'],
    accent: '#F59E0B',
    size: 'large',
    metrics: { accuracy: '84%', dataset: '7K rows', models: '6 tested' },
    link: '#',
    year: '2024',
  },
  {
    id: 2,
    title: 'Sales KPI Dashboard',
    category: 'BUSINESS INTELLIGENCE',
    description: 'Interactive Power BI dashboard tracking 15+ sales KPIs with drill-through capabilities and automated weekly refresh.',
    tags: ['Power BI', 'DAX', 'SQL Server'],
    accent: '#22D3EE',
    size: 'medium',
    metrics: { kpis: '15+', users: '20+', refresh: 'Weekly' },
    link: '#',
    year: '2023',
  },
  {
    id: 3,
    title: 'E-Commerce Analytics',
    category: 'DATA ANALYSIS',
    description: 'Comprehensive analysis of 50K+ transactions revealing seasonal trends and customer segments for an SME retailer.',
    tags: ['Python', 'Tableau', 'Pandas', 'Matplotlib'],
    accent: '#A78BFA',
    size: 'medium',
    metrics: { records: '50K+', insights: '12', segments: '5 clusters' },
    link: '#',
    year: '2023',
  },
  {
    id: 4,
    title: 'COVID-19 PH Tracker',
    category: 'DATA VISUALIZATION',
    description: 'Real-time data visualization of Philippine COVID-19 statistics using public government APIs and animated chart rendering.',
    tags: ['Python', 'Plotly', 'REST API', 'Dash'],
    accent: '#F43F5E',
    size: 'small',
    metrics: { updates: 'Daily', provinces: '82', metrics: '10+' },
    link: '#',
    year: '2022',
  },
  {
    id: 5,
    title: 'Inventory Optimizer',
    category: 'AUTOMATION',
    description: 'Python + Excel automation system reducing manual inventory reporting from 4 hours to under 20 minutes.',
    tags: ['Python', 'openpyxl', 'SQL', 'Excel'],
    accent: '#34D399',
    size: 'small',
    metrics: { timeSaved: '80%', sheets: '12', reports: 'Automated' },
    link: '#',
    year: '2023',
  },
];

const vp = { once: false, margin: '-60px' };

const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);
  const isLarge = project.size === 'large';

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={vp}
      transition={{ delay: index * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={isLarge ? 'lg:col-span-2' : ''}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{ y: hovered ? -4 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="h-full border border-fog/10 bg-graphite/20 hover:bg-graphite/50 transition-colors duration-500 relative overflow-hidden group"
        style={{
          boxShadow: hovered ? `0 20px 60px ${project.accent}15, 0 0 0 1px ${project.accent}25` : 'none',
          transition: 'box-shadow 0.4s ease',
        }}
      >
        <motion.div
          className="absolute top-0 left-0 h-0.5"
          style={{ backgroundColor: project.accent }}
          animate={{ width: hovered ? '100%' : '30%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />

        <div
          className="absolute top-4 right-4 font-orbitron font-black text-7xl leading-none select-none pointer-events-none"
          style={{ color: `${project.accent}06` }}
        >
          {String(index + 1).padStart(2, '0')}
        </div>

        <div className={`p-6 ${isLarge ? 'lg:p-8' : ''} flex flex-col h-full`}>
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="font-mono text-[9px] tracking-widest px-2 py-0.5"
                  style={{ color: project.accent, border: `1px solid ${project.accent}30`, background: `${project.accent}10` }}
                >
                  {project.category}
                </span>
                <span className="font-mono text-[9px] text-fog">{project.year}</span>
              </div>
              <h3 className={`font-orbitron font-bold text-snow leading-tight ${isLarge ? 'text-xl lg:text-2xl' : 'text-base'}`}>
                {project.title}
              </h3>
            </div>
            <motion.a
              href={project.link}
              animate={{ opacity: hovered ? 1 : 0.3, x: hovered ? 0 : 4 }}
              className="flex-shrink-0 w-8 h-8 border flex items-center justify-center text-snow hover:bg-snow hover:text-void transition-colors"
              style={{ borderColor: `${project.accent}40` }}
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </motion.a>
          </div>

          <p className="text-fog text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

          <div
            className="grid grid-cols-3 gap-3 mb-5 p-3 border"
            style={{ borderColor: `${project.accent}15`, background: `${project.accent}05` }}
          >
            {Object.entries(project.metrics).map(([key, val]) => (
              <div key={key} className="text-center">
                <div className="font-mono font-bold text-sm" style={{ color: project.accent }}>{val}</div>
                <div className="font-mono text-[9px] text-fog tracking-widest uppercase mt-0.5">{key}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="font-mono text-[10px] text-fog border border-fog/15 px-2 py-0.5 bg-void/50">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('ALL');
  const categories = ['ALL', 'MACHINE LEARNING', 'BUSINESS INTELLIGENCE', 'DATA ANALYSIS', 'DATA VISUALIZATION', 'AUTOMATION'];
  const filtered = filter === 'ALL' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative bg-void py-32 overflow-hidden">
      <div
        className="absolute bottom-0 left-1/4 w-[500px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-amber-glow" />
            <span className="font-mono text-xs text-amber-glow tracking-[0.25em]">03. PROJECTS</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2
              className="font-orbitron font-bold text-snow leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              SELECTED WORK
              <br />
              <span className="text-amber-glow">& BUILDS</span>
            </h2>
            <Link
              to="/projects"
              className="font-mono text-xs text-fog border border-fog/20 px-4 py-2 hover:border-amber-glow hover:text-amber-glow transition-all duration-300"
            >
              VIEW ALL →
            </Link>
          </div>
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-mono text-[10px] tracking-widest px-3 py-1.5 border transition-all duration-300 ${
                filter === cat
                  ? 'bg-amber-glow text-void border-amber-glow'
                  : 'text-fog border-fog/15 hover:border-fog/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;