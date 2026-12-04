import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import BlogSection from '../components/sections/BlogSection';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
  const [projectFilter, setProjectFilter] = useState('All');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash]);

  return (
    <main style={{ position: 'relative', zIndex: 10 }}>
      <Hero />
      <AboutSection />
      <SkillsSection onSelectSkillFilter={setProjectFilter} />
      <ProjectsSection activeFilter={projectFilter} onFilterChange={setProjectFilter} />
      <CertificationsSection />
      <ExperienceSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}
