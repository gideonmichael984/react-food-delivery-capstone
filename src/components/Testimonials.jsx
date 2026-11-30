import { useEffect, useState } from "react";
import "./Testimonials.css";
import { testimonials } from "../data/testimonials";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (isPaused || prefersReducedMotion) return;

    const timerId = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timerId);
  }, [isPaused, current]);

  const testimonial = testimonials[current];
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2 className="testimonials-title">Testimonials About Us</h2>
        <p className="testimonial-intro">
          Hot food, honest timing and packaging that still feels like care. Hear
          it from the people who ordered last
        </p>

        <div
          className="testimonial-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}>
          <div className="testimonial-wrapper">
            <button
              className="arrow-btn"
              aria-label="Previous testimonial"
              onClick={goPrev}>
              <FiChevronLeft />
            </button>

            <article
              className="testimonial-card"
              aria-live={isPaused ? "polite" : "off"}>
              <img src={testimonial.image} alt={testimonial.name} />
              <div className="testimonial-text">
                <p>{testimonial.review}</p>
                <p className="testimonial-name">{testimonial.name}</p>
                <p className="testimonial-location">{testimonial.location}</p>
              </div>
            </article>

            <button
              className="arrow-btn"
              aria-label="Next testimonial"
              onClick={goNext}>
              <FiChevronRight />
            </button>
          </div>
          <div className="testimonial-dots">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                className={`dot ${index === current ? "active" : ""}`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === current}
                onClick={() => setCurrent(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
