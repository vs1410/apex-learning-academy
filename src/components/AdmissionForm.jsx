import { useState } from 'react';
import { CheckCircle2, Send, ShieldCheck, CalendarCheck, AlertCircle, RotateCcw } from 'lucide-react';
import { COURSES } from '../data/academyData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  grade: '',
  mode: 'Classroom',
  goals: '',
  consent: false,
};

const GRADE_OPTIONS = [
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Gap Year / Repeat Aspirant',
];

const MODE_OPTIONS = ['Classroom', 'Live Online', 'Hybrid'];

function validateField(name, value) {
  switch (name) {
    case 'fullName': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter the student or parent name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    }
    case 'email': {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter an email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address (e.g., name@example.com).';
      }
      return '';
    }
    case 'phone': {
      const digits = value.replace(/\D/g, '');
      const normalized =
        digits.length === 12 && digits.startsWith('91')
          ? digits.slice(2)
          : digits.length === 11 && digits.startsWith('0')
            ? digits.slice(1)
            : digits;
      if (!digits) return 'Please enter a 10-digit contact number.';
      if (normalized.length !== 10) {
        return 'Please enter a valid 10-digit phone number.';
      }
      return '';
    }
    case 'grade':
      return value ? '' : 'Please select the current grade or academic stage.';
    case 'program':
      return value ? '' : 'Please choose a target program.';
    case 'consent':
      return value ? '' : 'Please confirm acknowledgement before submitting.';
    default:
      return '';
  }
}

export default function AdmissionForm({
  selectedProgram,
  onProgramChange,
  submittedRef,
  onSubmittedChange,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const programError = selectedProgram ? '' : errors.program;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;

    if (name === 'program') {
      onProgramChange(nextValue);
    } else {
      setFormData((prev) => ({ ...prev, [name]: nextValue }));
    }

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, nextValue),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldVal = name === 'program' ? selectedProgram : type === 'checkbox' ? checked : value;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, fieldVal),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const fieldsToValidate = ['fullName', 'email', 'phone', 'grade', 'program', 'consent'];
    const nextErrors = {};
    const nextTouched = {};

    fieldsToValidate.forEach((field) => {
      nextTouched[field] = true;
      const val = field === 'program' ? selectedProgram : formData[field];
      const err = validateField(field, val);
      if (err) nextErrors[field] = err;
    });

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = fieldsToValidate.find((f) => nextErrors[f]);
      const el = document.getElementById(`enquiry-${firstInvalidField}`);
      el?.focus();
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      setIsSubmitting(false);
      onSubmittedChange({
        id: `ALA-2027-${randomCode}`,
        name: formData.fullName.trim(),
        program: selectedProgram,
        mode: formData.mode,
      });
    }, 550);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    onProgramChange('');
    setErrors({});
    setTouched({});
    onSubmittedChange(null);
  };

  return (
    <section id="admissions" className="section">
      <div className="container admissions-grid">
        {/* Left Admissions Guide */}
        <div className="admissions-info">
          <span className="section-kicker">Admissions &amp; Counselling</span>
          <h2 className="section-title">Begin With a 1-on-1 Academic Diagnostic</h2>
          <p className="admissions-info__lead">
            We don&apos;t believe in high-pressure sales calls. Every enquiry connects you
            directly with an academic counselor to review syllabus fit, scholarship
            eligibility, and batch schedules.
          </p>

          <ol className="process-steps">
            <li className="process-step">
              <span className="process-step__num">1</span>
              <div>
                <h3 className="process-step__title">Submit Enquiry</h3>
                <p className="process-step__desc">
                  Share your current grade, target exam, and preferred learning mode.
                </p>
              </div>
            </li>
            <li className="process-step">
              <span className="process-step__num">2</span>
              <div>
                <h3 className="process-step__title">30-Min Diagnostic &amp; Counselling</h3>
                <p className="process-step__desc">
                  Meet a senior mentor on campus or online to map strengths and scholarship
                  tiers.
                </p>
              </div>
            </li>
            <li className="process-step">
              <span className="process-step__num">3</span>
              <div>
                <h3 className="process-step__title">Join Your Cohort</h3>
                <p className="process-step__desc">
                  Receive your printed study modules, CBT portal access, and mentor
                  assignment.
                </p>
              </div>
            </li>
          </ol>

          <div className="admissions-trust-box">
            <div className="admissions-trust-box__item">
              <CalendarCheck size={18} />
              <span>Response within 1 business day</span>
            </div>
            <div className="admissions-trust-box__item">
              <ShieldCheck size={18} />
              <span>Demo form — no data is transmitted externally</span>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="enquiry-card">
          {submittedRef ? (
            <div className="enquiry-success" role="status" aria-live="polite">
              <div className="enquiry-success__icon" aria-hidden="true">
                <CheckCircle2 size={36} />
              </div>
              <span className="enquiry-success__ref">Reference #{submittedRef.id}</span>
              <h3 className="enquiry-success__title">
                Counselling Request Received, {submittedRef.name}
              </h3>
              <p className="enquiry-success__desc">
                Your demo enquiry for <strong>{submittedRef.program}</strong> (
                {submittedRef.mode} mode) has been validated and logged locally for this
                portfolio demonstration.
              </p>
              <button type="button" className="btn btn--outline" onClick={handleReset}>
                <RotateCcw size={16} />
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="enquiry-form__header">
                <h3 className="enquiry-form__title">Admission Enquiry Form</h3>
                <p className="enquiry-form__subtitle">
                  Fields marked with <span aria-hidden="true">*</span> are required.
                </p>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-fullName" className="form-label">
                    Student / Parent Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-fullName"
                    name="fullName"
                    type="text"
                    className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                    placeholder="e.g., Ananya Sharma"
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                  />
                  {errors.fullName && (
                    <span id="err-fullName" className="form-error" role="alert">
                      <AlertCircle size={13} /> {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-phone" className="form-label">
                    Phone Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                    placeholder="e.g., 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                  />
                  {errors.phone && (
                    <span id="err-phone" className="form-error" role="alert">
                      <AlertCircle size={13} /> {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-email" className="form-label">
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <span id="err-email" className="form-error" role="alert">
                      <AlertCircle size={13} /> {errors.email}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-grade" className="form-label">
                    Current Grade <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="enquiry-grade"
                    name="grade"
                    className={`form-input ${errors.grade ? 'form-input--error' : ''}`}
                    value={formData.grade}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.grade)}
                    aria-describedby={errors.grade ? 'err-grade' : undefined}
                  >
                    <option value="">Select grade</option>
                    {GRADE_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  {errors.grade && (
                    <span id="err-grade" className="form-error" role="alert">
                      <AlertCircle size={13} /> {errors.grade}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-program" className="form-label">
                  Target Program <span aria-hidden="true">*</span>
                </label>
                <select
                  id="enquiry-program"
                  name="program"
                  className={`form-input ${programError ? 'form-input--error' : ''}`}
                  value={selectedProgram}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(programError)}
                  aria-describedby={programError ? 'err-program' : undefined}
                >
                  <option value="">Choose a program</option>
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.title}>
                      {course.title}
                    </option>
                  ))}
                </select>
                {programError && (
                  <span id="err-program" className="form-error" role="alert">
                    <AlertCircle size={13} /> {programError}
                  </span>
                )}
              </div>

              <div className="form-field">
                <span className="form-label">Preferred Learning Mode</span>
                <div className="mode-selector" role="radiogroup" aria-label="Learning mode">
                  {MODE_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className={`mode-option ${
                        formData.mode === option ? 'mode-option--active' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="mode"
                        value={option}
                        checked={formData.mode === option}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-goals" className="form-label">
                  Academic Goals or Questions (Optional)
                </label>
                <textarea
                  id="enquiry-goals"
                  name="goals"
                  rows={3}
                  className="form-input form-textarea"
                  placeholder="Share target exams, scholarship interest, or preferred callback time..."
                  value={formData.goals}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label className="checkbox-label">
                  <input
                    id="enquiry-consent"
                    name="consent"
                    type="checkbox"
                    checked={formData.consent}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? 'err-consent' : undefined}
                  />
                  <span>
                    I understand this is a fictional portfolio demonstration and consent to
                    local form validation testing. <span aria-hidden="true">*</span>
                  </span>
                </label>
                {errors.consent && (
                  <span id="err-consent" className="form-error" role="alert">
                    <AlertCircle size={13} /> {errors.consent}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--lg btn--full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Validating & Submitting...' : 'Request Counselling Slot'}
                <Send size={17} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
