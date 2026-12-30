'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// What moves. Something inside a part that already moves is left alone, so a card arrives as one piece.
const PARTS = 'h2, p, li, dl > *, address, figcaption, form, .photo, .btn, .text-link, .grid > *';
// These have motion of their own
const OWN_MOTION = '.arrive, [data-say], [id^="director-"]';

/** Where each line of text starts and ends */
function lines(el: Element) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const words = el.querySelectorAll('.word > span');
  const rects = words.length ? [...words].map((w) => w.getBoundingClientRect()) : [...range.getClientRects()];
  return rects.reduce((all, { left, right }) => {
    // A word further left than the last one starts a new line
    const line = all.at(-1);
    if (line && left >= line[1] - 4) line[1] = right;
    else all.push([left, right]);
    return all;
  }, [] as [number, number][]);
}

/**
 * Puts each word of a heading in a slot of its own to rise out of. Returns how to put the original text back,
 * so React finds its own text where it left it.
 */
function splitWords(el: Element) {
  const original = [...el.childNodes];
  if (original.some((n) => n.nodeType !== Node.TEXT_NODE)) return;
  const before = lines(el);
  const words = (el.textContent ?? '').trim().split(/\s+/);
  el.replaceChildren(...words.flatMap((word, i) => {
    const slot = document.createElement('span');
    const inner = document.createElement('span');
    slot.className = 'word';
    slot.style.setProperty('--word', String(i));
    inner.textContent = word;
    slot.append(inner);
    return i ? [' ', slot] : [slot];
  }));
  const undo = () => el.replaceChildren(...original);
  // If the slots make the lines break elsewhere, the heading would jump at the end: it rises in one piece instead
  const after = lines(el);
  if (before.length === after.length && before.every(([, right], i) => Math.abs(right - after[i][1]) < 6)) return undo;
  undo();
}

/**
 * Brings each part of a page in, once, as it is scrolled to. The looks are in globals.css under [data-reveal].
 * Only parts still below the screen are hidden, and only once this has loaded, so nothing is lost without it.
 */
export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (/^\/(admin|auth)/.test(pathname) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const waiting = new Set<Element>();
    const restore = new Map<Element, () => void>();
    const show = (el: Element) => {
      restore.get(el)?.();
      restore.delete(el);
      el.removeAttribute('data-reveal');
      waiting.delete(el);
    };

    const observer = new IntersectionObserver((entries) => {
      let turn = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (isIntersecting) {
          observer.unobserve(target);
          if (target.matches('h2')) {
            const undo = splitWords(target);
            if (undo) restore.set(target, undo);
          }
          (target as HTMLElement).style.setProperty('--turn', String(Math.min(turn++, 5)));
          target.setAttribute('data-reveal', 'in');
        } else if (boundingClientRect.bottom < 0) {
          // Jumped past, by a link or the End key
          observer.unobserve(target);
          show(target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px' });

    const done = (e: AnimationEvent) => {
      if (!(e.target instanceof Element)) return;
      // A heading is done when its last word is
      const word = e.target.closest('.word');
      const el = word && !word.nextSibling ? word.parentElement : e.target;
      if (el?.getAttribute('data-reveal') === 'in') show(el);
    };
    document.addEventListener('animationend', done);

    // Wait a frame, so a new page has been put at its starting position
    const frame = requestAnimationFrame(() => {
      for (const el of document.querySelectorAll(`main :is(${PARTS})`)) {
        if (el.closest(OWN_MOTION) || el.querySelector('[data-say]') || el.parentElement?.closest('[data-reveal]')) continue;
        // A column holding a heading or a list: its contents arrive one by one instead
        if (!el.matches('li, a') && el.querySelector('h2, li, dl')) continue;
        // A photo with a caption: the photo opens, then the caption follows
        if (el.matches('figure')) continue;
        // On screen already, or further along a row that is swiped sideways
        const { top, left } = el.getBoundingClientRect();
        if (top < window.innerHeight || left >= window.innerWidth) continue;
        el.setAttribute('data-reveal', 'wait');
        waiting.add(el);
        observer.observe(el);
      }
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('animationend', done);
      waiting.forEach(show);
    };
  }, [pathname]);

  return null;
}
