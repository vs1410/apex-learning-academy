import { useState } from 'react';
import { BookOpen, Clock, Users, ArrowRight, Check, Layers } from 'lucide-react';
import { COURSES, COURSE_CATEGORIES } from '../data/academyData';
import CourseModal from './CourseModal';

export default function CoursesSection({ onEnquire }) {
  const [selectedCategory, setSelectedCategory] = useState('All Programs');
  const [activeCourse, setActiveCourse] = useState(null);

  const filteredCourses =
    selectedCategory === 'All Programs'
      ? COURSES
      : COURSES.filter((course) => course.category === selectedCategory);

  return (
    <section id="programs" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">Academic Programs</span>
            <h2 className="section-title">Structured Tracks for Every Milestone</h2>
          </div>
          <p className="section-subtitle">
            Each program combines small-group classroom rigor, diagnostic feedback, and
            personalized faculty mentorship.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="filter-bar" role="tablist" aria-label="Filter courses by category">
          {COURSE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Course Cards Grid */}
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <article key={course.id} className="course-card">
              <div className="course-card__top">
                <span className="course-card__category">{course.category}</span>
                <span className="course-card__badge">{course.badge}</span>
              </div>

              <h3 className="course-card__title">{course.title}</h3>
              <p className="course-card__summary">{course.summary}</p>

              <div className="course-card__meta">
                <span>
                  <Layers size={14} /> {course.gradeLevel}
                </span>
                <span>
                  <Clock size={14} /> {course.duration}
                </span>
                <span>
                  <Users size={14} /> {course.batchSize}
                </span>
              </div>

              <ul className="course-card__highlights">
                {course.highlights.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="course-card__footer">
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setActiveCourse(course)}
                >
                  <BookOpen size={16} />
                  View Syllabus
                </button>
                <a
                  href="#admissions"
                  className="btn btn--primary btn--sm"
                  onClick={() => onEnquire(course.title)}
                >
                  Enquire Now
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CourseModal
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onEnquire={onEnquire}
      />
    </section>
  );
}
