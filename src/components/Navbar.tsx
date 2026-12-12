import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { profile, uiCopy } from '../data/profile';
import { IconClose, IconDownload, IconMenu, IconMoon, IconSun } from './Icons';

interface NavbarProps {
  onDownloadCv: () => void;
}

export function Navbar({ onDownloadCv }: NavbarProps) {
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#proyectos', label: uiCopy.nav.projects[lang] },
    { href: '#experiencia', label: uiCopy.nav.experience[lang] },
    { href: '#stack', label: uiCopy.nav.skills[lang] },
    { href: '#formacion', label: uiCopy.nav.education[lang] },
    { href: '#contacto', label: uiCopy.nav.contact[lang] },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__brand" aria-label={profile.name}>
          <span className="navbar__monogram" aria-hidden="true">
            DT
          </span>
          <span>{profile.shortName}</span>
        </a>

        <nav className="navbar__links" aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="navbar__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            id="lang-toggle-btn"
            type="button"
            className="control-btn"
            onClick={toggleLang}
            aria-label={uiCopy.nav.toggleLanguage[lang]}
            title={uiCopy.nav.toggleLanguage[lang]}
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            id="theme-toggle-btn"
            type="button"
            className="control-btn control-btn--icon"
            onClick={toggleTheme}
            aria-label={
              theme === 'light'
                ? uiCopy.nav.toggleThemeDark[lang]
                : uiCopy.nav.toggleThemeLight[lang]
            }
            title={
              theme === 'light'
                ? uiCopy.nav.toggleThemeDark[lang]
                : uiCopy.nav.toggleThemeLight[lang]
            }
          >
            {theme === 'light' ? <IconMoon /> : <IconSun />}
          </button>

          <button
            id="nav-cv-btn"
            type="button"
            className="btn btn--secondary btn--sm navbar__cv-btn"
            onClick={onDownloadCv}
          >
            <IconDownload size={14} />
            <span>{uiCopy.nav.downloadCv[lang]}</span>
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            className="control-btn control-btn--icon navbar__menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? uiCopy.nav.menuClose[lang] : uiCopy.nav.menuOpen[lang]}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <div id="mobile-nav-drawer" className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <ul className="mobile-drawer__links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="mobile-drawer__link" onClick={handleLinkClick}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-drawer__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => {
              setMenuOpen(false);
              onDownloadCv();
            }}
          >
            <IconDownload size={14} />
            <span>{uiCopy.hero.downloadCv[lang]}</span>
          </button>
          <a
            href={profile.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary btn--sm"
            onClick={handleLinkClick}
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
