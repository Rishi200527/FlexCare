import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: "Marcus T.",
    location: "Toronto, Canada",
    avatar: "MT",
    rating: 5,
    outcome: "Back pain free after 4 weeks of online sessions!",
    review:
      "I had debilitating lower back pain for 3 years. After just 4 weeks of online sessions with Dr. Aiswarya, I'm completely pain-free. Her customized exercise plan and real-time corrections changed my life. I can now sit at my desk all day without any discomfort.",
  },
  {
    id: 2,
    name: "Priya S.",
    location: "Mumbai, India",
    avatar: "PS",
    rating: 5,
    outcome: "Recovered from ACL surgery 2 months ahead of schedule!",
    review:
      "Post-ACL surgery, I thought I'd never play football again. Dr. Aiswarya designed a progressive rehab plan, monitored every session, and pushed me just the right amount. I was back on the field two months before my surgeon's timeline. Absolutely incredible.",
  },
  {
    id: 3,
    name: "Lisa M.",
    location: "New York, USA",
    avatar: "LM",
    rating: 5,
    outcome: "Chronic neck tension gone — returned to yoga fully!",
    review:
      "Working from home for years left me with chronic neck and shoulder tension. I tried massages and chiropractors with no lasting results. One month with Dr. Aiswarya's targeted exercises and postural coaching, and the tension is gone for good. She's a true expert.",
  },
  {
    id: 4,
    name: "Ahmed K.",
    location: "Dubai, UAE",
    avatar: "AK",
    rating: 5,
    outcome: "Hip replacement rehab done entirely from home!",
    review:
      "I was nervous about doing my hip replacement rehabilitation online, but Dr. Aiswarya's home visit and subsequent online sessions exceeded every expectation. She was thorough, patient, and incredibly knowledgeable. Full mobility restored in record time.",
  },
  {
    id: 5,
    name: "Sophie R.",
    location: "London, UK",
    avatar: "SR",
    rating: 5,
    outcome: "Sciatica resolved — running again after 18 months!",
    review:
      "Sciatica had kept me from running for 18 long months. Every other treatment I tried only gave temporary relief. Dr. Aiswarya found the root cause, built a program around it, and within 6 weeks I ran my first 5K pain-free. I'm training for a half-marathon now!",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const startAutoplay = () => {
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  useEffect(() => {
    if (!isPaused) startAutoplay();
    return () => clearInterval(timerRef.current);
  }, [isPaused]);

  const goTo = (index) => {
    clearInterval(timerRef.current);
    setActiveIndex(index);
    startAutoplay();
  };

  const prev = () => goTo((activeIndex - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((activeIndex + 1) % testimonials.length);

  const t = testimonials[activeIndex];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-container">
        <div className="section-header reveal-on-scroll reveal-slide-up">
          <span className="section-tagline">Patient Stories</span>
          <h2 className="section-title">Real Recovery Outcomes</h2>
          <div className="title-divider"></div>
          <p className="section-subtitle">
            Hear from patients across the globe who transformed their health with personalized physiotherapy.
          </p>
        </div>

        <div
          className="carousel-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main Card */}
          <div className="testimonial-card glass-panel reveal-on-scroll reveal-scale-up" key={t.id}>
            <div className="quote-icon-wrap">
              <Quote size={36} />
            </div>

            <div className="outcome-badge">
              <Star size={14} fill="currentColor" />
              {t.outcome}
            </div>

            <p className="review-text">"{t.review}"</p>

            <div className="reviewer-info">
              <div className="reviewer-avatar">{t.avatar}</div>
              <div className="reviewer-meta">
                <span className="reviewer-name">{t.name}</span>
                <span className="reviewer-location">{t.location}</span>
              </div>
              <div className="star-rating">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="carousel-nav">
            <button className="carousel-btn" onClick={prev} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>

            <div className="carousel-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === activeIndex ? 'active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button className="carousel-btn" onClick={next} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
