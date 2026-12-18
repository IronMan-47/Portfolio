import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { About } from './components/About/About.jsx';
import { Achievements } from './components/Achievements/Achievements.jsx';
import { Contact } from './components/Contact/Contact.jsx';
import { Exploring } from './components/Exploring/Exploring.jsx';
import { Footer } from './components/Footer/Footer.jsx';
import { Hero } from './components/Hero/Hero.jsx';
import { SystemArchitectureBand } from './components/Hero/SystemArchitectureBand.jsx';
import { Navbar } from './components/Navbar/Navbar.jsx';
import { Projects } from './components/Projects/Projects.jsx';
import { Skills } from './components/Skills/Skills.jsx';
import { ACHIEVEMENTS } from './data/achievements.js';
import { EXPLORING_TOPICS, PROFILE } from './data/profile.js';
import { FEATURED_PROJECTS } from './data/projects.js';
import { SKILL_GROUPS } from './data/skills.js';
import { useDisableInspect } from './hooks/useDisableInspect.js';
import { fetchPortfolioSnapshot } from './services/api.js';

export default function App() {
  useDisableInspect();

  const [portfolioData, setPortfolioData] = useState({
    profile: PROFILE,
    exploring: EXPLORING_TOPICS,
    skills: SKILL_GROUPS,
    projects: FEATURED_PROJECTS,
    achievements: ACHIEVEMENTS,
  });

  useEffect(() => {
    let active = true;
    fetchPortfolioSnapshot().then((remote) => {
      if (!active || !remote) return;
      setPortfolioData({
        profile: remote.profile || PROFILE,
        exploring: remote.exploring || EXPLORING_TOPICS,
        skills: remote.skills || SKILL_GROUPS,
        projects: remote.projects || FEATURED_PROJECTS,
        achievements: remote.achievements || ACHIEVEMENTS,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--solid-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--solid-text)]"
      >
        Skip to main content
      </a>

      <Navbar profile={portfolioData.profile} />

      <main id="main-content">
        <Hero profile={portfolioData.profile} />
        <SystemArchitectureBand />
        <About profile={portfolioData.profile} />
        <Skills skillGroups={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Achievements achievements={portfolioData.achievements} />
        <Exploring topics={portfolioData.exploring} />
        <Contact profile={portfolioData.profile} />
      </main>

      <Footer profile={portfolioData.profile} />
      <Analytics />
    </div>
  );
}
