import { useEffect, useRef, useState } from 'react';

/**
 * useScrollVisible
 *
 * A simple hook that tells you when an element becomes visible on screen
 * as the user scrolls down.
 *
 * How to use:
 *   const { ref, isVisible } = useScrollVisible();
 *   <div ref={ref}>I become visible when scrolled into view</div>
 *
 * @param {number} threshold - How much of the element must be visible (0 to 1).
 *   0.1 = trigger when 10% is visible (default)
 *   0.5 = trigger when 50% is visible
 */
export function useScrollVisible(threshold = 0.1) {
  // ref: attach this to the element you want to watch
  const ref = useRef(null);

  // isVisible: starts as false, becomes true once the element enters the screen
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // IntersectionObserver watches when an element enters or leaves the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        // entries is an array of observed elements — we only watch one, so entries[0]
        const entry = entries[0];

        if (entry.isIntersecting) {
          // Element is now on screen — set visible to true
          setIsVisible(true);

          // Stop watching — we only want to animate once (not every time user scrolls)
          observer.disconnect();
        }
      },
      {
        // Trigger when this fraction of the element is visible on screen
        threshold: threshold,
      }
    );

    // Start watching the element
    if (ref.current) {
      observer.observe(ref.current);
    }

    // Cleanup: stop the observer when the component is removed from the page
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
