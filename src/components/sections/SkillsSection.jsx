import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  BarChart3,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FlaskConical,
  PieChart,
  Presentation,
  Search,
  Sparkles,
  Terminal,
  Users,
} from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import FilterTabs from '../ui/FilterTabs';

const ICON_MAP = {
  database: Database,
  code: Code2,
  barchart: BarChart3,
  piechart: PieChart,
  sheet: FileSpreadsheet,
  cpu: Cpu,
  cloud: Cloud,
  search: Search,
  flask: FlaskConical,
  sparkles: Sparkles,
  presentation: Presentation,
  users: Users,
};

const SQL_QUERY = `SELECT skill, category\nFROM my_toolkit\nWHERE used_in_projects = TRUE;`;

export default function SkillsSection({ onSelectSkillFilter }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [typedLength, setTypedLength] = useState(0);
  const sqlBoxRef = useRef(null);
  const sqlInView = useInView(sqlBoxRef, { once: true, margin: '-40px' });
  const reducedMotion = useReducedMotion();

  const categories = ['All', 'Tools', 'Languages', 'Concepts'];

  const filteredSkills =
    activeCategory === 'All'
      ? portfolio.skills
      : portfolio.skills.filter((s) => s.category === activeCategory);

  useEffect(() => {
    if (!sqlInView) return;
    if (reducedMotion) {
      setTypedLength(SQL_QUERY.length);
      return;
    }
    let idx = 0;
    const timer = setInterval(() => {
      idx += 2;
      setTypedLength(idx);
      if (idx >= SQL_QUERY.length) clearInterval(timer);
    }, 22);
    return () => clearInterval(timer);
  }, [sqlInView, reducedMotion]);

  const handleSkillClick = (skill) => {
    if (onSelectSkillFilter) {
      onSelectSkillFilter(skill.filterKey);
    }
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="skills" className="section">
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
            <span className="section-tag">// SELECT * FROM skills;</span>
            <h2 className="section-title" style={{ marginBottom: 6 }}>
              Analytics <span className="gradient-text">Toolkit & Capabilities</span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Click any skill to filter matching case studies below.
            </p>
          </div>

          <FilterTabs
            tabs={categories}
            activeTab={activeCategory}
            onChange={setActiveCategory}
            layoutId="skills-filter-pill"
          />
        </div>

        {/* Skills Grid with FLIP layout animation */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
            gap: 14,
            marginBottom: 36,
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const Icon = ICON_MAP[skill.icon] || Code2;
              const isHovered = hoveredSkill === skill.name;

              return (
                <motion.button
                  key={skill.name}
                  layout
                  type="button"
                  onClick={() => handleSkillClick(skill)}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onFocus={() => setHoveredSkill(skill.name)}
                  onBlur={() => setHoveredSkill(null)}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.28, delay: idx * 0.025 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  style={{
                    position: 'relative',
                    textAlign: 'left',
                    padding: '18px 18px',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-surface)',
                    border: `1px solid ${isHovered ? 'var(--border-active)' : 'var(--border-subtle)'}`,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    color: 'var(--text-primary)',
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} />
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.94rem', marginBottom: 3 }}>
                      {skill.name}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {skill.group}
                    </div>
                  </div>

                  {/* Tooltip on Hover / Focus */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        className="skill-hover-tooltip"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        style={{
                          position: 'absolute',
                          left: 12,
                          right: 12,
                          bottom: 'calc(100% + 8px)',
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-surface-elevated)',
                          border: '1px solid var(--border-active)',
                          color: 'var(--text-primary)',
                          fontSize: '0.76rem',
                          boxShadow: 'var(--shadow-card)',
                          zIndex: 20,
                          pointerEvents: 'none',
                        }}
                      >
                        {skill.note}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Optional Signature SQL Terminal Block */}
        <div
          ref={sqlBoxRef}
          style={{
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-code)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 16px',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              color: '#94a3b8',
            }}
          >
            <Terminal size={14} color="#38bdf8" />
            <span>toolkit_query.sql</span>
          </div>

          <div className="sql-split-grid">
            <pre
              style={{
                margin: 0,
                padding: '16px 20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                color: '#38bdf8',
                lineHeight: 1.65,
                overflowX: 'auto',
              }}
            >
              {SQL_QUERY.slice(0, typedLength)}
              {typedLength < SQL_QUERY.length && <span>|</span>}
            </pre>

            <div
              className="sql-output-pane"
              style={{
                padding: '14px 20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: '#cbd5e1',
              }}
            >
              <div style={{ color: '#64748b', marginBottom: 6 }}>-- Query Output (4 rows)</div>
              {typedLength >= SQL_QUERY.length &&
                portfolio.skills.slice(0, 4).map((s, idx) => (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.12 }}
                    style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0' }}
                  >
                    <span>{s.name}</span>
                    <span style={{ color: '#10b981' }}>{s.category}</span>
                  </motion.div>
                ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .sql-split-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .sql-output-pane {
          border-left: 1px solid rgba(255,255,255,0.08);
        }
        @media (hover: none) {
          .skill-hover-tooltip {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .sql-split-grid {
            grid-template-columns: 1fr;
          }
          .sql-output-pane {
            border-left: none;
            border-top: 1px solid rgba(255,255,255,0.08);
          }
        }
      `}</style>
    </section>
  );
}
