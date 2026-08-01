import { experience } from '../data/portfolioData';

export const Experience = () => {
  return (
    <section id="experience" className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Experience Timeline</p>
        <h2>Learning journey and hands-on development</h2>
      </div>
      <div className="timeline-list">
        {experience.map((item) => (
          <div key={item.role} className="glass-card timeline-item">
            <p className="card-meta">{item.period}</p>
            <h3>{item.role}</h3>
            <p className="timeline-company">{item.company}</p>
            <p>{item.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
