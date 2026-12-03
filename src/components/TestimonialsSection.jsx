import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data/academyData';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const featured = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">Student &amp; Parent Voices</span>
            <h2 className="section-title">Stories of Growth &amp; Confidence</h2>
          </div>
          <div className="sample-note">
            <Sparkles size={14} />
            <span>Fictional portfolio sample data</span>
          </div>
        </div>

        {/* Featured Spotlight Carousel */}
        <div className="testimonial-spotlight" aria-live="polite">
          <div className="testimonial-spotlight__quote-icon" aria-hidden="true">
            <Quote size={28} />
          </div>
          <blockquote className="testimonial-spotlight__quote">
            &ldquo;{featured.quote}&rdquo;
          </blockquote>
          <div className="testimonial-spotlight__footer">
            <div className="testimonial-author">
              <span className="testimonial-author__avatar" aria-hidden="true">
                {featured.initials}
              </span>
              <div>
                <div className="testimonial-author__name">{featured.name}</div>
                <div className="testimonial-author__meta">
                  {featured.achievement} &bull; {featured.program}
                </div>
              </div>
            </div>

            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="carousel-dots" role="tablist" aria-label="Choose testimonial">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`View story from ${item.name}`}
                    className={`carousel-dot ${idx === activeIndex ? 'carousel-dot--active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="carousel-btn"
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* All Stories Quick Grid */}
        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`testimonial-mini ${
                idx === activeIndex ? 'testimonial-mini--active' : ''
              }`}
              onClick={() => setActiveIndex(idx)}
            >
              <div className="testimonial-mini__top">
                <span className="testimonial-mini__name">{item.name}</span>
                <span className="testimonial-mini__program">{item.program}</span>
              </div>
              <p className="testimonial-mini__snippet">&ldquo;{item.quote}&rdquo;</p>
              <span className="testimonial-mini__achievement">{item.achievement}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
