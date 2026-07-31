import { useEffect, useState } from 'react';

/**
 * Tracks whether the page has scrolled past `threshold`.
 * Used by the Navbar to switch to a compact/blurred state.
 */
export function useScrollPosition(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
}
