import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Sparkles, Clock } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import DataAnalystVisual3D from '../DataAnalystVisual3D';
import CountUp from '../ui/CountUp';

export default function AboutSection() {
  const { profile, kpis } = portfolio;
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 900) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 10, rotateY: x * 10 });
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <span className="section-tag">// 01. about_me</span>
          <h2 className="section-title">
            Turning Raw Data Into <span className="gradient-text">Business Clarity</span>
          </h2>
        </div>

        <div className="about-layout">
          {/* Left: 3D Tilt Visual */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
              style={{
                minWidth: 0,
                transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 0.18s ease-out',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                padding: 14,
                boxShadow: 'var(--shadow-card)',
                overflow: 'hidden',
              }}
            >
            <DataAnalystVisual3D />
          </motion.div>

          {/* Right: Story + Quick Facts + Currently Learning */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ display: 'flex', flexDirection: 'column', gap: 20, justifyContent: 'center' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                alignSelf: 'flex-start',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--accent-soft)',
                border: '1px solid var(--border-active)',
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--accent)',
              }}
            >
              <Briefcase size={14} />
              <span>Target Role: {profile.targetRole}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              style={{ fontSize: '1.02rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}
            >
              {profile.about}
            </motion.p>

            {/* Quick Facts */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.24 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: 12,
              }}
            >
              <div style={factCardStyle}>
                <MapPin size={16} color="var(--accent)" />
                <div>
                  <div style={factLabelStyle}>Location</div>
                  <div style={factValStyle}>{profile.location}</div>
                </div>
              </div>
              <div style={factCardStyle}>
                <GraduationCap size={16} color="var(--accent)" />
                <div>
                  <div style={factLabelStyle}>Education</div>
                  <div style={factValStyle}>{profile.education}</div>
                </div>
              </div>
              <div style={factCardStyle}>
                <Clock size={16} color="var(--accent)" />
                <div>
                  <div style={factLabelStyle}>Availability</div>
                  <div style={factValStyle}>{profile.availability}</div>
                </div>
              </div>
            </motion.div>

            {/* Currently Learning Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.32 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                alignSelf: 'flex-start',
                padding: '9px 16px',
                borderRadius: 'var(--radius-full)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.86rem',
                color: 'var(--text-primary)',
              }}
            >
              <span
                className="pulse-dot"
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: 'var(--accent-emerald)',
                  boxShadow: '0 0 8px var(--accent-emerald)',
                }}
              />
              <Sparkles size={14} color="var(--accent)" />
              <span>
                <strong>Currently learning:</strong> {profile.currentlyLearning}
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* 4 KPI Strip */}
        <div className="kpi-grid">
          {kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="spotlight-card"
              style={{
                padding: '22px 24px',
                background: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                  fontWeight: 800,
                  color: 'var(--accent)',
                  lineHeight: 1.1,
                  marginBottom: 6,
                }}
              >
                <CountUp value={kpi.value} suffix={kpi.suffix || ''} />
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {kpi.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .about-layout {
          display: grid;
          grid-template-columns: 0.95fr 1.15fr;
          gap: 40px;
          align-items: center;
          margin-bottom: 36px;
        }
        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }
        @media (max-width: 960px) {
          .about-layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 720px) {
          .kpi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}

const factCardStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: 10,
  padding: '12px 14px',
  borderRadius: 'var(--radius-md)',
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-subtle)',
};

const factLabelStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.7rem',
  textTransform: 'uppercase',
  color: 'var(--text-muted)',
};

const factValStyle = {
  fontSize: '0.86rem',
  fontWeight: 600,
  color: 'var(--text-primary)',
};
