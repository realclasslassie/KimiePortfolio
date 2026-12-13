import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ZaneAssistant from './components/ZaneAssistant';
import {
  ASSETS,
  PROFILE,
  ZANE_CHAT_OPTIONS,
  EDUCATION,
  EXPERIENCE,
  SKILLS,
  PROJECTS,
  CREATIVE_WORKS,
} from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('zanes-desk-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
    return 'dark';
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [isZaneOpen, setIsZaneOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('zanes-desk-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-100">
      <Navbar
        assets={ASSETS}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        <Hero
          profile={PROFILE}
          assets={ASSETS}
          onOpenZane={() => setIsZaneOpen(true)}
        />

        <About
          profile={PROFILE}
          assets={ASSETS}
          education={EDUCATION}
          experience={EXPERIENCE}
        />

        <Skills skills={SKILLS} />

        <Projects
          projects={PROJECTS}
          creativeWorks={CREATIVE_WORKS}
          onSelectProject={setSelectedProject}
        />

        <Contact profile={PROFILE} />
      </main>

      <Footer profile={PROFILE} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ZaneAssistant
        assets={ASSETS}
        profile={PROFILE}
        chatOptions={ZANE_CHAT_OPTIONS}
        isOpen={isZaneOpen}
        setIsOpen={setIsZaneOpen}
      />
    </div>
  );
}