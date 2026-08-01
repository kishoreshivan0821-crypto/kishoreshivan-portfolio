import { profile } from '../data/portfolioData';

export const About = () => {
  return (
    <section id="about" className="section-block">
      <div className="section-heading">
        <p className="eyebrow">About Me</p>
        <h2>Mechanical Engineering Graduate • Learning MERN Stack</h2>
      </div>
      <div className="about-grid glass-card">
        <div>
          <p>{profile.summary}</p>
          <p className="about-copy">
            I am passionate about crafting modern interfaces, building dependable APIs, and turning ideas into practical web products.
          </p>
        </div>
        <div className="about-points">
          <div>
            <h3>Career Goal</h3>
            <p>Become a strong full-stack developer building impactful and scalable web applications.</p>
          </div>
          <div>
            <h3>Focus</h3>
            <p>Clean UI, responsive design, smooth animations, and dependable backend architecture.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
