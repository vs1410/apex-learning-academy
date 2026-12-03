import { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Sparkles, Clock } from 'lucide-react';
import { HERO_METRICS, COHORT_SNAPSHOTS } from '../data/academyData';

export default function Hero({ onSelectProgram }) {
  const [activeTabId, setActiveTabId] = useState(COHORT_SNAPSHOTS[0].id);
  const activeCohort =
    COHORT_SNAPSHOTS.find((item) => item.id === activeTabId) || COHORT_SNAPSHOTS[0];

  return (
    <section id="top" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />

      <div className="container hero__grid">
        {/* Left Editorial Column */}
        <div className="hero__content">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>Small-Cohort Academic Mentorship • Grades 9–12</span>
          </div>

          <h1 className="hero__title">
            Precision Mentoring for{' '}
            <span className="hero__title-accent">Ambition That Lasts.</span>
          </h1>

          <p className="hero__subtitle">
            Apex Learning Academy pairs senior subject researchers with deliberately small
            cohorts of 16–20 students—building deep conceptual mastery for JEE, NEET,
            Olympiads, and Board Excellence without rote pressure.
          </p>

          <div className="hero__cta-group">
            <a href="#programs" className="btn btn--primary btn--lg">
              Explore Programs
              <ArrowRight size={18} />
            </a>
            <a
              href="#admissions"
              className="btn btn--outline btn--lg"
              onClick={() => onSelectProgram?.('')}
            >
              Book Free Counselling
            </a>
          </div>

          <div className="hero__metrics" role="list" aria-label="Academy highlights">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="metric-item" role="listitem">
                <span className="metric-item__value">{metric.value}</span>
                <span className="metric-item__label">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Interactive Cohort Preview Card */}
        <div className="hero__visual">
          <div className="cohort-card">
            <div className="cohort-card__header">
              <div>
                <span className="cohort-card__kicker">Upcoming Academic Cohorts</span>
                <h2 className="cohort-card__heading">Interactive Batch Preview</h2>
              </div>
              <span className="status-pill">
                <span className="status-pill__dot" aria-hidden="true" />
                Enrolling
              </span>
            </div>

            <div className="cohort-tabs" role="tablist" aria-label="Preview cohort tracks">
              {COHORT_SNAPSHOTS.map((cohort) => {
                const isSelected = cohort.id === activeTabId;
                return (
                  <button
                    key={cohort.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`cohort-tabs__btn ${isSelected ? 'cohort-tabs__btn--active' : ''}`}
                    onClick={() => setActiveTabId(cohort.id)}
                  >
                    {cohort.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="cohort-card__body" role="tabpanel">
              <h3 className="cohort-card__title">{activeCohort.title}</h3>

              <div className="cohort-meta">
                <div className="cohort-meta__item">
                  <Calendar size={15} />
                  <span>{activeCohort.nextBatch}</span>
                </div>
                <div className="cohort-meta__item">
                  <Clock size={15} />
                  <span>{activeCohort.schedule}</span>
                </div>
              </div>

              <p className="cohort-card__focus">{activeCohort.focus}</p>

              <ul className="cohort-outcomes">
                {activeCohort.outcomes.map((outcome) => (
                  <li key={outcome} className="cohort-outcomes__item">
                    <CheckCircle2 size={16} />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="cohort-card__footer">
                <a
                  href="#admissions"
                  className="btn btn--secondary btn--full"
                  onClick={() => onSelectProgram?.(activeCohort.title)}
                >
                  Request Seat &amp; Syllabus
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
