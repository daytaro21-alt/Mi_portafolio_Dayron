import { useCallback, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { IconExternal } from './components/Icons';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { profile, uiCopy } from './data/profile';
import type { Project } from './data/types';

function PortfolioContent() {
  const { lang } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [cvNoticeVisible, setCvNoticeVisible] = useState(false);

  const handleDownloadCv = useCallback(async () => {
    try {
      const response = await fetch(profile.cvPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
        const anchor = document.createElement('a');
        anchor.href = profile.cvPath;
        anchor.download = profile.cvFilename;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setCvNoticeVisible(false);
        return;
      }
    } catch {
      // Fall through to graceful notice instead of broken 404 navigation
    }
    setCvNoticeVisible(true);
  }, []);

  return (
    <>
      <a href="#contenido-principal" className="skip-link">
        {uiCopy.skipToContent[lang]}
      </a>

      <Navbar onDownloadCv={handleDownloadCv} />

      <main id="contenido-principal">
        <Hero onDownloadCv={handleDownloadCv} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactFooter onDownloadCv={handleDownloadCv} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {cvNoticeVisible && (
        <div id="cv-unavailable-notice" className="cv-notice" role="status" aria-live="polite">
          <p className="cv-notice__text">{uiCopy.cvNotice.unavailable[lang]}</p>
          <div className="cv-notice__actions">
            <a
              href={profile.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <span>{uiCopy.cvNotice.requestWhatsapp[lang]}</span>
              <IconExternal size={13} />
            </a>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setCvNoticeVisible(false)}
            >
              {uiCopy.cvNotice.dismiss[lang]}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
