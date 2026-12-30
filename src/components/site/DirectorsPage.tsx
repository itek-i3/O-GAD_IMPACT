'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { directors, type Director } from '@/data/directors';

// Text sizes match the home page (see .h1, .h2 and .lead in globals.css)
const ACCENT = '#306CEC';

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

function DirectorRow({
  member,
  index,
  sectionRef,
}: {
  member: Director;
  index: number;
  sectionRef: (el: HTMLElement | null) => void;
}) {
  const isEven = index % 2 === 0;
  const [inViewRef, inView] = useInView<HTMLDivElement>();

  return (
    <section
      id={`director-${member.slug}`}
      data-slug={member.slug}
      ref={sectionRef}
      className='scroll-mt-10'
      style={{ backgroundColor: isEven ? 'var(--color-white)' : 'var(--color-mist)' }}
    >
      <div className='wrap py-14 md:py-16'>
        <div
          ref={inViewRef}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >

          {/* Photo */}
          <div className={`relative ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
            <div className='relative max-w-[300px] mx-auto lg:mx-0'>
              <div
                className='absolute rounded-3xl bg-brand'
                style={{ inset: 0, transform: 'translate(18px, 18px)' }}
              />
              <Link href={`/members/${member.slug}`} className='group block relative'>
                <div className='relative overflow-hidden rounded-3xl' style={{ aspectRatio: '4 / 5' }}>
                  <div className='absolute inset-0 transition-transform duration-700 group-hover:scale-105'>
                    <img
                      src={member.photo}
                      alt={member.name}
                      className='absolute inset-0 w-full h-full object-cover'
                      style={{ objectPosition: member.objectPosition || 'center' }}
                    />
                  </div>
                  <div className='absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl' />
                </div>
              </Link>
            </div>
          </div>

          {/* Content */}
          <div className={`relative ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
            <div className='relative z-10'>
              <p className='mb-3 text-[16px] font-bold text-accent'>{member.agency ?? 'TOIG Leadership'}</p>

              <h2 className='h2 mb-2'>
                {member.name}
              </h2>
              <p className='text-[16px] text-muted mb-6'>
                {member.role}
              </p>

              <p className='text-[17px] text-body leading-relaxed mb-7 max-w-lg'>
                {member.description}
              </p>

              <ul className='mb-6 grid max-w-lg list-disc gap-x-8 gap-y-2 pl-5 text-[16px] font-medium leading-snug text-ink marker:text-accent sm:grid-cols-2'>
                {member.expertise.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>

              <Link
                href={`/members/${member.slug}`}
                className='inline-flex items-center gap-2.5 text-[16px] font-semibold text-accent transition-all hover:gap-3.5'
              >
                View Full Profile
                <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='currentColor' className='w-4 h-4'>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3' />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DirectorsPage() {
  const sectionsRef = useRef<Array<HTMLElement | null>>([]);
  const listStartRef = useRef<HTMLDivElement | null>(null);
  const [activeSlug, setActiveSlug] = useState(directors[0].slug);
  const [inList, setInList] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slug = entry.target.getAttribute('data-slug');
            if (slug) setActiveSlug(slug);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sectionsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = listStartRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInList(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToMember = (slug: string) => {
    document.getElementById(`director-${slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className='min-h-screen bg-white'>

      {/* Heading */}
      <div className='wrap pt-10 md:pt-16'>
        <h1 className='h1'>
          Meet the Directors
        </h1>
        <p className='mt-3 text-[19px] md:text-[21px] leading-relaxed text-body max-w-xl'>
          The people running TOIG&apos;s agencies day to day, each one leading a different piece of the group.
        </p>
      </div>

      {/* Side rail — scroll-spy jump nav, sits in the page margin so it never overlaps content */}
      <div
        className={`fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden min-[1440px]:flex flex-col items-center gap-3 py-4 px-2.5 rounded-full bg-white/90 backdrop-blur-md border border-line shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-opacity duration-500 ${
          inList ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {directors.map((m) => {
          const isActive = activeSlug === m.slug;
          return (
            <button
              key={m.slug}
              onClick={() => scrollToMember(m.slug)}
              aria-label={`Jump to ${m.name}`}
              aria-current={isActive}
              className='group relative'
            >
              <span
                className='block rounded-full overflow-hidden transition-all duration-300'
                style={{
                  width: isActive ? 40 : 30,
                  height: isActive ? 40 : 30,
                  border: `2px solid ${isActive ? ACCENT : 'transparent'}`,
                  opacity: isActive ? 1 : 0.55,
                }}
              >
                <img
                  src={m.photo}
                  alt=''
                  className='w-full h-full object-cover'
                  style={{ objectPosition: m.objectPosition || 'center', filter: 'grayscale(1)' }}
                />
              </span>
              <span
                className='absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-md px-2.5 py-1.5 text-[14px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none'
                style={{ backgroundColor: '#000' }}
              >
                {m.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Director rows */}
      <div className='relative'>
        <div ref={listStartRef} />

        {directors.map((member, idx) => (
          <DirectorRow
            key={member.slug}
            member={member}
            index={idx}
            sectionRef={(el) => {
              sectionsRef.current[idx] = el;
            }}
          />
        ))}
      </div>
    </main>
  );
}
