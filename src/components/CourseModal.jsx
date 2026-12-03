import { useEffect } from 'react';
import { X, Clock, Users, Monitor, Award, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CourseModal({ course, onClose, onEnquire }) {
  useEffect(() => {
    if (!course) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-panel__header">
          <div>
            <span className="course-card__category">{course.category}</span>
            <h3 id="course-modal-title" className="modal-panel__title">
              {course.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close course syllabus dialog"
          >
            <X size={20} />
          </button>
        </div>

        <p className="modal-panel__summary">{course.summary}</p>

        <div className="modal-specs">
          <div className="modal-spec">
            <Clock size={16} />
            <div>
              <span className="modal-spec__label">Duration</span>
              <span className="modal-spec__val">{course.duration}</span>
            </div>
          </div>
          <div className="modal-spec">
            <Users size={16} />
            <div>
              <span className="modal-spec__label">Cohort Cap</span>
              <span className="modal-spec__val">{course.batchSize}</span>
            </div>
          </div>
          <div className="modal-spec">
            <Monitor size={16} />
            <div>
              <span className="modal-spec__label">Format</span>
              <span className="modal-spec__val">{course.mode}</span>
            </div>
          </div>
          <div className="modal-spec">
            <Award size={16} />
            <div>
              <span className="modal-spec__label">Scholarship</span>
              <span className="modal-spec__val">{course.feeNote}</span>
            </div>
          </div>
        </div>

        <div className="modal-section">
          <h4 className="modal-section__title">Curriculum Architecture</h4>
          <ul className="modal-syllabus-list">
            {course.syllabus.map((phase) => (
              <li key={phase} className="modal-syllabus-list__item">
                <CheckCircle2 size={17} />
                <span>{phase}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-panel__footer">
          <button type="button" className="btn btn--outline" onClick={onClose}>
            Close
          </button>
          <a
            href="#admissions"
            className="btn btn--primary"
            onClick={() => {
              onEnquire(course.title);
              onClose();
            }}
          >
            Enquire for This Program
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
