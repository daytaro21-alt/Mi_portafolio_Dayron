import { useLanguage } from '../context/LanguageContext';
import { profile, uiCopy } from '../data/profile';
import { IconArrowRight, IconDownload, IconExternal, IconGitHub } from './Icons';

interface HeroProps {
  onDownloadCv: () => void;
}

export function Hero({ onDownloadCv }: HeroProps) {
  const { lang } = useLanguage();

  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div>
          <p className="hero__kicker">{profile.role[lang]}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__headline">{profile.headline[lang]}</p>
          <p className="hero__summary">{profile.summary[lang]}</p>

          <div className="hero__cta-group">
            <a id="hero-projects-cta" href="#proyectos" className="btn btn--primary">
              <span>{uiCopy.hero.viewProjects[lang]}</span>
              <IconArrowRight size={15} />
            </a>

            <button
              id="hero-cv-cta"
              type="button"
              className="btn btn--secondary"
              onClick={onDownloadCv}
            >
              <IconDownload size={15} />
              <span>{uiCopy.hero.downloadCv[lang]}</span>
            </button>
          </div>
        </div>

        <aside className="hero__meta-card" aria-label={lang === 'es' ? 'Resumen profesional' : 'Professional overview'}>
          <div className="hero__meta-row">
            <span className="hero__meta-label">{uiCopy.hero.metaRole[lang]}</span>
            <span className="hero__meta-value">{profile.credential[lang]}</span>
          </div>

          <div className="hero__meta-row">
            <span className="hero__meta-label">{uiCopy.hero.metaLocation[lang]}</span>
            <span className="hero__meta-value">{profile.location[lang]}</span>
          </div>

          <div className="hero__meta-row">
            <span className="hero__meta-label">{uiCopy.hero.metaFocus[lang]}</span>
            <div className="hero__focus-list">
              {profile.focusAreas[lang].map((area) => (
                <span key={area} className="tag">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="hero__meta-row">
            <span className="hero__meta-label">{uiCopy.hero.metaChannels[lang]}</span>
            <div className="hero__channels">
              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                <IconGitHub size={13} />
                <span>GitHub</span>
              </a>

              <a
                href={profile.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                <span>WhatsApp</span>
                <IconExternal size={12} />
              </a>

              {profile.contact.linkedinUrl && (
                <a
                  href={profile.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  <span>LinkedIn</span>
                  <IconExternal size={12} />
                </a>
              )}

              {profile.contact.email && (
                <a href={`mailto:${profile.contact.email}`} className="inline-link">
                  <span>Email</span>
                </a>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
