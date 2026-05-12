/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import SkillArsenal from './components/SkillArsenal';
import EducationTimeline from './components/EducationTimeline';
import References from './components/References';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  const sections = [
    { id: 'hero', component: Hero },
    { id: 'about', component: AboutSection },
    { id: 'projects', component: ProjectsSection },
    { id: 'skills', component: SkillArsenal },
    { id: 'education', component: EducationTimeline },
    { id: 'references', component: References },
  ];

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-white transition-colors duration-300 dark:bg-slate-950">
        <Navbar isDark={isDark} toggleDarkMode={toggleDarkMode} />
        <main>
          {sections.map(({ id, component: Component }) => (
            <Component key={id} />
          ))}
        </main>
        <ContactFooter />
      </div>
    </div>
  );
}
