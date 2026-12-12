import { useLanguage } from '../context/LanguageContext';
import { uiCopy } from '../data/profile';
import { skillGroups } from '../data/skills';

export function SkillsSection() {
  const { lang } = useLanguage();

  return (
    <section id="stack" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{uiCopy.skills.eyebrow[lang]}</p>
          <h2 className="section-title">{uiCopy.skills.title[lang]}</h2>
          <p className="section-subtitle">{uiCopy.skills.subtitle[lang]}</p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.id} className="skill-group">
              <h3 className="skill-group__title">{group.title[lang]}</h3>
              <p className="skill-group__desc">{group.description[lang]}</p>
              <div className="skill-group__items">
                {group.items.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
