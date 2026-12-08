import { useEffect } from 'react';
import styles from './Reveal.module.css';

const STAGGER_S = 0.12; // delay between a section's blocks
const THRESHOLD = 0.12; // share of a block that must be visible
const START_DELAY_MS = 450; // let the page settle before observing

/**
 * Reveals each direct child of the section in `sectionRef` as it scrolls into
 * view (fade up, staggered), and pops in the section's icon, marked with
 * `data-reveal-icon`. Runs once per block.
 */
export function useReveal(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const blocks = [...section.children];
    blocks.forEach((block, i) => {
      block.classList.add(styles.reveal);
      block.style.setProperty('--revealDelay', `${i * STAGGER_S}s`);
    });
    section.querySelector('[data-reveal-icon]')?.classList.add(styles.icon);

    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add(styles.in);
          observer.unobserve(target);
        }),
      { threshold: THRESHOLD }
    );
    const start = setTimeout(
      () => blocks.forEach(block => observer.observe(block)),
      START_DELAY_MS
    );

    return () => {
      clearTimeout(start);
      observer.disconnect();
    };
  }, [sectionRef]);
}
