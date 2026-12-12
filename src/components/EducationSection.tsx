import { useLanguage } from '../context/LanguageContext';
import { certifications, education } from '../data/education';
import { uiCopy } from '../data/profile';

export function EducationSection() {
  const { lang } = useLanguage();

  return (
    <section id="formacion" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{uiCopy.education.eyebrow[lang]}</p>
          <h2 className="section-title">{uiCopy.education.title[lang]}</h2>
        </div>

        <div className="credentials-grid">
          {education.map((edu) => (
            <article key={edu.institution} className="credential-card">
              <span className="credential-card__label">{uiCopy.education.educationLabel[lang]}</span>
              <h3 className="credential-card__degree">{edu.degree[lang]}</h3>
              <p className="credential-card__meta">
                {edu.institution} · {edu.campus}
              </p>
              <div className="credential-card__period">
                <span>{edu.period}</span>
                <span className="status-badge">{edu.status[lang]}</span>
              </div>
            </article>
          ))}

          <article className="credential-card">
            <span className="credential-card__label">{uiCopy.education.certificationsLabel[lang]}</span>
            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert.id} className="cert-item">
                  <h3 className="cert-item__issuer">{cert.issuer}</h3>
                  <p className="cert-item__areas">{cert.areas[lang]}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
