'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import type { User } from '@supabase/supabase-js';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { checkIsAdmin } from '@/lib/checkAdmin';
import AgencyMenu, { type AgencyItem } from '@/components/site/AgencyMenu';
import ToigLogo from '@/components/site/ToigLogo';

const links = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About us' },
  { href: '/#infrastructure', label: 'What we build' },
  { href: '/projects', label: 'Projects' },
];

const onScroll = (notify: () => void) => {
  window.addEventListener('scroll', notify, { passive: true });
  return () => window.removeEventListener('scroll', notify);
};

export default function Navbar({ agencies }: { agencies: AgencyItem[] }) {
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 8, () => false);
  const pathname = usePathname() || '';
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const check = async (user: User | null) => setIsAdmin(user ? await checkIsAdmin(user.id) : false);
    supabase.auth.getUser().then(({ data }) => check(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => { check(session?.user ?? null); });
    return () => listener.subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setIsAdmin(false);
    setIsOpen(false);
    router.push('/');
    router.refresh();
  };

  const close = () => setIsOpen(false);
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' as const : undefined);
  const linkClass = 'py-3 text-[15px] font-medium text-white hover:underline hover:underline-offset-8 aria-[current=page]:font-bold aria-[current=page]:underline aria-[current=page]:underline-offset-8';

  const items = (inline: boolean) => (
    <>
      {links.map((l) => (
        <Link key={l.href} href={l.href} onClick={close} aria-current={current(l.href)} className={linkClass}>{l.label}</Link>
      ))}
      <AgencyMenu agencies={agencies} pathname={pathname} className={linkClass} onNavigate={close} inline={inline} />
      <Link href='/members' onClick={close} aria-current={current('/members')} className={linkClass}>Directors</Link>
      {isAdmin && (
        <>
          <Link href='/admin/dashboard' onClick={close} aria-current={current('/admin/dashboard')} className={linkClass}>Admin portal</Link>
          <button type='button' onClick={signOut} className={`${linkClass} cursor-pointer text-left`}>Sign out</button>
        </>
      )}
      <Link href='/work-with-us' onClick={close} aria-current={current('/work-with-us')} className={`btn mt-3 lg:mt-0 lg:min-h-11 ${scrolled && !inline ? 'btn-white' : 'btn-brand'}`}>Work with us</Link>
    </>
  );

  return (
    // Stays at the top and turns to blue glass once the page moves. On the home page it starts clear, over the opening photo.
    <header className={`site-nav sticky top-0 z-50 w-full text-white transition-[background-color] duration-300 ${pathname === '/' ? '-mb-[88px]' : ''} ${scrolled ? 'glass' : pathname === '/' ? '' : 'bg-black'} ${isOpen ? 'max-lg:!bg-black' : ''}`}>
      <div className='wrap flex h-[88px] items-center justify-between gap-6'>
        <Link href='/' onClick={close} className='block shrink-0 py-2'>
          <ToigLogo variant='bar' alt='TOIG, The O’Gad Impact Group: home' className='w-[116px]' />
        </Link>
        <nav aria-label='Main' className='hidden items-center gap-5 lg:flex xl:gap-7'>{items(false)}</nav>
        <button type='button' onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls='mobile-menu' className='min-h-11 cursor-pointer rounded-full border border-white/60 px-5 text-[15px] font-semibold lg:hidden'>
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
      {isOpen && <nav id='mobile-menu' aria-label='Main' className='drop wrap flex max-h-[calc(100dvh-88px)] flex-col overflow-y-auto overscroll-contain border-t border-white/20 pb-6 pt-3 lg:hidden'>{items(true)}</nav>}
    </header>
  );
}
