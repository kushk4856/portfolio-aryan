import { useCallback } from 'react';

// Attaches dynamic mouse spotlight coordinates (--mouse-x, --mouse-y) to elements
export function useSpotlight() {
  const handleMouseMove = useCallback((e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  return { onMouseMove: handleMouseMove };
}
