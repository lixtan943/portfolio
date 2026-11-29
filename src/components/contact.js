// src/components/contact.js
import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const contactMethods = [
  {
    label: 'EMAIL',
    value: 'melvintan943@email.com',
    href: 'mailto:melvintan943@email.com',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
  },
  {
    label: 'LINKEDIN',
    value: 'Melvin Tan',
    href: 'https://www.linkedin.com/in/melvin-tan-283023218/',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'TELEGRAM',
    value: '@Noir_Tan',
    href: 'https://t.me/Noir_Tan',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M21.198 2.433a2.242 2.242 0 00-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21-.42.147-.94.332-1.283.344-.782.016-1.612-.518-1.612-.518s1.001-.518 1.928-.803l2.108-.618 8.931-3.445 7.88-3.023a.668.668 0 01.253-.031zM4.249 7.847l2.59 8.562.358-4.048 9.124-8.127a.252.252 0 01.26-.025.233.233 0 01.064.223l-7.196 8.56-1.63 4.487-3.57-9.632z"/>
      </svg>
    ),
  },
];

const vp = { once: false, margin: '-80px' };

const API_URL = process.env.REACT_APP_API_URL || '';

const Contact = () => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: '-80px' });
  const emptyForm = { name: '', email: '', message: '', website: '' };
  const [formState, setFormState] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('');
  const [count, setCount] = useState(null);
  const [focused, setFocused] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/api/count`)
      .then((r) => r.json())
      .then((d) => typeof d.count === 'number' && setCount(d.count))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');

      if (typeof data.count === 'number') setCount(data.count);
      setFormState(emptyForm);
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      setErrorMsg(err.message || 'Could not send your message. Please try again.');
      setStatus('error');
    }
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  const inputClass = (field) =>
    `w-full border px-4 py-3 font-mono text-base md:text-sm text-[#121214] placeholder-[#999] outline-none transition-all duration-300 ${
      focused === field
        ? 'border-amber-glow shadow-[0_0_0_1px_rgba(245,158,11,0.2)]'
        : 'border-fog/15 hover:border-fog/30'
    }`;

  return (
    <section id="contact" className="relative bg-carbon py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={sectionRef}
          variants={stagger}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
        >
          {/* Left */}
          <div>
            <motion.div variants={item} className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-amber-glow" />
              <span className="font-mono text-xs text-amber-glow tracking-[0.25em]">04. CONTACT</span>
            </motion.div>

            <motion.h2
              variants={item}
              className="font-orbitron font-bold text-snow mb-6 leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              LET'S BUILD
              <br />
              SOMETHING
              <br />
              <span className="text-amber-glow">TOGETHER</span>
            </motion.h2>

            <motion.p variants={item} className="text-fog leading-relaxed mb-10 max-w-sm">
              Whether you're looking for a data analyst, have a project idea, or just want to
              say hi. <br />
              My inbox is always open. <br />
              I will respond as soon as possible.
            </motion.p>

            <motion.div variants={item} className="space-y-4">
              {contactMethods.map(({ label, value, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border border-fog/10 hover:border-amber-glow/30 bg-graphite/20 hover:bg-graphite/50 transition-all duration-300 group"
                >
                  <div className="text-amber-glow group-hover:scale-110 transition-transform">{icon}</div>
                  <div>
                    <div className="font-mono text-[9px] text-fog tracking-widest">{label}</div>
                    <div className="font-mono text-xs text-snow mt-0.5 break-all">{value}</div>
                  </div>
                  <div className="ml-auto text-fog group-hover:text-amber-glow transition-colors text-xs">→</div>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Form — self-stretch + flex col so border fills full column height */}
          <motion.div variants={item} className="w-full self-stretch flex flex-col">
            <div className="border border-fog/10 p-6 lg:p-8 bg-graphite/20 relative flex-1 flex flex-col">
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-amber-glow/40" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-amber-glow/40" />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div className="font-mono text-xs text-amber-glow tracking-widest">
                  SEND_MESSAGE.form
                </div>
                {count !== null && (
                  <div className="font-mono text-[10px] text-fog tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-spark" />
                    <span className="text-cyan-spark font-bold">{count}</span>
                    {count === 1 ? 'PERSON HAS' : 'PEOPLE HAVE'} EMAILED ME
                  </div>
                )}
              </div>

              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center gap-4"
                >
                  <div className="w-12 h-12 border-2 border-amber-glow flex items-center justify-center text-amber-glow text-2xl">✓</div>
                  <div className="font-orbitron text-snow font-bold">MESSAGE SENT!</div>
                  <div className="font-mono text-xs text-fog">I'll get back to you shortly.</div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-4">
                  {/* Hidden spam trap — real users never see or fill this */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={formState.website}
                    onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                    style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                  />
                  <div>
                    <label className="font-mono text-[10px] text-fog tracking-widest block mb-1.5">NAME *</label>
                    <input
                      type="text" required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
                      placeholder="Your full name"
                      className={inputClass('name')}
                      style={{ backgroundColor: '#f5f5f5', color: '#121214' }}
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-fog tracking-widest block mb-1.5">EMAIL *</label>
                    <input
                      type="email" required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
                      placeholder="your@email.com"
                      className={inputClass('email')}
                      style={{ backgroundColor: '#f5f5f5', color: '#121214' }}
                    />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <label className="font-mono text-[10px] text-fog tracking-widest block mb-1.5">MESSAGE *</label>
                    <textarea
                      required rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      onFocus={() => setFocused('msg')} onBlur={() => setFocused('')}
                      placeholder="Tell me more about yourself, project, or opportunity :)"
                      className={`${inputClass('msg')} resize-none flex-1`}
                      style={{ backgroundColor: '#f5f5f5', color: '#121214' }}
                    />
                  </div>
                  {status === 'error' && (
                    <div className="font-mono text-xs text-red-400 border border-red-400/30 bg-red-400/5 px-3 py-2">
                      {errorMsg}
                    </div>
                  )}
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={status === 'sending' ? {} : { scale: 1.01 }}
                    whileTap={status === 'sending' ? {} : { scale: 0.99 }}
                    className="w-full bg-amber-glow text-void font-orbitron font-bold text-sm tracking-widest py-4 hover:bg-amber-soft transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE →'}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={vp}
        transition={{ duration: 0.6 }}
        className="mt-24 border-t border-fog/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] text-fog tracking-widest">© MELVIN TAN - DATA ANALYST</span>
          <span className="font-mono text-[10px] text-fog/40 tracking-widest">BUILT WITH REACT + TAILWIND + FRAMER MOTION</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;