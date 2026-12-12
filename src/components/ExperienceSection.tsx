import { useLanguage } from '../context/LanguageContext';
import { experience } from '../data/experience';
import { uiCopy } from '../data/profile';

export function ExperienceSection() {
  const { lang } = useLanguage();

  return (
    <section id="experiencia" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{uiCopy.experience.eyebrow[lang]}</p>
          <h2 className="section-title">{uiCopy.experience.title[lang]}</h2>
          <p className="section-subtitle">{uiCopy.experience.subtitle[lang]}</p>
        </div>

        <div className="experience-list">
          {experience.map((item) => (
            <article key={item.id} className="experience-item">
              <div>
                <p className="experience-item__period">{item.period[lang]}</p>
                <h3 className="experience-item__org">{item.organization}</h3>
                {item.location && <p className="experience-item__location">{item.location}</p>}
              </div>

              <div>
                <h4 className="experience-item__role">{item.role[lang]}</h4>
                <ul className="experience-item__highlights">
                  {item.highlights[lang].map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="experience-item__stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
