import { writable } from 'svelte/store';

export const scrollState = writable({
  scrolled: false,
  pct: 0,
  activeSection: 'hero',
  activeIndex: 0,
});

const SECTION_IDS = ['hero', 'ecosystem', 'projects', 'services', 'founder', 'tech', 'faq', 'contact'];

export function initScrollSpy(): () => void {
  if (typeof window === 'undefined') return () => {};

  const update = () => {
    const y = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const pct = Math.min(Math.max(Math.round((y / maxScroll) * 100), 0), 100);
    const probe = y + window.innerHeight * 0.35;

    let activeSection = 'hero';
    let activeIndex = 0;

    SECTION_IDS.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (el && probe >= el.offsetTop) {
        activeSection = id;
        activeIndex = idx;
      }
    });

    scrollState.set({
      scrolled: y > 50,
      pct,
      activeSection,
      activeIndex,
    });
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();

  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  };
}
