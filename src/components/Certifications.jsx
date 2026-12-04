import React, { useState } from 'react';
import { Award, CheckCircle, ExternalLink, ZoomIn } from 'lucide-react';
import { CERTIFICATES_DATA } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';

export default function Certifications() {
  const spotlight = useSpotlight();
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certificates" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Verified Milestones</span>
          <h2 className="section-title" data-magnify="true">
            Professional Certifications
          </h2>
          <p className="section-subtitle">
            Accredited credentials confirming deep competency in data modeling, DAX architecture, and relational SQL queries. Click to inspect credential verification.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 28
          }}
        >
          {CERTIFICATES_DATA.map((cert) => (
            <div
              key={cert.id}
              className="spotlight-card"
              {...spotlight}
              onClick={() => setActiveCert(cert)}
              data-cursor-badge="Inspect"
              style={{
                padding: 22,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Image Preview Container */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '16 / 11',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  background: '#090e18',
                  marginBottom: 16,
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  position: 'relative'
                }}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    right: 10,
                    background: 'rgba(6, 9, 14, 0.85)',
                    backdropFilter: 'blur(6px)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.72rem',
                    color: 'var(--accent-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4
                  }}
                >
                  <ZoomIn size={12} />
                  <span>Inspect</span>
                </div>
              </div>

              <div style={{ fontSize: '0.78rem', color: 'var(--accent-amber)', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
                {cert.issuer}
              </div>

              <h3 style={{ fontSize: '1.2rem', marginBottom: 10 }} data-magnify="true">
                {cert.title}
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                {cert.skills.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    style={{
                      fontSize: '0.72rem',
                      padding: '3px 8px',
                      borderRadius: 4,
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--accent-emerald)' }}>
                  <CheckCircle size={14} />
                  <span>Verified Credential</span>
                </span>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{cert.level}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Modal Lightbox */}
      {activeCert && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(3, 5, 8, 0.88)',
            backdropFilter: 'blur(16px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24
          }}
          onClick={() => setActiveCert(null)}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: 820,
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: 28,
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveCert(null)}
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

            <div style={{ fontSize: '0.8rem', color: 'var(--accent-amber)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>
              {activeCert.issuer}
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 18 }}>
              {activeCert.title}
            </h2>

            <img
              src={activeCert.image}
              alt={activeCert.title}
              style={{
                width: '100%',
                borderRadius: 'var(--radius-md)',
                marginBottom: 20,
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 14,
                background: 'rgba(255, 255, 255, 0.02)',
                padding: 16,
                borderRadius: 'var(--radius-sm)',
                marginBottom: 20
              }}
            >
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>CREDENTIAL ID</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                  {activeCert.id}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>STATUS</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent-emerald)' }}>
                  ✓ Authenticated &amp; Active
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>VERIFICATION</div>
                <a
                  href={activeCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent-cyan)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                >
                  <span>Verify Online</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {activeCert.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
