// src/components/experience.js
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const experiences = [
  {
    role: 'Data Analyst Intern',
    company: 'National Youth Council Singapore',
    period: 'MAY 2024 - JUL 2024',
    type: 'INTERNSHIP',
    bullets: [
      'Built Power BI interactive dashboards and data visualizations to evaluate and optimize procurement strategies',
      'Engineered automated workflows and email notifications by building custom low-code forms in SmartIQ',
      'Designed dynamic SmartIQ forms utilizing conditional logic to generate customized HTML documents based on user inputs',
      'Administered and maintained the Procurement team’s SharePoint site to centralize resources and streamline internal communication',
    ],
    tags: ['Python', 'Power BI', 'SQL', 'Excel'],
    accent: '#F59E0B',
  },
  {
    role: 'Data Analyst Intern',
    company: 'Oracle Corporation Pte Ltd',
    period: 'APR 2023 - MAR 2024',
    type: 'INTERNSHIP',
    bullets: [
      'Built and launched a custom organizational chart plug-in for Oracle Data Visualization (D3.js, HTML/CSS, Gradle), deployed globally for enterprise customers',
      'Developed supervised and unsupervised machine learning models in Python to generate predictive insights across sequential and non-sequential datasets',
      'Built end-to-end internal tools in Oracle APEX, inclusive of REST APIs, frontend survey layouts, high-fidelity prototypes, and HTML email automation templates',
      'Presented project deliverables directly to Senior Minister of State Tan Kiat How during the executive Intern Projects Showcase',
    ],
    tags: ['Tableau', 'Python', 'ML', 'ETL'],
    accent: '#22D3EE',
  },
  /*{
    role: 'IT Support Specialist',
    company: 'LocalBiz Group',
    period: 'MAY 2022 — DEC 2022',
    type: 'PART-TIME',
    bullets: [
      'Maintained database integrity for 5,000+ employee records',
      'Introduced Excel automation reducing manual data entry by 60%',
      'Designed simple reporting templates used across 3 departments',
    ],
    tags: ['Excel', 'SQL', 'Automation'],
    accent: '#8B949E',
  },*/
];

const vp = { once: false, margin: '-80px' };

const ExperienceCard = ({ data, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={vp}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-0"
    >
      {/* Left spacer / content */}
      <div className="hidden lg:block" />

      {/* Timeline dot */}
      <div className="hidden lg:flex flex-col items-center gap-0">
        <div
          className="w-3 h-3 rounded-full border-2 mt-1 flex-shrink-0"
          style={{ borderColor: data.accent, backgroundColor: `${data.accent}20` }}
        />
        {index < experiences.length - 1 && (
          <div className="flex-1 w-px bg-fog/10 mt-2" />
        )}
      </div>

      {/* Card */}
      <div className={`${index % 2 === 0 ? 'lg:pl-10' : 'lg:pr-10 lg:text-right'} pb-12`}>
        <div
          className="p-6 border bg-graphite/30 hover:bg-graphite/60 transition-colors duration-300 relative group"
          style={{ borderColor: `${data.accent}20` }}
        >
          <div
            className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
            style={{ backgroundColor: data.accent }}
          />

          <div className={`flex ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} flex-wrap items-start justify-between gap-3 mb-4`}>
            <div>
              <div className="font-mono text-[10px] tracking-widest mb-1" style={{ color: data.accent }}>
                {data.type}
              </div>
              <h3 className="font-orbitron font-bold text-snow text-base">{data.role}</h3>
              <div className="font-mono text-xs text-fog mt-0.5">{data.company}</div>
            </div>
            <div
              className="font-mono text-[10px] text-fog border px-2 py-1 whitespace-nowrap"
              style={{ borderColor: `${data.accent}25` }}
            >
              {data.period}
            </div>
          </div>

          <ul className={`space-y-2 mb-4 ${index % 2 === 1 ? 'lg:text-right' : ''}`}>
            {data.bullets.map((b, i) => (
              <li key={i} className={`flex gap-2 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <span style={{ color: data.accent }} className="flex-shrink-0 mt-1 text-xs">
                  {index % 2 === 1 ? (
                    <>
                      <span className="lg:hidden">▸</span>
                      <span className="hidden lg:inline">◂</span>
                    </>
                  ) : (
                    '▸'
                  )}
                </span>
                <span className="text-fog text-sm leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>

          <div className={`flex flex-wrap gap-2 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
            {data.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2 py-0.5"
                style={{ color: data.accent, border: `1px solid ${data.accent}30`, background: `${data.accent}08` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="relative bg-carbon py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-amber-glow" />
            <span className="font-mono text-xs text-amber-glow tracking-[0.25em]">02. EXPERIENCE</span>
          </div>
          <h2
            className="font-orbitron font-bold text-snow leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            WHERE I'VE MADE
            <br />
            <span className="text-amber-glow">AN IMPACT</span>
          </h2>
        </motion.div>

        <div className="relative">
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} data={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;