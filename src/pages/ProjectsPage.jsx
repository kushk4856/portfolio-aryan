import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { PROJECT_FILTERS, ProjectCard } from '../components/sections/ProjectsSection';
import FilterTabs from '../components/ui/FilterTabs';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? portfolio.projects
      : portfolio.projects.filter((p) =>
          p.tools.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase()))
        );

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

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
            marginBottom: 38,
          }}
        >
          <div>
            <span className="section-tag">// all_projects</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Data Analytics <span className="gradient-text">Case Studies</span>
            </h1>
          </div>

          <FilterTabs
            tabs={PROJECT_FILTERS}
            activeTab={activeFilter}
            onChange={setActiveFilter}
            layoutId="all-projects-filter"
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
            gap: 22,
          }}
        >
          {filtered.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </main>
  );
}
