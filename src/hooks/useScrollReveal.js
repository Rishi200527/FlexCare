import { useEffect, useRef } from 'react';

/**
 * Custom hook to reveal elements as they enter the viewport.
 * Adds the class 'revealed' to elements with the 'reveal-on-scroll' class.
 * 
 * @param {Object} options - IntersectionObserver options
 * @returns {import('react').RefObject} The ref to attach to the container
 */
export function useScrollReveal(options = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const defaultOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px',
      ...options
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // If we want it to animate only once, we unobserve it
          observer.unobserve(entry.target);
        }
      });
    }, defaultOptions);

    const container = containerRef.current;
    if (container) {
      const revealables = container.querySelectorAll('.reveal-on-scroll');
      revealables.forEach((el) => observer.observe(el));
    }

    return () => {
      if (container) {
        const revealables = container.querySelectorAll('.reveal-on-scroll');
        revealables.forEach((el) => observer.unobserve(el));
      }
    };
  }, [options]);

  return containerRef;
}
