import Image from 'next/image';
import Link from 'next/link';
import { stages, type Agency } from '@/data/agencies';
import { members } from '@/data/members';
import type { PhotoData } from '@/data/photos';
import AgencyLogo from '../AgencyLogo';
import BookCall from '../BookCall';
import Photo from '../Photo';

// The parts every agency page has in common. Everything else is laid out per agency.

export const directorOf = (agency: Agency) => members.find((m) => m.agencySlug === agency.slug);

/** The agency's logo, with its name as the page title */
export function Lockup({ agency }: { agency: Agency }) {
  return (
    <div className='flex flex-col items-start gap-5'>
      <AgencyLogo slug={agency.slug} className='w-[96px] rounded-xl' sizes='96px' />
      <div>
        <h1 className='text-[clamp(48px,7.4vw,96px)] font-extrabold leading-[0.95] tracking-[-0.05em]'>{agency.name}</h1>
        <p className='mt-4 text-[17px] font-semibold text-on-dark'>{agency.category}</p>
      </div>
    </div>
  );
}

/** The booking button, with the person you would be talking to */
export function BookRow({ agency, button = 'btn-white' }: { agency: Agency; button?: string }) {
  const director = directorOf(agency);
  return (
    <div className='flex flex-wrap items-center gap-x-7 gap-y-5'>
      <BookCall service={agency.slug} calendlyUrl={agency.calendlyUrl} className={`btn ${button}`}>{director ? `Book a call with ${director.firstName}` : 'Book a call'}</BookCall>
      {director && (
        <Link href={`/members/${director.slug}`} className='group flex items-center gap-3'>
          <Image src={director.photo} alt='' width={96} height={96} sizes='48px' className='size-12 rounded-full object-cover object-top' />
          <span className='text-[15px] leading-snug'><span className='block'>Led by</span><span className='block font-bold group-hover:underline group-hover:underline-offset-4'>{director.name}</span></span>
        </Link>
      )}
    </div>
  );
}

/** The end of every agency page: one line, and the person to book with */
export function Closing({ agency, text, photo }: { agency: Agency; text: string; photo: PhotoData }) {
  const director = directorOf(agency);
  return (
    <section className='relative isolate overflow-clip bg-black text-white'>
      <Photo photo={photo} className='!absolute inset-0 -z-20' sizes='100vw' />
      <div aria-hidden='true' className='absolute inset-0 -z-10 bg-black/75' />
      <div className='wrap flex flex-col items-center py-24 text-center md:py-32'>
        <h2 className='h2 max-w-[760px]'>{text}</h2>
        {director && <p className='lead mt-5'>Talk to {director.name}, {director.role}.</p>}
        <div className='mt-8 flex flex-wrap justify-center gap-3'>
          <BookCall service={agency.slug} calendlyUrl={agency.calendlyUrl} className='btn btn-white'>{director ? `Book a call with ${director.firstName}` : 'Book a call'}</BookCall>
          {director && <Link href={`/members/${director.slug}`} className='btn border border-white/70 text-white hover:bg-white/15'>View profile</Link>}
        </div>
      </div>
    </section>
  );
}

export function OtherAgencies({ agency }: { agency: Agency }) {
  const others = stages.flatMap((s) => s.agencies.map((a) => ({ ...a, stage: s.title }))).filter((a) => a.slug !== agency.slug);
  return (
    <section>
      <div className='wrap py-14 md:py-20'>
        <h2 className='h3'>The other agencies in the group</h2>
        <ul className='mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4'>
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={`/agencies/${a.slug}`} className='group flex items-center gap-4'>
                <AgencyLogo slug={a.slug} className='w-[90px] rounded-lg' sizes='90px' />
                <span><span className='block text-[18px] font-bold text-accent group-hover:underline group-hover:underline-offset-4'>{a.name}</span><span className='mt-0.5 block text-[15px] leading-snug text-muted'>{a.stage}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
