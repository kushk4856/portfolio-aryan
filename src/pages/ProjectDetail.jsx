import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  Database,
  ExternalLink,
  Code2,
  ZoomIn,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ScrollProgress from '../components/ui/ScrollProgress';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider';
import CodeBlock from '../components/ui/CodeBlock';
import CountUp from '../components/ui/CountUp';
import Lightbox from '../components/ui/Lightbox';

gsap.registerPlugin(ScrollTrigger);

const TOC_ITEMS = [
  { id: 'problem', label: 'Business Problem' },
  { id: 'dataset', label: 'Dataset & Preview' },
  { id: 'process', label: 'Analysis Process' },
  { id: 'before-after', label: 'Before & After' },
  { id: 'code', label: 'SQL / Python Code' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'insights', label: 'Key Insights' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'learned', label: 'What I Learned' },
];

export default function ProjectDetail() {
  const { slug } = useParams();
  const projectIndex = portfolio.projects.findIndex((p) => p.slug === slug);
  const project = portfolio.projects[projectIndex] || portfolio.projects[0];
  const prevProject =
    portfolio.projects[(projectIndex - 1 + portfolio.projects.length) % portfolio.projects.length];
  const nextProject = portfolio.projects[(projectIndex + 1) % portfolio.projects.length];

  const activeToc = useScrollSpy(
    TOC_ITEMS.map((t) => t.id),
    160
  );
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [openStep, setOpenStep] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const stepperLineRef = useRef(null);
  const stepperContainerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (reducedMotion || !stepperLineRef.current || !stepperContainerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stepperLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: stepperContainerRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.4,
          },
        }
      );
    }, stepperContainerRef);
    return () => ctx.revert();
  }, [slug, reducedMotion]);

  const [headerRow, ...previewRows] = project.dataset.preview;

  return (
    <>
      <ScrollProgress />
      <main className="section" style={{ paddingTop: 112, position: 'relative', zIndex: 10 }}>
        <div className="container">
          <Link
            to="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.88rem',
              color: 'var(--text-secondary)',
              marginBottom: 20,
            }}
          >
            <ArrowLeft size={15} /> All Projects
          </Link>

          {/* Mobile TOC Dropdown */}
          <div className="mobile-toc" style={{ marginBottom: 20 }}>
            <button
              type="button"
              onClick={() => setMobileTocOpen((v) => !v)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <span>On this page</span>
              <ChevronDown
                size={16}
                style={{ transform: mobileTocOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
              />
            </button>
            {mobileTocOpen && (
              <div
                style={{
                  marginTop: 8,
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: 8,
                }}
              >
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileTocOpen(false)}
                    style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="case-study-layout">
            {/* Sticky Sidebar TOC */}
            <aside className="desktop-toc">
              <div
                style={{
                  position: 'sticky',
                  top: 96,
                  padding: 18,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    marginBottom: 12,
                  }}
                >
                  On This Page
                </div>
                <ul style={{ listStyle: 'none', display: 'grid', gap: 8 }}>
                  {TOC_ITEMS.map((item) => {
                    const active = activeToc === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          style={{
                            display: 'block',
                            paddingLeft: 10,
                            borderLeft: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
                            fontSize: '0.84rem',
                            fontWeight: active ? 600 : 400,
                            color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Main Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 46, minWidth: 0 }}>
              {/* 1. Header */}
              <header>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                  <span className="pill-accent">{project.domain}</span>
                  {project.tools.map((t) => (
                    <span key={t} className="pill-subtle">
                      {t}
                    </span>
                  ))}
                </div>

                <h1 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.75rem)', marginBottom: 14 }}>
                  {project.title}
                </h1>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 20,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    marginBottom: 20,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Database size={14} color="var(--accent)" />
                    {project.dataset.rows.toLocaleString()} rows × {project.dataset.columns} cols
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={14} color="var(--accent)" /> Duration: {project.duration}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
                  <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    <Code2 size={15} /> GitHub Repo
                  </a>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-glowing btn-sm">
                    <ExternalLink size={15} /> Live Dashboard
                  </a>
                </div>

                <motion.img
                  layoutId={`project-img-${project.slug}`}
                  src={project.thumbnail}
                  alt={project.title}
                  style={{
                    width: '100%',
                    maxHeight: 380,
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                  }}
                />
              </header>

              {/* 2. Business Problem */}
              <section id="problem">
                <h2 style={subHeadingStyle}>Business Problem</h2>
                <p style={{ fontSize: '1.02rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                  {project.problem}
                </p>
              </section>

              {/* 3. Dataset + Preview */}
              <section id="dataset">
                <h2 style={subHeadingStyle}>Dataset &amp; Preview</h2>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
                  Source:{' '}
                  <a href={project.dataset.url} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                    {project.dataset.source} ↗
                  </a>
                </p>

                <div
                  style={{
                    overflowX: 'auto',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                  }}
                >
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    <thead>
                      <tr>
                        {headerRow.map((col, i) => (
                          <th
                            key={i}
                            style={{
                              textAlign: 'left',
                              padding: '10px 14px',
                              borderBottom: '1px solid var(--border-subtle)',
                              color: 'var(--accent)',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {previewRows.map((row, rIdx) => (
                        <motion.tr
                          key={rIdx}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: rIdx * 0.06 }}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              style={{
                                padding: '9px 14px',
                                borderBottom: '1px solid var(--border-subtle)',
                                color: 'var(--text-secondary)',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {cell}
                            </td>
                          ))}
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 4. Process Stepper */}
              <section id="process" ref={stepperContainerRef}>
                <h2 style={subHeadingStyle}>Analysis Process</h2>
                <div style={{ position: 'relative', paddingLeft: 28, display: 'grid', gap: 14 }}>
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 9,
                      top: 10,
                      bottom: 10,
                      width: 2,
                      background: 'var(--border-subtle)',
                    }}
                  >
                    <div
                      ref={stepperLineRef}
                      style={{
                        width: '100%',
                        height: '100%',
                        background: 'var(--accent)',
                        transformOrigin: 'top center',
                      }}
                    />
                  </div>

                  {project.process.map((item, idx) => {
                    const isOpen = openStep === idx;
                    return (
                      <div
                        key={item.step}
                        onClick={() => setOpenStep(isOpen ? -1 : idx)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setOpenStep(isOpen ? -1 : idx);
                          }
                        }}
                        style={{
                          position: 'relative',
                          padding: '14px 18px',
                          borderRadius: 'var(--radius-md)',
                          background: 'var(--bg-surface)',
                          border: `1px solid ${isOpen ? 'var(--border-active)' : 'var(--border-subtle)'}`,
                          cursor: 'pointer',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            left: -24,
                            top: 18,
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            background: isOpen ? 'var(--accent)' : 'var(--bg-surface-elevated)',
                            border: '2px solid var(--accent)',
                          }}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                            {idx + 1}. {item.step}
                          </span>
                          <ChevronDown
                            size={15}
                            style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                          />
                        </div>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              style={{ overflow: 'hidden', marginTop: 8, fontSize: '0.9rem', color: 'var(--text-secondary)' }}
                            >
                              {item.detail}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 5. Before / After */}
              <section id="before-after">
                <h2 style={subHeadingStyle}>Before &amp; After Data Cleaning</h2>
                <BeforeAfterSlider before={project.beforeAfter.before} after={project.beforeAfter.after} />
              </section>

              {/* 6. Code Snippets */}
              <section id="code">
                <h2 style={subHeadingStyle}>Key SQL &amp; Python Snippets</h2>
                <div style={{ display: 'grid', gap: 18 }}>
                  {project.code.map((block, idx) => (
                    <CodeBlock key={idx} language={block.language} title={block.title} snippet={block.snippet} />
                  ))}
                </div>
              </section>

              {/* 7. Dashboard */}
              <section id="dashboard">
                <h2 style={subHeadingStyle}>Dashboard Preview</h2>
                {project.dashboardEmbed ? (
                  <iframe
                    src={project.dashboardEmbed}
                    title={`${project.title} Dashboard`}
                    style={{ width: '100%', height: 420, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' }}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    style={{
                      position: 'relative',
                      width: '100%',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                      overflow: 'hidden',
                      cursor: 'zoom-in',
                      background: 'var(--bg-surface)',
                      padding: 0,
                    }}
                  >
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} dashboard preview`}
                      style={{ width: '100%', maxHeight: 360, objectFit: 'cover', display: 'block' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 12,
                        right: 12,
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(6, 9, 14, 0.8)',
                        color: '#fff',
                        fontSize: '0.78rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <ZoomIn size={14} /> Click to zoom
                    </span>
                  </button>
                )}
              </section>

              {/* 8. Key Insights */}
              <section id="insights">
                <h2 style={subHeadingStyle}>Key Insights</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: 16 }}>
                  {project.insights.map((ins, i) => (
                    <div
                      key={i}
                      style={{
                        padding: 20,
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 800, color: 'var(--accent)' }}>
                        <CountUp value={ins.value} prefix={ins.prefix || ''} suffix={ins.suffix || ''} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem', margin: '4px 0 6px' }}>{ins.label}</div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{ins.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 9. Recommendations */}
              <section id="recommendations">
                <h2 style={subHeadingStyle}>Recommendations</h2>
                <ul style={{ paddingLeft: 20, display: 'grid', gap: 10, color: 'var(--text-secondary)' }}>
                  {project.recommendations.map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </section>

              {/* 10. What I Learned */}
              <section id="learned">
                <h2 style={subHeadingStyle}>What I Learned &amp; Challenges</h2>
                <ul style={{ paddingLeft: 20, display: 'grid', gap: 10, color: 'var(--text-secondary)' }}>
                  {project.learnings.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </section>

              {/* 11. Prev / Next Navigation */}
              <nav
                aria-label="Project navigation"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 16,
                  flexWrap: 'wrap',
                  paddingTop: 24,
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <Link to={`/projects/${prevProject.slug}`} className="btn btn-outline btn-sm">
                  <ArrowLeft size={14} /> {prevProject.domain}
                </Link>
                <Link to={`/projects/${nextProject.slug}`} className="btn btn-outline btn-sm">
                  {nextProject.domain} <ArrowRight size={14} />
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </main>

      <Lightbox
        isOpen={lightboxOpen}
        imageSrc={project.thumbnail}
        alt={project.title}
        onClose={() => setLightboxOpen(false)}
      />

      <style>{`
        .case-study-layout {
          display: grid;
          grid-template-columns: 230px 1fr;
          gap: 36px;
          align-items: start;
        }
        .mobile-toc {
          display: none;
        }
        .pill-accent {
          padding: 4px 12px;
          border-radius: var(--radius-full);
          background: var(--accent-soft);
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 0.74rem;
          font-weight: 600;
        }
        .pill-subtle {
          padding: 4px 12px;
          border-radius: var(--radius-full);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          font-family: var(--font-mono);
          font-size: 0.74rem;
          color: var(--text-secondary);
        }
        @media (max-width: 960px) {
          .case-study-layout {
            grid-template-columns: 1fr;
          }
          .desktop-toc {
            display: none;
          }
          .mobile-toc {
            display: block;
          }
        }
      `}</style>
    </>
  );
}

const subHeadingStyle = {
  fontSize: '1.45rem',
  marginBottom: 14,
  color: 'var(--text-primary)',
};
