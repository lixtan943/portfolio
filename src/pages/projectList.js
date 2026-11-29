// src/pages/projectList.js
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navigation from '../components/navigation';

const allProjects = [
  {
    id: 1, title: 'Customer Churn Predictor', category: 'MACHINE LEARNING',
    year: '2024', description: 'End-to-end ML pipeline predicting telecom churn with 84% accuracy.',
    tags: ['Python', 'Scikit-learn', 'Streamlit', 'Pandas'], accent: '#F59E0B',
  },
  {
    id: 2, title: 'Sales KPI Dashboard', category: 'BUSINESS INTELLIGENCE',
    year: '2023', description: 'Power BI dashboard tracking 15+ KPIs with automated refresh.',
    tags: ['Power BI', 'DAX', 'SQL Server'], accent: '#22D3EE',
  },
  {
    id: 3, title: 'E-Commerce Analytics', category: 'DATA ANALYSIS',
    year: '2023', description: 'Analysis of 50K+ transactions for SME retailer.',
    tags: ['Python', 'Tableau', 'Pandas'], accent: '#A78BFA',
  },
  {
    id: 4, title: 'COVID-19 PH Tracker', category: 'DATA VISUALIZATION',
    year: '2022', description: 'Real-time visualization of Philippine COVID stats.',
    tags: ['Python', 'Plotly', 'Dash'], accent: '#F43F5E',
  },
  {
    id: 5, title: 'Inventory Optimizer', category: 'AUTOMATION',
    year: '2023', description: 'Python + Excel automation reducing reporting time by 80%.',
    tags: ['Python', 'openpyxl', 'SQL'], accent: '#34D399',
  },
  {
    id: 6, title: 'Survey Insights Tool', category: 'DATA ANALYSIS',
    year: '2022', description: 'NLP-powered survey analysis tool with sentiment tagging.',
    tags: ['Python', 'NLTK', 'Matplotlib'], accent: '#A78BFA',
  },
  {
    id: 7, title: 'Market Basket Analysis', category: 'MACHINE LEARNING',
    year: '2023', description: 'Association rule mining on grocery transaction data.',
    tags: ['Python', 'mlxtend', 'Apriori'], accent: '#F59E0B',
  },
  {
    id: 8, title: 'HR Analytics Report', category: 'BUSINESS INTELLIGENCE',
    year: '2024', description: 'Workforce attrition analysis with predictive indicators.',
    tags: ['Tableau', 'Excel', 'Python'], accent: '#22D3EE',
  },
];

const Row = ({ project, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group border-b border-fog/10 hover:border-fog/25 transition-colors duration-300"
    >
      <a
        href="#"
        className="flex flex-wrap items-center gap-4 px-2 py-5 lg:py-6 hover:pl-4 transition-all duration-300"
      >
        <span className="font-mono text-xs text-fog/40 w-8 flex-shrink-0">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex-1 min-w-0">
          <div className="font-orbitron font-bold text-snow text-base lg:text-lg group-hover:text-amber-glow transition-colors duration-300">
            {project.title}
          </div>
          <div className="text-fog text-xs mt-1 truncate">{project.description}</div>
        </div>
        <div className="hidden md:flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="font-mono text-[10px] text-fog border border-fog/15 px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
        <span
          className="font-mono text-[10px] tracking-widest px-2 py-1 flex-shrink-0"
          style={{ color: project.accent, border: `1px solid ${project.accent}30`, background: `${project.accent}08` }}
        >
          {project.category}
        </span>
        <span className="font-mono text-[10px] text-fog/50 flex-shrink-0">{project.year}</span>
        <span className="text-fog group-hover:text-amber-glow transition-colors text-sm">→</span>
      </a>
    </motion.div>
  );
};

const ProjectList = () => {
  return (
    <div className="min-h-screen bg-void">
      <Navigation />
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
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

        <div className="border-t border-fog/10">
          {allProjects.map((p, i) => (
            <Row key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectList;