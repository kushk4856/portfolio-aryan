import React from 'react';
import { Database, Target, TrendingUp, ArrowUpRight, BarChart2 } from 'lucide-react';
import DataAnalystVisual3D from './DataAnalystVisual3D';
import ScrollReveal from './ScrollReveal';
import { useSpotlight } from '../hooks/useSpotlight';

export default function About() {
  const spotlight = useSpotlight();

  const philosophies = [
    {
      icon: <Database size={22} color="var(--accent-cyan)" />,
      title: 'Data Integrity & Pipelines',
      desc: 'Robust schema design, automated cleaning, and outlier detection ensuring models run on pristine datasets.'
    },
    {
      icon: <Target size={22} color="var(--accent-amber)" />,
      title: 'Hypothesis-Driven Modeling',
      desc: 'Formulating statistically sound experiments with confidence intervals rather than chasing vanity metrics.'
    },
    {
      icon: <TrendingUp size={22} color="var(--accent-blue)" />,
      title: 'Executive BI Storytelling',
      desc: 'High-impact Power BI & Tableau dashboards that synthesize millions of rows into direct bottom-line revenue levers.'
    }
  ];

  const metrics = [
    { value: '100M+', label: 'Rows Modeled' },
    { value: '99.4%', label: 'Statistical Confidence' },
    { value: '15+', label: 'BI Executive Suites' },
    { value: '< 24h', label: 'ETL Pipeline Latency' }
  ];

  return (
    <section id="about" className="section about-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '48px', textAlign: 'left', maxWidth: '820px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(0, 242, 254, 0.08)',
              border: '1px solid rgba(0, 242, 254, 0.25)',
              marginBottom: 16
            }}
          >
            <BarChart2 size={14} color="var(--accent-cyan)" />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'var(--accent-cyan)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase'
              }}
            >
              01 // About Me
            </span>
          </div>

          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }} data-magnify="true">
            Transforming Complex Data into <span className="gradient-text">Decisive Revenue Impact</span>
          </h2>
        </div>

        {/* 2-Column Responsive Layout: Left 3D Visual & Profile Space, Right ScrollReveal Story */}
        <div className="about-grid">
          {/* LEFT: 3D Data Analyst Visual Object & Image Profile Space */}
          <div className="about-visual-col">
            <div className="about-visual-sticky">
              <DataAnalystVisual3D />

              {/* Quick Metrics Bar below 3D Object */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 12,
                  marginTop: 20,
                  maxWidth: '480px',
                  margin: '20px auto 0 auto'
                }}
              >
                {metrics.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-panel"
                    style={{
                      padding: '14px 16px',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(11, 17, 28, 0.7)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.35rem',
                        fontWeight: 800,
                        color: idx === 0 ? 'var(--accent-cyan)' : idx === 1 ? 'var(--accent-amber)' : 'var(--accent-blue)',
                        lineHeight: 1.1
                      }}
                    >
                      {item.value}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em'
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: ScrollReveal Narrative & Strategic Philosophies */}
          <div className="about-content-col">
            {/* ScrollReveal Paragraph 1 - Matching reactbits.dev */}
            <div style={{ marginBottom: 32 }}>
              <ScrollReveal
                baseOpacity={0.12}
                enableBlur={true}
                blurStrength={6}
                baseRotation={1.5}
                wordAnimationEnd="bottom 80%"
                textClassName="about-scroll-text"
              >
                I am a results-driven Data Analyst specialized in turning massive, unstructured data lakes into strategic, highly profitable business clarity. From architecting scalable SQL pipelines and predictive Python modeling to designing executive-ready BI suites, I build systems that leaders rely on to deploy capital with surgical precision.
              </ScrollReveal>
            </div>

            {/* ScrollReveal Paragraph 2 - Philosophical Focus */}
            <div style={{ marginBottom: 40 }}>
              <ScrollReveal
                baseOpacity={0.15}
                enableBlur={true}
                blurStrength={5}
                baseRotation={0}
                wordAnimationEnd="bottom 80%"
                textClassName="about-scroll-subtext"
              >
                Rather than treating data as passive historical logs, I treat it as a live operational compass. Every analysis is grounded in statistical rigor, identifying hidden revenue churn, customer lifetime value anomalies, and high-yield opportunities before they show up on competitors' radars.
              </ScrollReveal>
            </div>

            {/* Strategic Pillars / Philosophies */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 36 }}>
              {philosophies.map((item, index) => (
                <div
                  key={index}
                  className="spotlight-card"
                  {...spotlight}
                  style={{
                    padding: '22px 24px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 18,
                    background: 'rgba(11, 17, 28, 0.65)',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {item.icon}
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: 6, color: '#fff' }} data-magnify="true">
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a
                href="#toolkit"
                className="btn btn-glowing"
                data-cursor-badge="View Stack"
                style={{ padding: '12px 28px', fontSize: '0.9rem' }}
              >
                <span>Explore Technical Toolkit</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href="#contact"
                className="btn btn-outline"
                data-cursor-badge="Say Hello"
                style={{ padding: '12px 24px', fontSize: '0.9rem' }}
              >
                <span>Initiate Discussion</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 56px;
          align-items: start;
        }

        .about-visual-sticky {
          position: sticky;
          top: 100px;
        }

        .about-scroll-text {
          font-family: var(--font-body);
          font-size: clamp(1.22rem, 2vw, 1.55rem);
          font-weight: 500;
          line-height: 1.65;
          color: #f8fafc;
        }

        .about-scroll-subtext {
          font-family: var(--font-body);
          font-size: clamp(1.02rem, 1.4vw, 1.18rem);
          font-weight: 400;
          line-height: 1.7;
          color: var(--text-secondary);
        }

        @media (max-width: 960px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .about-visual-sticky {
            position: relative;
            top: 0;
          }
        }
      `}</style>
    </section>
  );
}
