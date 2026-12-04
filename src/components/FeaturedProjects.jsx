import React, { useState } from 'react';
import { ArrowUpRight, Code, Eye, Layers, Copy, Check } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';

export default function FeaturedProjects() {
  const spotlight = useSpotlight();
  const [activeTabs, setActiveTabs] = useState({
    'churn-engine': 'overview',
    'powerbi-executive': 'overview',
    'fraud-classifier': 'overview',
    'healthcare-trends': 'overview'
  });
  const [copiedId, setCopiedId] = useState(null);
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  const setTab = (projectId, tab) => {
    setActiveTabs((prev) => ({ ...prev, [projectId]: tab }));
  };

  const handleCopyCode = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Analytical Case Studies</span>
          <h2 className="section-title" data-magnify="true">
            Featured Analytics Projects
          </h2>
          <p className="section-subtitle">
            Not just GitHub repositories — each case study demonstrates problem framing, SQL transformations, statistical validation, and executive business impact.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: 32
          }}
        >
          {PROJECTS_DATA.map((project) => {
            const currentTab = activeTabs[project.id] || 'overview';

            return (
              <article
                key={project.id}
                className="spotlight-card"
                {...spotlight}
                style={{
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Visual Thumbnail */}
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '16 / 10',
                    background: '#070b14',
                    overflow: 'hidden'
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />

                  {/* Badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(6, 9, 14, 0.85)',
                      backdropFilter: 'blur(8px)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--accent-cyan)',
                      border: '1px solid rgba(0, 242, 254, 0.3)'
                    }}
                  >
                    {project.badge}
                  </div>
                </div>

                {/* Body Content */}
                <div style={{ padding: 26, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3
                    style={{ fontSize: '1.3rem', marginBottom: 12 }}
                    data-magnify="true"
                  >
                    {project.title}
                  </h3>

                  {/* Tab Navigation */}
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      background: 'rgba(255, 255, 255, 0.04)',
                      padding: 4,
                      borderRadius: 'var(--radius-sm)',
                      marginBottom: 18
                    }}
                  >
                    <button
                      onClick={() => setTab(project.id, 'overview')}
                      data-cursor-badge="Overview"
                      style={{
                        flex: 1,
                        padding: '6px 10px',
                        borderRadius: 6,
                        border: 'none',
                        background: currentTab === 'overview' ? 'rgba(0, 242, 254, 0.15)' : 'transparent',
                        color: currentTab === 'overview' ? '#00f2fe' : 'var(--text-muted)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      Impact Overview
                    </button>

                    <button
                      onClick={() => setTab(project.id, 'sql')}
                      data-cursor-badge="SQL Code"
                      style={{
                        flex: 1,
                        padding: '6px 10px',
                        borderRadius: 6,
                        border: 'none',
                        background: currentTab === 'sql' ? 'rgba(0, 242, 254, 0.15)' : 'transparent',
                        color: currentTab === 'sql' ? '#00f2fe' : 'var(--text-muted)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      SQL Snippet
                    </button>
                  </div>

                  {/* Tab 1: Problem -> Insight -> Impact */}
                  {currentTab === 'overview' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                      <div
                        style={{
                          background: 'rgba(255, 255, 255, 0.02)',
                          borderLeft: '3px solid var(--accent-rose)',
                          padding: '10px 14px',
                          borderRadius: '0 6px 6px 0'
                        }}
                      >
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-rose)', textTransform: 'uppercase' }}>
                          The Business Problem
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                          {project.problem}
                        </div>
                      </div>

                      <div
                        style={{
                          background: 'rgba(255, 255, 255, 0.02)',
                          borderLeft: '3px solid var(--accent-amber)',
                          padding: '10px 14px',
                          borderRadius: '0 6px 6px 0'
                        }}
                      >
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-amber)', textTransform: 'uppercase' }}>
                          Analytical Insight
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                          {project.insight}
                        </div>
                      </div>

                      <div
                        style={{
                          background: 'rgba(255, 255, 255, 0.02)',
                          borderLeft: '3px solid var(--accent-emerald)',
                          padding: '10px 14px',
                          borderRadius: '0 6px 6px 0'
                        }}
                      >
                        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-emerald)', textTransform: 'uppercase' }}>
                          Business Impact
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                          {project.businessImpact}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tab 2: SQL Snippet */}
                  {currentTab === 'sql' && (
                    <div style={{ position: 'relative', marginBottom: 20 }}>
                      <pre
                        style={{
                          background: '#04070d',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '14px',
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-mono)',
                          color: '#38bdf8',
                          lineHeight: 1.5,
                          maxHeight: 220,
                          overflowY: 'auto'
                        }}
                      >
                        <code>{project.sqlSnippet}</code>
                      </pre>
                      <button
                        onClick={() => handleCopyCode(project.id, project.sqlSnippet)}
                        style={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          background: 'rgba(255, 255, 255, 0.1)',
                          border: 'none',
                          color: '#fff',
                          padding: '4px 8px',
                          borderRadius: 4,
                          fontSize: '0.72rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          cursor: 'pointer'
                        }}
                      >
                        {copiedId === project.id ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                        <span>{copiedId === project.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  )}

                  {/* KPI Metrics Row */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: 10,
                      background: 'rgba(255, 255, 255, 0.02)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '12px 14px',
                      marginBottom: 18
                    }}
                  >
                    {project.kpis.slice(0, 2).map((kpi, idx) => (
                      <div key={idx}>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                          {kpi.label}
                        </div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
                          {kpi.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: '0.72rem',
                          padding: '3px 8px',
                          borderRadius: 4,
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Link */}
                  <div style={{ marginTop: 'auto' }}>
                    <button
                      onClick={() => setSelectedModalProject(project)}
                      className="btn-icon-link"
                      data-cursor-badge="Inspect"
                      style={{
                        background: 'none',
                        border: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        color: 'var(--accent-cyan)',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      <span>Deep Dive Case Study</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedModalProject && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(4, 7, 13, 0.88)',
            backdropFilter: 'blur(16px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24
          }}
          onClick={() => setSelectedModalProject(null)}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: 780,
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: 32,
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedModalProject(null)}
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >
              &times;
            </button>

            <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600, textTransform: 'uppercase' }}>
              {selectedModalProject.badge}
            </span>
            <h2 style={{ fontSize: '1.6rem', marginTop: 4, marginBottom: 16 }}>
              {selectedModalProject.title}
            </h2>

            <img
              src={selectedModalProject.image}
              alt={selectedModalProject.title}
              style={{ width: '100%', borderRadius: 'var(--radius-md)', marginBottom: 24 }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 24 }}>
              {selectedModalProject.kpis.map((kpi, idx) => (
                <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: 12, borderRadius: 8 }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{kpi.label}</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>{kpi.value}</div>
                </div>
              ))}
            </div>

            <h4 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Problem Statement</h4>
            <p style={{ fontSize: '0.92rem', marginBottom: 16 }}>{selectedModalProject.problem}</p>

            <h4 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Key Analytics Finding</h4>
            <p style={{ fontSize: '0.92rem', marginBottom: 16 }}>{selectedModalProject.insight}</p>

            <h4 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Business Outcome</h4>
            <p style={{ fontSize: '0.92rem', marginBottom: 24 }}>{selectedModalProject.businessImpact}</p>

            <h4 style={{ fontSize: '1.1rem', marginBottom: 8 }}>Core SQL Pipeline Query</h4>
            <pre
              style={{
                background: '#04070d',
                padding: 16,
                borderRadius: 8,
                fontSize: '0.78rem',
                color: '#38bdf8',
                overflowX: 'auto'
              }}
            >
              <code>{selectedModalProject.sqlSnippet}</code>
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
