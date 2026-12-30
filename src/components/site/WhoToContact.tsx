import Link from 'next/link';
import { getAgency } from '@/data/agencies';
import { getMember } from '@/data/members';
import BookCall from './BookCall';
import Photo from './Photo';

export interface Contact {
  /** Slug in src/data/members.ts; the person needs an agency, whose calendar the button opens */
  slug: string;
  /** Each finishes the sentence "Talk to them if you…" */
  when: string[];
}

/** Tells visitors which director to contact, and for what. Link to it with #who-to-talk-to. */
export default function WhoToContact({ lead, contacts }: { lead: string; contacts: Contact[] }) {
  return (
    <section id='who-to-talk-to' className='tone-build tone-fill'>
      <div className='wrap section'>
        <h2 className='h2'>Who to talk to</h2>
        <p className='lead mt-4 max-w-[680px]'>{lead}</p>
        <ul className={`mt-10 grid gap-5 ${contacts.length > 2 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
          {contacts.map(({ slug, when }) => {
            const person = getMember(slug)!;
            const agency = getAgency(person.agencySlug!)!;
            const first = person.name.split(' ')[0];
            return (
              <li key={slug} className='flex flex-col items-start rounded-3xl bg-white p-6 text-ink md:p-8'>
                <div className='flex items-center gap-5'>
                  <Photo photo={{ src: person.photo, alt: '', position: 'center top' }} className='aspect-[4/5] w-24 shrink-0 rounded-2xl' sizes='96px' />
                  <div>
                    <h3 className='h3'>{person.name}</h3>
                    <p className='mt-1 text-[16px] leading-snug text-muted'>{person.role}, {agency.name}</p>
                  </div>
                </div>
                <p className='mt-7 text-[17px] font-bold'>Talk to {first} if you:</p>
                <ul className='mb-7 mt-2 list-disc space-y-1.5 pl-5 text-[17px] leading-relaxed text-body marker:text-brand'>
                  {when.map((w) => <li key={w}>{w}</li>)}
                </ul>
                <div className='mt-auto flex flex-wrap items-center gap-x-5 gap-y-2'>
                  <BookCall service={agency.slug} calendlyUrl={agency.calendlyUrl}>Book a call with {first}</BookCall>
                  <Link href={`/members/${person.slug}`} className='text-link py-2'>View profile</Link>
                </div>
              </li>
            );
          })}
        </ul>
        <p className='mt-8 text-[17px]'>
          Not sure who to ask? <a href='mailto:ogadimpactgroup@gmail.com' className='font-bold underline underline-offset-4'>Email us</a> and we’ll point you to the right person.
        </p>
      </div>
    </section>
  );
}
