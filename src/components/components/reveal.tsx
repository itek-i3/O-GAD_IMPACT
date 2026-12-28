'use client';

import { useEffect } from 'react';
import css from './home.module.css';

const targets = [css.title, css.card, css.reveal, css.phase, css.asset].map((c) => `.${c}`).join(',');

/**
 * Plays each home page element's entrance once, when it is scrolled to.
 * Only elements still below the screen are hidden first, so without
 * JavaScript, or with reduced motion, everything simply shows.
 */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>(targets)].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    waiting.forEach((el) => { el.dataset.wait = ''; });

    const observer = new IntersectionObserver((entries) => {
      // Neighbours that arrive together follow one another
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.setProperty('--d', `${Math.min(i, 6) * 80}ms`);
        delete el.dataset.wait;
        el.dataset.seen = '';
        observer.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    waiting.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      waiting.forEach((el) => { delete el.dataset.wait; });
    };
  }, []);

  return null;
}
