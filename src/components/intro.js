// src/components/intro.js
import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const skills = [
  { name: 'Python',               level: 90, category: 'Language'     },
  { name: 'SQL',                  level: 82, category: 'Database'      },
  { name: 'Power BI',             level: 95, category: 'Visualization' },
  { name: 'Tableau',              level: 85, category: 'Visualization' },
  { name: 'Oracle Analytics',     level: 85, category: 'Visualization' },
  { name: 'R',                    level: 65, category: 'Language'      },
  { name: 'Excel',                level: 95, category: 'Tool'          },
  { name: 'AWS',                  level: 70, category: 'Tool'          },
  { name: 'Anomaly Detection',    level: 80, category: 'AI/ML'         },
  { name: 'Predictive Analytics', level: 80, category: 'AI/ML'      },
  { name: 'Adobe XD',             level: 90, category: 'Design'        },
  { name: 'Canva',                level: 85, category: 'Design'        },
];

const vp = { once: false, margin: '-60px' };

const SkillBar = ({ name, level, category, index }) => {
  const ref = useRef(null);
  const sectionInView = useInView(ref, { once: false, margin: '-40px' });
  const [barWidth, setBarWidth] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!sectionInView) {
      cancelAnimationFrame(rafRef.current);
      setBarWidth(0);
      return;
    }

    const delay = index * 40;
    const timeout = setTimeout(() => {
      let start = null;
      const duration = 700;
      const ease = (t) => 1 - Math.pow(1 - t, 3);
      const step = (ts) => {
        if (!start) start = ts;
        const t = Math.min((ts - start) / duration, 1);
        setBarWidth(ease(t) * level);
        if (t < 1) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(rafRef.current);
    };
  }, [sectionInView, index, level]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -18 }}
      animate={sectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
      transition={{ delay: index * 0.04, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="font-mono text-xs text-snow">{name}</span>
          <span className="font-mono text-[9px] text-fog/50 tracking-widest border border-fog/15 px-1.5 py-0.5">
            {category}
          </span>
        </div>
        <span className="font-mono text-xs text-amber-glow shrink-0">{level}%</span>
      </div>
      <div className="h-px bg-graphite relative overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-amber-glow"
          style={{ width: `${barWidth}%`, transition: 'none' }}
        />
      </div>
    </motion.div>
  );
};

// ─── Intro Section ─────────────────────────────────────────────────────────
const Intro = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: '-60px' });

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="about" className="relative bg-void py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={sectionRef}
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
        >
          {/* ── Left ── */}
          <div>
            <motion.div variants={item} className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-glow" />
              <span className="font-mono text-xs text-amber-glow tracking-[0.25em]">01. ABOUT</span>
            </motion.div>

            <motion.h2
              variants={item}
              className="font-orbitron font-bold text-snow mb-8 leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              DRIVEN BY <span className="glow-amber">DATA</span>.
              <br />
              FUELED BY
              <br />
              <span className="glow-amber">CURIOSITY</span>.
            </motion.h2>

            <motion.div variants={item} className="space-y-5 text-fog leading-relaxed text-base">
              <p>
                I'm <span className="text-snow font-medium">Melvin</span>, a data enthusiast who believes
                every dataset has a story waiting to be told. Whether it's uncovering trends in a
                messy CSV or building interactive dashboards, I bring analytical rigor and
                creative thinking to every project.
              </p>
              <p>
                My passion lies at the intersection of{' '}
                <span className="text-cyan-spark">statistical thinking</span> and{' '}
                <span className="text-amber-glow">visual storytelling</span>. I'm currently
                expanding my ML knowledge while honing my business intelligence skills.
              </p>
              <p>
                When I'm not wrangling data, I'm spreading positivity, making new connections,
                and exploring the diverse landscape of modern technology.
              </p>
            </motion.div>

            <motion.div variants={item} className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'LOCATION',  value: 'Singapore'    },
                { label: 'STATUS',    value: 'Currently Studying NTU, Bachelor in Information Engineering & Media'   },
                { label: 'FOCUS',     value: 'Data Analytics, Machine Learning, Computer Science' },
                { label: 'HIGHEST EDUCATION', value: 'Diploma in Big Data & Analytics, Temasek Polytechnic'       },
              ].map(({ label, value }) => (
                <div key={label} className="border-l-2 border-amber-glow/30 pl-3">
                  <div className="font-mono text-[9px] text-fog tracking-widest mb-0.5">{label}</div>
                  <div className="font-mono text-xs text-snow">{value}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Skills ── */}
          <div>
            <motion.div variants={item} className="flex items-center gap-3 mb-8">
              <span className="font-mono text-xs text-fog tracking-[0.2em]">TECHNICAL PROFICIENCY</span>
              <div className="flex-1 h-px bg-fog/10" />
            </motion.div>

            <div className="space-y-5">
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} index={i} />
              ))}
            </div>

            <motion.div
              variants={item}
              className="mt-10 p-5 border border-amber-glow/10 bg-graphite/40 relative"
            >
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-amber-glow/50" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-amber-glow/50" />
              <div className="font-mono text-[10px] text-amber-glow tracking-widest mb-3">CURRENTLY LEARNING</div>
              <div className="flex flex-wrap gap-2">
                {['LLM Integration', 'Analog Electronics', 'C', 'TypeScript', 'VBA'].map((t) => (
                  <span key={t} className="font-mono text-xs text-cyan-spark border border-cyan-spark/20 px-2 py-1 bg-cyan-spark/5">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Intro;