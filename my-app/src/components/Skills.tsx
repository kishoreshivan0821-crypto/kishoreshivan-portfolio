import { skills } from '../data/portfolioData';

export const Skills = () => {
  return (
    <section id="skills" className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Technologies I’m building with</h2>
      </div>
      <div className="skills-grid">
        {skills.map((group) => (
          <div key={group.title} className="glass-card skill-card">
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
