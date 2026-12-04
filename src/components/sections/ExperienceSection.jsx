import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const { experience } = portfolio;
  const lineRef = useRef(null);
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState({ 0: true });

  useEffect(() => {
    if (!experience.enabled || reducedMotion || !lineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            end: 'bottom 78%',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [experience.enabled, reducedMotion]);

  if (!experience.enabled || experience.items.length === 0) return null;

  const title = experience.isFresherActivities ? 'Hackathons & Activities' : 'Experience & Activities';

  return (
    <section id="experience" ref={sectionRef} className="section">
      <div className="container">
        <div style={{ marginBottom: 48 }}>
          <span className="section-tag">// experience</span>
          <h2 className="section-title">
            {title.split('&')[0]}
            {title.includes('&') && <span className="gradient-text">&amp;{title.split('&')[1]}</span>}
          </h2>
        </div>

        <div className="timeline-wrapper">
          {/* Center Track */}
          <div className="timeline-track" aria-hidden="true">
            <div ref={lineRef} className="timeline-line-fill" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {experience.items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isOpen = !!expanded[idx];

              return (
                <div key={`${item.org}-${idx}`} className={`timeline-row ${isLeft ? 'left' : 'right'}`}>
                  {/* Dot */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    className="timeline-dot"
                    aria-hidden="true"
                  />

                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45 }}
                    whileHover={{ y: -4 }}
                    onClick={() => setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
                      }
                    }}
                    className="timeline-card"
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 'var(--radius-sm)',
                            background: 'var(--accent-soft)',
                            color: 'var(--accent)',
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {item.logo}
                        </div>
                        <div>
                          <h3 style={{ fontSize: '1.08rem', marginBottom: 2 }}>{item.role}</h3>
                          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                            {item.org} · <span style={{ color: 'var(--accent)' }}>{item.type}</span>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                          {item.start} – {item.end}
                        </span>
                        <ChevronDown
                          size={16}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                            color: 'var(--text-muted)',
                          }}
                        />
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{
                            overflow: 'hidden',
                            marginTop: 14,
                            paddingLeft: 18,
                            display: 'grid',
                            gap: 8,
                            color: 'var(--text-secondary)',
                            fontSize: '0.9rem',
                          }}
                        >
                          {item.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .timeline-wrapper {
          position: relative;
          padding: 8px 0;
        }
        .timeline-track {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          transform: translateX(-50%);
          background: var(--border-subtle);
        }
        .timeline-line-fill {
          width: 100%;
          height: 100%;
          background: linear-gradient(180deg, var(--accent), var(--accent-blue));
          transform-origin: top center;
        }
        .timeline-row {
          position: relative;
          display: flex;
          width: 100%;
        }
        .timeline-row.left {
          justify-content: flex-start;
          padding-right: calc(50% + 28px);
        }
        .timeline-row.right {
          justify-content: flex-end;
          padding-left: calc(50% + 28px);
        }
        .timeline-dot {
          position: absolute;
          left: 50%;
          top: 24px;
          width: 14px;
          height: 14px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: var(--accent);
          border: 3px solid var(--bg-main);
          box-shadow: 0 0 0 4px var(--accent-soft);
          z-index: 2;
        }
        .timeline-card {
          width: 100%;
          padding: 20px 22px;
          border-radius: var(--radius-lg);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          cursor: pointer;
          box-shadow: var(--shadow-card);
          transition: border-color 0.2s ease;
        }
        .timeline-card:hover {
          border-color: var(--border-active);
        }
        @media (max-width: 820px) {
          .timeline-track {
            left: 16px;
          }
          .timeline-dot {
            left: 16px;
          }
          .timeline-row.left,
          .timeline-row.right {
            justify-content: flex-start;
            padding-left: 42px;
            padding-right: 0;
          }
        }
      `}</style>
    </section>
  );
}
