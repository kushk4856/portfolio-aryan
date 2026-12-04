import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, X } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import FilterTabs from '../ui/FilterTabs';

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [flippedMap, setFlippedMap] = useState({});
  const [issuerFilter, setIssuerFilter] = useState('All');

  const certs = portfolio.certifications;
  const showIssuerTabs = certs.length > 8;
  const issuers = ['All', ...Array.from(new Set(certs.map((c) => c.issuer)))];

  const visibleCerts =
    issuerFilter === 'All' ? certs : certs.filter((c) => c.issuer === issuerFilter);

  const featuredCerts = visibleCerts.filter((c) => c.featured);
  const shortCourses = visibleCerts.filter((c) => !c.featured);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  const toggleFlip = (id) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
            marginBottom: 36,
          }}
        >
          <div>
            <span className="section-tag">// certifications</span>
            <h2 className="section-title" style={{ marginBottom: 6 }}>
              Verified <span className="gradient-text">Credentials</span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Hover or tap a card to flip for skills; click to inspect the full certificate.
            </p>
          </div>

          {showIssuerTabs && (
            <FilterTabs
              tabs={issuers}
              activeTab={issuerFilter}
              onChange={setIssuerFilter}
              layoutId="cert-issuer-pill"
            />
          )}
        </div>

        {/* Featured 3D Flip Cards */}
        <div className="certs-grid">
          {featuredCerts.map((cert, idx) => {
            const isFlipped = !!flippedMap[cert.credentialId];
            return (
              <motion.div
                key={cert.credentialId}
                initial={{ opacity: 0, rotateY: 90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`cert-flip-wrap ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => setSelectedCert(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${cert.title} certificate`}
              >
                <div className="cert-flip-inner">
                  {/* Front */}
                  <div className="cert-face cert-front">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-full)',
                          background: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                        }}
                      >
                        {cert.logo}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {cert.date}
                      </span>
                    </div>

                    <div style={{ marginTop: 20 }}>
                      <Award size={26} color="var(--accent)" style={{ marginBottom: 12 }} />
                      <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{cert.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{cert.issuer}</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        ID: {cert.credentialId}
                      </span>
                      <button
                        type="button"
                        className="cert-tap-flip"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFlip(cert.credentialId);
                        }}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--accent)',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        Flip ↻
                      </button>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="cert-face cert-back">
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--accent)',
                          textTransform: 'uppercase',
                          marginBottom: 10,
                        }}
                      >
                        Skills Covered
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {cert.skills.map((s) => (
                          <span
                            key={s}
                            style={{
                              padding: '4px 10px',
                              borderRadius: 'var(--radius-full)',
                              background: 'var(--bg-surface-elevated)',
                              border: '1px solid var(--border-subtle)',
                              fontSize: '0.76rem',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="btn btn-glowing btn-sm"
                      >
                        Verify <ExternalLink size={13} />
                      </a>
                      {cert.relatedProject && (
                        <Link
                          to={`/projects/${cert.relatedProject}`}
                          onClick={(e) => e.stopPropagation()}
                          style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}
                        >
                          Applied in →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Short Courses as Chips */}
        {shortCourses.length > 0 && (
          <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {shortCourses.map((course, idx) => (
              <motion.button
                key={course.credentialId}
                type="button"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                onClick={() => setSelectedCert(course)}
                style={{
                  padding: '9px 16px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Award size={14} color="var(--accent)" />
                <span>{course.title}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.76rem' }}>({course.issuer})</span>
              </motion.button>
            ))}
          </div>
        )}

        {/* Issuer Logo Marquee (pauses on hover) */}
        <div className="issuer-marquee" aria-hidden="true">
          <div className="issuer-marquee-track">
            {[...certs, ...certs].map((c, i) => (
              <span key={i} className="issuer-pill">
                {c.issuer}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(2, 6, 12, 0.78)',
              backdropFilter: 'blur(10px)',
              zIndex: 9990,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 640,
                maxHeight: '90vh',
                overflowY: 'auto',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-active)',
                padding: 24,
                boxShadow: 'var(--shadow-card)',
                position: 'relative',
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close modal"
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-surface-elevated)',
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>

              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                style={{
                  width: '100%',
                  maxHeight: 280,
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface-elevated)',
                  marginBottom: 18,
                }}
              />

              <h3 style={{ fontSize: '1.25rem', marginBottom: 6 }}>{selectedCert.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
                {selectedCert.issuer} · {selectedCert.date} · Credential ID: {selectedCert.credentialId}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                {selectedCert.skills.map((s) => (
                  <span
                    key={s}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-glowing btn-sm"
                >
                  Verify Credential <ExternalLink size={14} />
                </a>
                {selectedCert.relatedProject && (
                  <Link
                    to={`/projects/${selectedCert.relatedProject}`}
                    onClick={() => setSelectedCert(null)}
                    className="btn btn-outline btn-sm"
                  >
                    Applied in Project →
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .cert-flip-wrap {
          perspective: 1100px;
          min-height: 270px;
          cursor: pointer;
        }
        .cert-flip-inner {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 270px;
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (hover: hover) {
          .cert-flip-wrap:hover .cert-flip-inner {
            transform: rotateY(180deg);
          }
        }
        .cert-flip-wrap.is-flipped .cert-flip-inner {
          transform: rotateY(180deg);
        }
        .cert-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          border-radius: var(--radius-lg);
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          padding: 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: var(--shadow-card);
        }
        .cert-back {
          transform: rotateY(180deg);
          border-color: var(--border-active);
        }
        .issuer-marquee {
          margin-top: 30px;
          overflow: hidden;
          border-top: 1px solid var(--border-subtle);
          border-bottom: 1px solid var(--border-subtle);
          padding: 12px 0;
        }
        .issuer-marquee-track {
          display: flex;
          gap: 28px;
          width: max-content;
          animation: marqueeScroll 24s linear infinite;
        }
        .issuer-marquee:hover .issuer-marquee-track {
          animation-play-state: paused;
        }
        .issuer-pill {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-muted);
          white-space: nowrap;
        }
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (max-width: 960px) {
          .certs-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 480px) {
          .cert-flip-wrap,
          .cert-flip-inner {
            min-height: 295px;
          }
        }
      `}</style>
    </section>
  );
}
