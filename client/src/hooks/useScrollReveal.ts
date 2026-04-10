import { useEffect, useRef } from 'react';

/**
 * Custom hook for scroll-based reveal animations using IntersectionObserver.
 * Adds the 'visible' class to elements when they enter the viewport.
 * 
 * Usage:
 * const ref = useScrollReveal();
 * <div ref={ref} className="scroll-reveal">Content</div>
 */
export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: stop observing after animation
            // observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px', // Trigger animation slightly before element is fully visible
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return ref;
}

/**
 * Custom hook for scroll-based reveal animations on multiple elements.
 * Useful for animating collections of items.
 * 
 * Usage:
 * const containerRef = useScrollRevealContainer();
 * <div ref={containerRef} className="grid grid-cols-3">
 *   <div className="scroll-reveal">Item 1</div>
 *   <div className="scroll-reveal">Item 2</div>
 * </div>
 */
export function useScrollRevealContainer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate all scroll-reveal children
            const children = entry.target.querySelectorAll('.scroll-reveal');
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('visible');
              }, index * 100); // Stagger animation by 100ms
            });
            // Stop observing after animation
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return ref;
}
