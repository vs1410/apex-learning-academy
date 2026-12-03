import { Award, BookMarked } from 'lucide-react';
import { FACULTY } from '../data/academyData';

export default function FacultySection() {
  return (
    <section id="faculty" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">Academic Leadership</span>
            <h2 className="section-title">Learn From Dedicated Subject Researchers</h2>
          </div>
          <p className="section-subtitle">
            Every Apex cohort is led directly by senior faculty—never outsourced to
            rotating teaching assistants.
          </p>
        </div>

        <div className="faculty-grid">
          {FACULTY.map((member) => (
            <article key={member.id} className="faculty-card">
              <div className="faculty-card__header">
                <div
                  className={`faculty-avatar faculty-avatar--${member.accent}`}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="faculty-card__name">{member.name}</h3>
                  <p className="faculty-card__role">{member.role}</p>
                </div>
              </div>

              <div className="faculty-card__meta">
                <div className="faculty-meta-row">
                  <Award size={15} />
                  <span>{member.credentials}</span>
                </div>
                <div className="faculty-meta-row">
                  <BookMarked size={15} />
                  <span>Focus: {member.specialty}</span>
                </div>
              </div>

              <p className="faculty-card__bio">&ldquo;{member.bio}&rdquo;</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
