import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/ui/Toast';
import SplashCursor from './components/SplashCursor';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetail from './pages/ProjectDetail';
import BlogPage from './pages/BlogPage';
import ResumePage from './pages/ResumePage';
import { useLenis } from './hooks/useLenis';

function AppShell() {
  useLenis();

  return (
    <div className="portfolio-app" style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-main)' }}>
      <SplashCursor
        SIM_RESOLUTION={128}
        DYE_RESOLUTION={1024}
        DENSITY_DISSIPATION={3.0}
        VELOCITY_DISSIPATION={3.2}
        PRESSURE={0.08}
        CURL={2.5}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={3500}
        COLOR_UPDATE_SPEED={3}
        RAINBOW_MODE={true}
        style={{ zIndex: 1 }}
      />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AppShell />
          </BrowserRouter>
        </MotionConfig>
      </ToastProvider>
    </ThemeProvider>
  );
}
