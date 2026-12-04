import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import ThemeToggle from '../ui/ThemeToggle';

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const activeSection = useScrollSpy(
    NAV_LINKS.map((l) => l.id),
    150
  );

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 36);
      if (currentY > 180 && currentY > lastY + 6) {
        setHidden(true);
      } else if (currentY < lastY - 6 || currentY <= 180) {
        setHidden(false);
      }
      lastY = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden && !mobileOpen ? -90 : 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: scrolled ? 62 : 74,
          zIndex: 1000,
          transition: 'height 0.25s ease, background 0.25s ease, border-color 0.25s ease',
          background: scrolled ? 'var(--bg-nav-scrolled)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-subtle)' : '1px solid transparent',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '100%',
            gap: 16,
          }}
        >
          {/* Brand */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: 'var(--accent)',
                boxShadow: '0 0 12px var(--accent)',
              }}
            />
            <span>{portfolio.profile.name}</span>
          </Link>

          {/* Desktop Links */}
          <nav aria-label="Main navigation" className="desktop-nav">
            <ul
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                listStyle: 'none',
              }}
            >
              {NAV_LINKS.map((link) => {
                const isActive = isHome && activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`${import.meta.env.BASE_URL}#${link.id}`}
                      onClick={(e) => handleSectionClick(e, link.id)}
                      style={{
                        position: 'relative',
                        display: 'inline-block',
                        padding: '7px 13px',
                        fontSize: '0.88rem',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          style={{
                            position: 'absolute',
                            left: 10,
                            right: 10,
                            bottom: 1,
                            height: 2,
                            borderRadius: 2,
                            background: 'var(--accent)',
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link
              to="/resume"
              className="btn btn-glowing btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <FileText size={14} />
              <span>Resume</span>
            </Link>

            <ThemeToggle />

            <button
              type="button"
              className="mobile-nav-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              style={{
                display: 'none',
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'inline-flex' }}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 999,
              background: 'var(--bg-main)',
              padding: '96px 28px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {NAV_LINKS.map((link, idx) => (
              <motion.a
                key={link.id}
                href={`${import.meta.env.BASE_URL}#${link.id}`}
                onClick={(e) => handleSectionClick(e, link.id)}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                style={{
                  fontSize: '1.35rem',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              style={{ fontSize: '1.1rem', color: 'var(--accent)', fontWeight: 600, marginTop: 8 }}
            >
              All Projects →
            </Link>
            {portfolio.blog.enabled && (
              <Link
                to="/blog"
                onClick={() => setMobileOpen(false)}
                style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', fontWeight: 600 }}
              >
                Blog →
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: inline-flex !important;
          }
        }
      `}</style>
    </>
  );
}
