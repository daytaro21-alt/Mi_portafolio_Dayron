import { useLanguage } from '../context/LanguageContext';
import { profile, uiCopy } from '../data/profile';
import { IconDownload, IconExternal, IconGitHub } from './Icons';

interface ContactFooterProps {
  onDownloadCv: () => void;
}

export function ContactFooter({ onDownloadCv }: ContactFooterProps) {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <>
      <section id="contacto" className="section section--subtle">
        <div className="container">
          <div className="contact-box">
            <div>
              <p className="section-eyebrow">{uiCopy.contact.eyebrow[lang]}</p>
              <h2 className="contact-box__title">{uiCopy.contact.title[lang]}</h2>
            </div>

            <p className="contact-box__subtitle">{uiCopy.contact.subtitle[lang]}</p>

            <div className="contact-box__actions">
              <a
                id="contact-whatsapp-btn"
                href={profile.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <span>{uiCopy.contact.whatsappCta[lang]}</span>
                <IconExternal size={14} />
              </a>

              <a
                id="contact-github-btn"
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <IconGitHub size={15} />
                <span>{uiCopy.contact.githubCta[lang]}</span>
              </a>

              {profile.contact.linkedinUrl && (
                <a
                  id="contact-linkedin-btn"
                  href={profile.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  <span>{uiCopy.contact.linkedinCta[lang]}</span>
                  <IconExternal size={14} />
                </a>
              )}

              {profile.contact.email && (
                <a
                  id="contact-email-btn"
                  href={`mailto:${profile.contact.email}`}
                  className="btn btn--secondary"
                >
                  <span>{uiCopy.contact.emailCta[lang]}</span>
                </a>
              )}

              <button
                id="contact-cv-btn"
                type="button"
                className="btn btn--secondary"
                onClick={onDownloadCv}
              >
                <IconDownload size={15} />
                <span>{uiCopy.hero.downloadCv[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>
            © {year} {uiCopy.contact.footerCredit[lang]}
          </span>
          <span>
            {profile.contact.whatsappNumber} · {profile.contact.githubHandle}
          </span>
        </div>
      </footer>
    </>
  );
}
