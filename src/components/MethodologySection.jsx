import { METHODOLOGY_PILLARS } from '../data/academyData';

export default function MethodologySection() {
  return (
    <section id="methodology" className="section section--navy">
      <div className="container">
        <div className="section-header section-header--light">
          <div>
            <span className="section-kicker section-kicker--amber">The Apex Method</span>
            <h2 className="section-title">How We Turn Effort Into Predictable Mastery</h2>
          </div>
          <p className="section-subtitle">
            High performance is rarely about studying more hours—it is about diagnosing
            blind spots early and practicing with deliberate feedback.
          </p>
        </div>

        <div className="pillars-grid">
          {METHODOLOGY_PILLARS.map((pillar) => (
            <article key={pillar.step} className="pillar-card">
              <span className="pillar-card__step">{pillar.step}</span>
              <h3 className="pillar-card__title">{pillar.title}</h3>
              <p className="pillar-card__desc">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
