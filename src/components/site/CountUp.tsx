'use client';

import { useEffect, useRef } from 'react';

/** Counts up to a figure such as "30,000+" the first time it is scrolled to. The page itself always holds the real figure. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^([\d,]+)(.*)$/);
    if (!el || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = Number(match[1].replace(/,/g, ''));
    if (target < 10) return;

    let frame = 0;
    let finish: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(target * (1 - (1 - t) ** 4)).toLocaleString('en-US') + match[2];
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      // Browsers stop drawing frames in background tabs; land on the real figure regardless
      finish = setTimeout(() => { cancelAnimationFrame(frame); el.textContent = value; }, 1600);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); clearTimeout(finish); el.textContent = value; };
  }, [value]);

  return (
    <>
      <span className='sr-only'>{value}</span>
      <span ref={ref} aria-hidden='true' className='tabular-nums'>{value}</span>
    </>
  );
}
