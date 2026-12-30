import Link from 'next/link';
import ToigLogo from '@/components/site/ToigLogo';
import { agencies } from '@/data/agencies';

const site = [
  { label: 'About us', href: '/#about' },
  { label: 'How we choose projects', href: '/projects#approach' },
  { label: 'Community infrastructure', href: '/infrastructure/community' },
  { label: 'Data infrastructure', href: '/infrastructure/data' },
  { label: 'Projects', href: '/projects' },
  { label: 'Directors', href: '/members' },
  { label: 'Work with us', href: '/work-with-us' },
];

const linkClass = 'inline-block py-1.5 hover:text-white hover:underline hover:underline-offset-4';

export default function Footer() {
  return (
    <footer id='contact' className='overflow-clip bg-black text-[15px] text-on-dark'>
      <div className='wrap grid gap-10 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-4'>
        <div>
          <ToigLogo variant='flare' alt='TOIG' className='w-[150px]' />
          <p className='relative mt-6 max-w-[30ch] leading-relaxed'>The O’Gad Impact Group. Building the infrastructure African businesses run on.</p>
          <p className='mt-3 font-bold text-white'>Rethink it.</p>
        </div>
        <nav aria-label='Site'>
          <h2 className='mb-3 font-bold text-white'>Site</h2>
          <ul>{site.map((l) => <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label='Agencies'>
          <h2 className='mb-3 font-bold text-white'>Agencies</h2>
          <ul>{agencies.map((a) => <li key={a.slug}><Link href={`/agencies/${a.slug}`} className={linkClass}>{a.name}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className='mb-3 font-bold text-white'>Contact us</h2>
          <address className='flex flex-col items-start not-italic'>
            <span className='py-1.5'>Nakuru, Kenya</span>
            <a href='mailto:ogadimpactgroup@gmail.com' className={linkClass}>ogadimpactgroup@gmail.com</a>
            <a href='tel:+254113569079' className={linkClass}>+254 113 569 079</a>
          </address>
        </div>
      </div>
      <div className='wrap'>
        <p className='border-t border-white/20 pb-8 pt-6 text-[13px] text-on-dark'>© {new Date().getFullYear()} The O’Gad Impact Group. All rights reserved.</p>
      </div>
    </footer>
  );
}
