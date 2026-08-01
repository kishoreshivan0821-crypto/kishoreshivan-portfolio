import { certificates } from '../data/portfolioData';

export const Certificates = () => {
  return (
    <section id="certificates" className="section-block">
      <div className="section-heading">
        <p className="eyebrow">Certificates</p>
        <h2>Learning milestones and achievements</h2>
      </div>
      <div className="cards-grid">
        {certificates.map((item) => (
          <article key={item.title} className="glass-card card-item">
            <p className="card-meta">{item.year} • {item.issuer}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
