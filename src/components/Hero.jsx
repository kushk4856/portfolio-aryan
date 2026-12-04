import React from 'react';
import { Download } from 'lucide-react';
import StrokeText from './StrokeText';
import FuturePillarScene from './FuturePillarScene';

export default function Hero() {
  const profile = {
    badgeItems: ['Data Analyst', 'Business Intelligence'],
    name: 'Aryan',
    role: 'Data Analyst & BI Specialist',
    desc: 'Turning complex data into clear business decisions — specialized in SQL, Python pipelines, and executive dashboards.',
    email: 'mailto:aryan.analytics@outlook.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    portfolio: '#'
  };

  return (
    <section className="hero-wrapper" id="hero">
      {/* Ambient background bluish and greenish mesh glow */}
      <div className="hero-ambient-glow" />

      {/* Main Grid Container */}
      <div className="hero-container">
        {/* Left Content Column */}
        <div className="hero-content">
          {/* Top Pill Badge with two focused texts */}
          <div className="hero-pill-badge" role="status" aria-label="Specialization">
            <span className="badge-glow-dot" aria-hidden="true" />
            <span className="badge-text">{profile.badgeItems[0]}</span>
            <span className="badge-sep" aria-hidden="true">•</span>
            <span className="badge-text">{profile.badgeItems[1]}</span>
          </div>

          {/* Animated Stroke Headline */}
          <div className="hero-title-group">
            <h1 className="sr-only">Aryan - Data Analyst Portfolio</h1>
            <div className="hero-stroke-line">
              <StrokeText
                text={profile.name}
                strokeColor="#00f2fe"
                fillColor="#ffffff"
                strokeWidth={1.8}
                drawDuration={2.2}
                fillDelay={0.5}
                stagger={0.08}
                fontSize={82}
                fontWeight={800}
                letterSpacing={-2}
                align="left"
              />
            </div>
          </div>

          {/* Role Subhead */}
          <h2 className="hero-role-title">
            {profile.role}
          </h2>

          {/* Bio Description */}
          <p className="hero-desc">{profile.desc}</p>

          {/* Social Quick-Action Buttons */}
          <div className="hero-social-row">
            <a
              href={profile.email}
              className="social-icon-btn"
              title="Send Email"
              aria-label="Email Aryan"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="LinkedIn Profile"
              aria-label="LinkedIn"
            >
              <span style={{ fontSize: '0.92rem', fontWeight: 700, fontFamily: 'sans-serif' }}>in</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              title="GitHub Profile"
              aria-label="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m4 17 6-6-6-6" />
                <path d="M12 19h8" />
              </svg>
            </a>
            <a
              href={profile.portfolio}
              className="social-icon-btn"
              title="Portfolio"
              aria-label="Portfolio Projects"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            </a>
          </div>

          {/* Primary Action Buttons: Hire Me (Electric Cyan/Blue) + Download Resume */}
          <div className="hero-actions">
            <a href="#contact" className="hero-btn-hire">
              <span>Hire Me</span>
            </a>
            <a href="#resume" className="hero-btn-resume">
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right 3D Visual Column */}
        <div className="hero-visual">
          <FuturePillarScene />
        </div>
      </div>

      <style>{`
        /* Accessible Screen-Reader only utility */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }

        .hero-wrapper {
          position: relative;
          width: 100%;
          min-height: 100vh;
          min-height: 100dvh;
          background: #020813;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: clamp(92px, 12vh, 120px) 0 clamp(40px, 6vh, 80px) 0;
          color: #ffffff;
          box-sizing: border-box;
        }

        /* Pure Bluish Cosmic Ambient Glow */
        .hero-ambient-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 75% 55% at 75% 45%, rgba(0, 242, 254, 0.12), transparent 70%),
            radial-gradient(circle 620px at 15% 35%, rgba(14, 165, 233, 0.10), transparent 70%),
            radial-gradient(circle 500px at 80% 82%, rgba(37, 99, 235, 0.12), transparent 65%);
          pointer-events: none;
          z-index: 1;
        }

        .hero-container {
          position: relative;
          z-index: 10;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
          padding: 0 clamp(18px, 4vw, 44px);
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: clamp(28px, 3.5vw, 48px);
          box-sizing: border-box;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          z-index: 12;
          width: 100%;
          max-width: 100%;
        }

        /* Top Pill Badge */
        .hero-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 7px 18px;
          border-radius: 9999px;
          background: rgba(3, 16, 32, 0.78);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(0, 242, 254, 0.38);
          box-shadow: 0 0 24px rgba(0, 242, 254, 0.16);
          margin-bottom: clamp(16px, 2.5vw, 24px);
          white-space: nowrap;
          max-width: 100%;
          box-sizing: border-box;
        }

        .badge-glow-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00f2fe;
          box-shadow: 0 0 10px #00f2fe, 0 0 20px #38bdf8;
          animation: pulseDot 2.8s infinite ease-in-out;
          flex-shrink: 0;
        }

        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        .badge-text {
          font-size: clamp(0.78rem, 1.3vw, 0.88rem);
          font-weight: 600;
          letter-spacing: 0.3px;
          color: #e0f2fe;
          white-space: nowrap;
        }

        .badge-sep {
          color: rgba(0, 242, 254, 0.65);
          font-size: 0.82rem;
          line-height: 1;
        }

        /* Title Group */
        .hero-title-group {
          margin: 0 0 clamp(10px, 1.8vw, 16px) 0;
          width: 100%;
          max-width: 100%;
          display: flex;
          flex-direction: column;
        }

        .hero-stroke-line {
          width: 100%;
          max-width: 580px;
          display: block;
        }

        /* Role Subhead - Electric Bluish Gradient */
        .hero-role-title {
          font-family: var(--font-display, 'Syne', sans-serif);
          font-size: clamp(1.18rem, 2.2vw, 1.85rem);
          font-weight: 700;
          background: linear-gradient(135deg, #00f2fe 0%, #38bdf8 55%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.3px;
          line-height: 1.28;
          margin: 0 0 clamp(14px, 2.2vw, 20px) 0;
          word-wrap: break-word;
          overflow-wrap: break-word;
        }

        /* Bio Description */
        .hero-desc {
          font-size: clamp(0.94rem, 1.25vw, 1.14rem);
          line-height: 1.72;
          color: #94a3b8;
          max-width: 580px;
          margin: 0 0 clamp(22px, 3.2vw, 32px) 0;
          font-weight: 400;
        }

        /* Social Quick-Action Buttons */
        .hero-social-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: clamp(24px, 3.8vw, 36px);
          flex-wrap: wrap;
        }

        .social-icon-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          min-width: 44px;
          min-height: 44px;
          border-radius: 10px;
          background: rgba(8, 24, 44, 0.75);
          border: 1px solid rgba(56, 189, 248, 0.25);
          color: #7dd3fc;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          -webkit-tap-highlight-color: transparent;
        }

        .social-icon-btn:hover {
          color: #00f2fe;
          background: rgba(0, 242, 254, 0.18);
          border-color: rgba(0, 242, 254, 0.6);
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 242, 254, 0.3);
        }

        .social-icon-btn:active {
          transform: translateY(0);
        }

        /* Action Buttons */
        .hero-actions {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          width: 100%;
        }

        /* Hire Me Button - Electric Cyan to Deep Sky Blue */
        .hero-btn-hire {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 34px;
          min-height: 48px;
          background: linear-gradient(135deg, #00f2fe 0%, #0284c7 100%);
          border-radius: 8px;
          color: #021424;
          text-decoration: none;
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: -0.2px;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 10px 28px rgba(0, 242, 254, 0.38);
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        .hero-btn-hire:hover {
          background: linear-gradient(135deg, #38bdf8 0%, #0369a1 100%);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 14px 35px rgba(0, 242, 254, 0.55);
        }

        .hero-btn-hire:active {
          transform: translateY(0);
        }

        /* Download Resume Button */
        .hero-btn-resume {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 26px;
          min-height: 48px;
          background: rgba(8, 22, 40, 0.75);
          border: 1px solid rgba(0, 242, 254, 0.35);
          border-radius: 8px;
          color: #e0f2fe;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.98rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        .hero-btn-resume:hover {
          background: rgba(12, 34, 62, 0.9);
          border-color: rgba(0, 242, 254, 0.65);
          color: #38bdf8;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 180, 255, 0.25);
        }

        .hero-btn-resume:active {
          transform: translateY(0);
        }

        /* Right 3D Visual */
        .hero-visual {
          width: 100%;
          height: clamp(480px, 58vh, 640px);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1080px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: clamp(36px, 5vw, 48px);
            padding: 0 clamp(20px, 4vw, 36px);
          }
          .hero-content {
            max-width: 680px;
          }
          .hero-visual {
            height: clamp(400px, 50vh, 500px);
          }
        }

        @media (max-width: 768px) {
          .hero-wrapper {
            padding: clamp(86px, 12vh, 105px) 0 40px 0;
          }
          .hero-container {
            padding: 0 20px;
            gap: 34px;
          }
          .hero-visual {
            height: clamp(320px, 44vh, 420px);
          }
        }

        @media (max-width: 540px) {
          .hero-wrapper {
            padding: 88px 0 36px 0;
          }
          .hero-container {
            padding: 0 16px;
            gap: 28px;
          }
          .hero-pill-badge {
            padding: 6px 14px;
            gap: 6px;
          }
          .badge-text {
            font-size: 0.74rem;
          }
          .badge-sep {
            font-size: 0.72rem;
          }
          .hero-actions {
            flex-direction: column;
            gap: 12px;
          }
          .hero-btn-hire,
          .hero-btn-resume {
            width: 100%;
            justify-content: center;
          }
          .hero-visual {
            height: clamp(280px, 40vh, 340px);
          }
        }

        @media (max-width: 360px) {
          .hero-container {
            padding: 0 12px;
            gap: 22px;
          }
          .hero-visual {
            height: 260px;
          }
          .social-icon-btn {
            width: 40px;
            height: 40px;
            min-width: 40px;
            min-height: 40px;
          }
        }
      `}</style>
    </section>
  );
}
