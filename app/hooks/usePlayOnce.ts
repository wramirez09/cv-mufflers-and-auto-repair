import { useEffect, useRef } from 'react';

interface Watch {
  threshold?: number;
  rootMargin?: string;
  /** Selector for the element that gets the attribute, above or inside the watched one. Default: the watched element. */
  mark?: string;
  /** Hides the element until its entrance, by setting `wait` first. */
  entrance?: boolean;
}

/**
 * Plays an animation once, when an element scrolls into view, by setting `data-<name>="in"`.
 * An entrance is skipped when the element is already on or above the screen, so nothing visible ever disappears.
 * Does nothing for visitors who prefer less motion.
 * The attribute is set on the element directly, so the prerendered page is complete and React never re-renders for it.
 */
export function usePlayOnce<T extends HTMLElement | SVGElement>(
  name: 'stars' | 'fence' | 'noise' | 'pipes',
  { threshold, rootMargin, mark, entrance = false }: Watch,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (entrance && el.getBoundingClientRect().top < innerHeight) return;

    const marked = mark ? (el.closest(mark) ?? el.querySelector(mark)) : el;
    if (entrance) marked?.setAttribute(`data-${name}`, 'wait');
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        marked?.setAttribute(`data-${name}`, 'in');
        observer.disconnect();
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => { observer.disconnect(); };
  }, [name, threshold, rootMargin, mark, entrance]);

  return ref;
}
