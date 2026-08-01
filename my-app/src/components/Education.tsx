import { education } from '../data/portfolioData';

export const Education = () => {
  return (
    <section id="education" className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Education</p>
        <h2>Academic foundation and growth</h2>
      </div>
      <div className="timeline-list">
        {education.map((item) => (
          <div key={item.degree} className="glass-card timeline-item">
            <p className="card-meta">{item.period}</p>
            <h3>{item.degree}</h3>
            <p className="timeline-company">{item.institution}</p>
            <p>{item.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
