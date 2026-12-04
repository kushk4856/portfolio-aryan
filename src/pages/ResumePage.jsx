import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, Download, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';

export default function ResumePage() {
  const { profile, socials } = portfolio;
  const [downloadState, setDownloadState] = useState('idle'); // idle | downloading | done
  const [viewerOpen, setViewerOpen] = useState(false);

  const handleDownload = () => {
    setDownloadState('downloading');
    setTimeout(() => {
      setDownloadState('done');
      const link = document.createElement('a');
      link.href = profile.resumeUrl;
      link.download = `${profile.name}-Data-Analyst-Resume.pdf`;
      link.click();
      setTimeout(() => setDownloadState('idle'), 2200);
    }, 650);
  };

  return (
    <main className="section" style={{ paddingTop: 120, minHeight: '85vh', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
            marginBottom: 20,
          }}
        >
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div style={{ marginBottom: 32 }}>
          <span className="section-tag">// resume</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Curriculum <span className="gradient-text">Vitae</span>
          </h1>
        </div>

        <div className="resume-grid">
          {/* Left: Interactive Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: 8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setViewerOpen(true)}
            role="button"
            tabIndex={0}
            aria-label="Open full-screen resume viewer"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setViewerOpen(true);
              }
            }}
            style={{
              padding: 24,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
              cursor: 'pointer',
              position: 'relative',
              minHeight: 340,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <FileText size={20} color="var(--accent)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 600 }}>
                  {profile.name}_Resume.pdf
                </span>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', color: 'var(--accent)' }}>
                <Maximize2 size={14} /> Fullscreen
              </span>
            </div>

            <div
              style={{
                flex: 1,
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface-elevated)',
                border: '1px dashed var(--border-subtle)',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800 }}>
                {profile.name} — {profile.title}
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{profile.tagline}</p>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)' }} />
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <strong>Education:</strong> {profile.education}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <strong>Core Stack:</strong> {profile.topSkills.join(' · ')}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                <strong>Projects:</strong> {portfolio.projects.map((p) => p.domain).join(' · ')}
              </div>
            </div>
          </motion.div>

          {/* Right: Summary & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{
              padding: 28,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <div>
              <div style={labelStyle}>Education</div>
              <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{profile.education}</div>
            </div>

            <div>
              <div style={labelStyle}>Top 5 Skills</div>
              <ul style={{ paddingLeft: 18, display: 'grid', gap: 6, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {profile.topSkills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div>
              <div style={labelStyle}>Contact</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{socials.email}</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>{profile.location}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                onClick={handleDownload}
                className="btn btn-glowing"
                style={{ position: 'relative', overflow: 'hidden', justifyContent: 'center' }}
              >
                {downloadState === 'downloading' && (
                  <motion.span
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.6 }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      background: 'rgba(16, 185, 129, 0.25)',
                    }}
                  />
                )}
                {downloadState === 'done' ? (
                  <>
                    <Check size={16} /> Downloaded ✓
                  </>
                ) : (
                  <>
                    <Download size={16} /> Download PDF
                  </>
                )}
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                style={{ justifyContent: 'center' }}
              >
                Open in Tab <ExternalLink size={15} />
              </a>
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Last updated: {profile.resumeUpdated}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewerOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Resume viewer"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(2, 6, 12, 0.85)',
              backdropFilter: 'blur(10px)',
              zIndex: 9990,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 24,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 880,
                height: '82vh',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-active)',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600 }}>{profile.name} — Resume Preview</span>
                <button
                  type="button"
                  onClick={() => setViewerOpen(false)}
                  aria-label="Close resume viewer"
                  style={{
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
              </div>
              <iframe
                src={profile.resumeUrl}
                title="Resume PDF"
                style={{ width: '100%', flex: 1, border: 'none', borderRadius: 'var(--radius-sm)', background: '#fff' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .resume-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.85fr;
          gap: 28px;
          align-items: start;
        }
        @media (max-width: 900px) {
          .resume-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}

const labelStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.74rem',
  textTransform: 'uppercase',
  color: 'var(--accent)',
  marginBottom: 6,
};
