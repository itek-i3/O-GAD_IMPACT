'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AgencyLogo from '@/components/site/AgencyLogo';

export type AgencyItem = { slug: string; name: string; category: string };

/** The Agencies item in the menu. Opens a panel on wide screens and unfolds in place inside the phone menu. */
export default function AgencyMenu({ agencies, pathname, className, onNavigate, inline = false }: { agencies: AgencyItem[]; pathname: string; className: string; onNavigate: () => void; inline?: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = inline ? 'agency-menu-phone' : 'agency-menu';
  const active = pathname.startsWith('/agencies/');

  useEffect(() => {
    if (!open || inline) return;
    const outside = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open, inline]);

  const choose = () => { setOpen(false); onNavigate(); };

  return (
    <div
      ref={box}
      className={inline ? '' : 'relative'}
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); button.current?.focus(); } }}
      onBlur={(e) => { if (!inline && e.relatedTarget && !box.current?.contains(e.relatedTarget)) setOpen(false); }}
    >
      <button ref={button} type='button' onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id} className={`${className} flex cursor-pointer items-center gap-1.5 ${inline ? 'w-full justify-between' : ''} ${active ? 'font-bold underline underline-offset-8' : ''}`}>
        Agencies
        <svg aria-hidden='true' viewBox='0 0 12 8' className={`w-3 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}><path d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' /></svg>
      </button>
      <div id={id} hidden={!open} className={inline ? 'drop pb-3' : 'drop absolute right-0 top-full mt-3 w-[380px] rounded-2xl bg-white p-3 text-ink shadow-[0_18px_50px_rgba(0,0,0,0.3)]'}>
        <ul>
          {agencies.map((a) => (
            <li key={a.slug}>
              <Link href={`/agencies/${a.slug}`} onClick={choose} aria-current={pathname === `/agencies/${a.slug}` ? 'page' : undefined} className={`group flex items-center gap-3 rounded-lg px-3 py-2 ${inline ? 'hover:bg-white/10' : 'hover:bg-mist aria-[current=page]:bg-mist'}`}>
                <AgencyLogo slug={a.slug} className='w-[60px] rounded-md' sizes='60px' />
                <span>
                  <span className='block text-[16px] font-bold leading-snug group-hover:underline group-hover:underline-offset-4'>{a.name}</span>
                  <span className={`block text-[14px] leading-snug ${inline ? 'text-on-dark' : 'text-muted'}`}>{a.category}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
