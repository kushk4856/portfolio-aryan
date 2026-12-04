import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, BarChart3 } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import BackToTop from '../ui/BackToTop';

export default function Footer() {
  const { profile, socials, blog } = portfolio;

  return (
    <>
      <footer
        style={{
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface)',
          padding: '56px 0 32px',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 32,
              marginBottom: 40,
            }}
          >
            {/* Col 1: Name + one-liner */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    background: 'var(--accent)',
                  }}
                />
                <span>{profile.name}</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: 320 }}>
                {profile.tagline}
              </p>
            </div>

            {/* Col 2: Quick links */}
            <div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: 12, color: 'var(--text-primary)' }}>
                Quick Links
              </h3>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 8, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <li><Link to="/#about">About</Link></li>
                <li><Link to="/#skills">Skills</Link></li>
                <li><Link to="/projects">All Projects</Link></li>
                <li><Link to="/resume">Resume</Link></li>
                {blog.enabled && <li><Link to="/blog">Blog</Link></li>}
              </ul>
            </div>

            {/* Col 3: Social icons */}
            <div>
              <h3 style={{ fontSize: '0.95rem', marginBottom: 12, color: 'var(--text-primary)' }}>
                Connect
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href={`mailto:${socials.email}`}
                  aria-label="Email"
                  style={iconBtnStyle}
                >
                  <Mail size={17} />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  style={iconBtnStyle}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  style={iconBtnStyle}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </a>
                {socials.kaggle && (
                  <a
                    href={socials.kaggle}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Kaggle"
                    style={iconBtnStyle}
                  >
                    <BarChart3 size={17} />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div
            style={{
              paddingTop: 22,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span>
              Built by {profile.name} · Last updated {profile.resumeUpdated}
            </span>
            <span>{profile.targetRole}</span>
          </div>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}

const iconBtnStyle = {
  width: 38,
  height: 38,
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--border-subtle)',
  background: 'var(--bg-main)',
  color: 'var(--text-primary)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'border-color 0.2s ease, transform 0.2s ease',
};
