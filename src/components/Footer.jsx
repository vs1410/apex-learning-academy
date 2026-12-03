import { GraduationCap, MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';
import { CONTACT_INFO, COURSES } from '../data/academyData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onSelectProgram }) {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-brand">
          <a href="#top" className="brand brand--light" aria-label="Back to top">
            <span className="brand__mark" aria-hidden="true">
              <GraduationCap size={20} strokeWidth={2.2} />
            </span>
            <span className="brand__text">
              <span className="brand__name">Apex Learning</span>
              <span className="brand__sub">ACADEMY</span>
            </span>
          </a>

          <p className="footer-brand__desc">
            A fictional coaching institute dedicated to small-cohort academic mentorship,
            conceptual rigor, and calm competitive exam preparation.
          </p>

          <div className="footer-demo-badge">
            Portfolio Demonstration • All names, results, and contact details are fictional.
          </div>
        </div>

        {/* Navigation Links */}
        <div className="footer-col">
          <h3 className="footer-col__title">Explore</h3>
          <ul className="footer-links">
            <li>
              <a href="#programs">Academic Programs</a>
            </li>
            <li>
              <a href="#methodology">The Apex Method</a>
            </li>
            <li>
              <a href="#faculty">Faculty &amp; Mentors</a>
            </li>
            <li>
              <a href="#testimonials">Student Stories</a>
            </li>
            <li>
              <a href="#admissions">Admission Enquiry</a>
            </li>
          </ul>
        </div>

        {/* Programs Quick Select */}
        <div className="footer-col">
          <h3 className="footer-col__title">Programs</h3>
          <ul className="footer-links">
            {COURSES.map((course) => (
              <li key={course.id}>
                <a
                  href="#admissions"
                  onClick={() => onSelectProgram?.(course.title)}
                >
                  {course.title.split('—')[0].trim()}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-col">
          <h3 className="footer-col__title">Campus &amp; Contact</h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={16} />
              <span>
                {CONTACT_INFO.addressLine1}
                <br />
                {CONTACT_INFO.addressLine2}
              </span>
            </li>
            <li>
              <Phone size={16} />
              <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}>
                {CONTACT_INFO.phone}
              </a>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            </li>
            <li>
              <Clock size={16} />
              <span>{CONTACT_INFO.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>
            &copy; {CURRENT_YEAR} Apex Learning Academy (Fictional Portfolio Demo).
          </p>
          <a href="#top" className="back-to-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
