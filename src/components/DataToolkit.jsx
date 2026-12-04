import React from 'react';
import { Database, LineChart, Binary, CheckCircle2 } from 'lucide-react';
import { TOOLKIT_DATA } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';

export default function DataToolkit() {
  const spotlight = useSpotlight();

  const getCategoryIcon = (id) => {
    switch (id) {
      case 'extraction':
        return <Database size={22} color="var(--accent-cyan)" />;
      case 'bi':
        return <LineChart size={22} color="var(--accent-blue)" />;
      case 'math':
        return <Binary size={22} color="var(--accent-purple)" />;
      default:
        return <Database size={22} />;
    }
  };

  return (
    <section id="toolkit" className="section" style={{ background: 'rgba(9, 14, 23, 0.4)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Functional Data Architecture</span>
          <h2 className="section-title" data-magnify="true">
            The Data Analyst Toolkit
          </h2>
          <p className="section-subtitle">
            Grouped into functional pipelines: from ingestion and database normalization to business intelligence and statistical modeling.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 28
          }}
        >
          {TOOLKIT_DATA.map((pipeline) => (
            <div
              key={pipeline.id}
              className="spotlight-card"
              {...spotlight}
              style={{
                padding: 30,
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Card Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {getCategoryIcon(pipeline.id)}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: 2 }} data-magnify="true">
                    {pipeline.category}
                  </h3>
                  <span style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 600, letterSpacing: 0.5 }}>
                    CORE COMPETENCY
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 24 }}>
                {pipeline.description}
              </p>

              {/* Skills List with Proficiency Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 'auto' }}>
                {pipeline.skills.map((skill) => (
                  <div
                    key={skill.name}
                    data-cursor-badge="Skill"
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '10px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(4px)';
                      e.currentTarget.style.borderColor = 'rgba(0, 242, 254, 0.3)';
                      e.currentTarget.style.backgroundColor = 'rgba(0, 242, 254, 0.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>
                        {skill.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {skill.highlight}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        padding: '3px 8px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(0, 242, 254, 0.12)',
                        color: 'var(--accent-cyan)',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
