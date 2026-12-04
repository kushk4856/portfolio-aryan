import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Code2 } from 'lucide-react';
import { portfolio } from '../../data/portfolio';
import FilterTabs from '../ui/FilterTabs';

const PROJECT_FILTERS = ['All', 'SQL', 'Power BI', 'Python', 'Excel', 'Tableau'];

function ProjectCard({ project, featuredLayout = false, index = 0 }) {
  const navigate = useNavigate();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -5 }}
      onClick={() => navigate(`/projects/${project.slug}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/projects/${project.slug}`);
        }
      }}
      className="project-bento-card"
      style={{
        display: 'grid',
        gridTemplateColumns: featuredLayout ? '1.15fr 1fr' : '1fr',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        overflow: 'hidden',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Image Frame with clip-path reveal on featured */}
      <div
        className="project-card-media"
        style={{
          position: 'relative',
          overflow: 'hidden',
          minHeight: featuredLayout ? 290 : 200,
          background: 'var(--bg-surface-elevated)',
        }}
      >
        <motion.img
          layoutId={`project-img-${project.slug}`}
          src={project.thumbnail}
          alt={project.title}
          loading="lazy"
          initial={featuredLayout ? { clipPath: 'inset(0 100% 0 0)' } : false}
          whileInView={featuredLayout ? { clipPath: 'inset(0 0% 0 0)' } : undefined}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="project-card-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.35s ease',
          }}
        />

        <span
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            padding: '4px 11px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(6, 9, 14, 0.8)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: '#fff',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: 600,
          }}
        >
          {project.domain}
        </span>

        {/* Hover Slide-up Overlay */}
        <div className="project-card-overlay">
          <span style={{ fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            View Case Study <ArrowRight size={15} />
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub`}
              onClick={(e) => e.stopPropagation()}
              style={overlayIconStyle}
            >
              <Code2 size={15} />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} Live Dashboard`}
              onClick={(e) => e.stopPropagation()}
              style={overlayIconStyle}
            >
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: featuredLayout ? '28px 30px' : '22px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
        <div>
          {featuredLayout && (
            <span
              style={{
                display: 'inline-block',
                marginBottom: 10,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                fontWeight: 600,
                color: 'var(--accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              ★ Featured Case Study
            </span>
          )}
          <h3 style={{ fontSize: featuredLayout ? '1.45rem' : '1.12rem', marginBottom: 10, color: 'var(--text-primary)' }}>
            {project.title}
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {project.result}
          </p>
        </div>

        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {project.tools.map((tool) => (
              <span
                key={tool}
                style={{
                  padding: '3px 10px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              Case Study <ArrowRight size={14} />
            </span>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}
            >
              GitHub ↗
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}
            >
              Live Dashboard ↗
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({ activeFilter = 'All', onFilterChange }) {
  const filtered =
    activeFilter === 'All'
      ? portfolio.projects
      : portfolio.projects.filter((p) =>
          p.tools.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase()))
        );

  const visibleProjects = filtered.slice(0, 4);
  const featured = visibleProjects[0];
  const rest = visibleProjects.slice(1, 4);

  return (
    <section id="projects" className="section">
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
            <span className="section-tag">// projects</span>
            <h2 className="section-title" style={{ marginBottom: 6 }}>
              Featured <span className="gradient-text">Data Case Studies</span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Business problems solved with SQL, Python, and executive BI dashboards.
            </p>
          </div>

          <FilterTabs
            tabs={PROJECT_FILTERS}
            activeTab={activeFilter}
            onChange={onFilterChange}
            layoutId="projects-filter-pill"
          />
        </div>

        {/* Bento Grid */}
        <AnimatePresence mode="popLayout">
          {featured ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <ProjectCard project={featured} featuredLayout={true} index={0} />

              {rest.length > 0 && (
                <div className="projects-three-grid">
                  {rest.map((proj, i) => (
                    <ProjectCard key={proj.slug} project={proj} index={i + 1} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', padding: '32px 0' }}>
              No projects match "{activeFilter}". Try selecting "All".
            </p>
          )}
        </AnimatePresence>

        <div style={{ marginTop: 34, textAlign: 'center' }}>
          <Link to="/projects" className="btn btn-outline">
            <span>View All Projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <style>{`
        .projects-three-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .project-bento-card:hover .project-card-img {
          transform: scale(1.05);
        }
        .project-card-overlay {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 14px 18px;
          background: linear-gradient(180deg, transparent, rgba(6, 9, 14, 0.92));
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transform: translateY(100%);
          transition: transform 0.25s ease;
        }
        .project-bento-card:hover .project-card-overlay,
        .project-bento-card:focus-within .project-card-overlay {
          transform: translateY(0);
        }
        @media (max-width: 960px) {
          .project-bento-card {
            grid-template-columns: 1fr !important;
          }
          .project-card-media {
            min-height: 200px !important;
          }
          .projects-three-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

const overlayIconStyle = {
  width: 30,
  height: 30,
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.14)',
  color: '#fff',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
};

export { ProjectCard, PROJECT_FILTERS };
