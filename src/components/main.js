// src/components/main.js
import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

import professionalImg from '../assets/professionalImg_myself.png';

// ─── Animated Background Canvas ───────────────────────────────────────────
const AnimatedBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let rafId;
    let progress = 0;
    let settled = false;
    let particles = [];

    const buildParticles = (w, h) => {
      particles = Array.from({ length: 80 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.45 + 0.1,
      }));
    };

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      buildParticles(canvas.offsetWidth, canvas.offsetHeight);
    };

    resize();

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = `rgba(245,158,11,${progress * 0.045})`;
      ctx.lineWidth = 0.5;
      for (let x = 0; x <= w; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y <= h; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      particles.forEach((pt) => {
        if (!settled) {
          pt.x += pt.vx; pt.y += pt.vy;
          if (pt.x < 0) pt.x = w; if (pt.x > w) pt.x = 0;
          if (pt.y < 0) pt.y = h; if (pt.y > h) pt.y = 0;
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,158,11,${pt.alpha * progress})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(245,158,11,${(1 - dist / 120) * 0.08 * progress})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }

      if (progress < 1) {
        progress = Math.min(1, progress + 0.008);
      } else if (!settled) {
        particles.forEach((pt) => { pt.vx *= 0.96; pt.vy *= 0.96; });
        const maxV = Math.max(...particles.map((p) => Math.abs(p.vx) + Math.abs(p.vy)));
        if (maxV < 0.002) { settled = true; return; }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    let lastW = canvas.offsetWidth;
    const onResize = () => {
      if (canvas.offsetWidth === lastW) return; // ignore address-bar height changes
      lastW = canvas.offsetWidth;
      resize();
      particles.forEach((p) => { p.vx = 0; p.vy = 0; });
      progress = 1;
      settled = false;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(rafId); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ display: 'block' }} />
  );
};

// ─── Social Links ──────────────────────────────────────────────────────────
const socials = [
  {
    label: 'WA', href: 'https://wa.me/6591001659?s=p',
    icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  },
  {
    label: 'IG', href: 'https://www.instagram.com/_muffinwizz_/',
    icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>,
  },
  {
    label: 'LI', href: 'https://www.linkedin.com/in/melvin-tan-283023218/',
    icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>,
  },
  {
    label: 'TG', href: 'https://t.me/Noir_Tan',
    icon: <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M21.198 2.433a2.242 2.242 0 00-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405.15 405.15 0 01-2.849 1.09c-.42.147-.94.332-1.283.344-.782.016-1.612-.518-1.612-.518s1.001-.518 1.928-.803l2.108-.618 8.931-3.445 7.88-3.023a.668.668 0 01.253-.031zM4.249 7.847l2.59 8.562.358-4.048 9.124-8.127a.252.252 0 01.26-.025.233.233 0 01.064.223l-7.196 8.56-1.63 4.487-3.57-9.632z"/></svg>,
  },
];

const START = new Date(2021, 3, 1); // month is 0-indexed, so 3 = April
const getYearsLearning = () => {
  const now = new Date();
  let years = now.getFullYear() - START.getFullYear();
  if (now < new Date(now.getFullYear(), START.getMonth(), START.getDate())) {
    years -= 1;
  }
  return `${years}+`;
};

const stats = [
  { label: 'PROJECTS', value: '12+' },
  { label: 'DATASETS ANALYZED', value: '50+' },
  { label: 'TOOLS MASTERED', value: '8' },
  { label: 'YEARS LEARNING', value: getYearsLearning() },
];

// Shared viewport config — once: false means replay every time it re-enters
const vp = { once: false, margin: '-80px' };

// ─── Main Component ─────────────────────────────────────────────────────────
const Main = () => {
  // Stagger container uses whileInView too — children inherit the in-view state
  // via variants so we keep the stagger behaviour
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="home" className="relative bg-void overflow-hidden">

      <AnimatedBackground />

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(245,158,11,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative flex flex-col min-h-screen">

        {/* Hero grid */}
        <div className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 pt-24 pb-0 grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left: Text — stagger container uses whileInView */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            className="flex flex-col gap-6 z-10 justify-center"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <div className="h-px w-12 bg-amber-glow" />
              <span className="font-mono text-xs text-amber-glow tracking-[0.25em] uppercase">
                Aspiring Data Scientist
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-orbitron font-black leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            >
              <span className="text-snow">Hi, </span>
              <span className="text-snow">I'm</span>
              <br />
              <span className="text-snow glow-amber">Melvin</span>
              <span className="text-amber-glow glow-amber">.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-fog text-base md:text-lg leading-relaxed max-w-md font-sans"
            >
              Turning raw data into{' '}
              <span className="text-cyan-spark font-medium">actionable insights</span>.
              I build dashboards, models, and visualizations that tell compelling stories.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-1 gap-2">
              {[
                { icon: '🚀', text: 'Always seeking opportunities to learn' },
                { icon: '📈', text: 'Passionate about Data Analytics' },
                { icon: '🤝', text: 'Connector & collaborator at heart' },
                { icon: '👨‍💻', text: 'Exploring diverse tech fields' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="text-sm">{icon}</span>
                  <span className="font-mono text-xs text-fog tracking-wide">{text}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <div className="font-mono text-xs tracking-widest bg-amber-glow text-void px-6 py-3 font-bold cursor-default select-none">
                VIEW MEDIA →
              </div>
              <div className="flex items-center gap-3">
                {socials.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-fog/20 flex items-center justify-center text-fog hover:border-amber-glow hover:text-amber-glow transition-all duration-300 hover:shadow-[0_0_12px_rgba(245,158,11,0.3)]"
                    aria-label={label}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Photo */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={vp}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block self-stretch h-[420px] sm:h-[480px] lg:h-auto"
          >
            <div className="absolute inset-0 border border-amber-glow/15">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-amber-glow" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-amber-glow" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-amber-glow" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-amber-glow" />
            </div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, rgba(245,158,11,0.07) 0%, transparent 70%)' }}
            />
            <div className="absolute top-3 left-3 right-3 bottom-0.5 overflow-hidden flex items-end justify-center">
              <img
                src={professionalImg}
                alt="Melvin Tan"
                className="w-full h-full object-contain object-bottom"
                style={{ filter: 'grayscale(15%) contrast(1.05)' }}
              />
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="border-t border-b border-fog/10 bg-carbon/50 backdrop-blur-sm mt-12"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 md:divide-x divide-fog/10">
              {stats.map(({ label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 + i * 0.08 }}
                  className="px-6 py-4 flex flex-col gap-1"
                >
                  <span className="font-orbitron font-bold text-2xl text-amber-glow">{value}</span>
                  <span className="font-mono text-[10px] text-fog tracking-widest uppercase">{label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Main;