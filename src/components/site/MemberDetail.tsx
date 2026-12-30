import Link from 'next/link';
import { getAgency } from '@/data/agencies';
import { directors, type Director } from '@/data/directors';
import BookCall from './BookCall';
import Photo from './Photo';

const button = 'inline-flex min-h-[54px] cursor-pointer items-center justify-center rounded-full bg-brand px-8 py-3 text-[17px] font-bold text-white transition-colors hover:bg-black';
const link = 'py-2 text-[16px] font-semibold text-accent hover:underline hover:underline-offset-4';

/** A director's profile, in the style of the directors list. */
export default function MemberDetail({ member }: { member: Director }) {
  const agency = member.agencySlug ? getAgency(member.agencySlug) : undefined;
  const team = member.agency === 'TOIG' ? 'TOIG' : agency?.name;
  const firstName = member.name.split(' ')[0];
  // Some bios open with the sentence already shown at the top
  const [opening, ...story] = (member.bio ?? []).filter((p) => p !== member.description);
  const next = directors[(directors.findIndex((d) => d.slug === member.slug) + 1) % directors.length];

  return (
    <main className='bg-white'>
      <section className='bg-mist'>
        <div className='wrap grid items-center gap-12 pb-16 pt-10 md:grid-cols-[280px_1fr] md:py-20 lg:grid-cols-[330px_1fr] lg:gap-24'>
          <div className='relative mr-4 max-w-[330px] md:mr-0'>
            <div aria-hidden='true' className='absolute inset-0 translate-x-[18px] translate-y-[18px] rounded-3xl bg-brand' />
            <Photo photo={{ src: member.photo, alt: member.name, position: 'center top' }} priority className='aspect-[4/5] rounded-3xl' sizes='330px' />
          </div>
          <div className='arrive'>
            <h1 className='text-[clamp(44px,6vw,76px)] font-extrabold leading-[0.98] tracking-[-0.045em]'>{member.name}</h1>
            <p className='mt-5 text-[19px] font-bold text-ink md:text-[21px]'>{member.role}{team ? `, ${team}` : ''}</p>
            <p className='mt-1 text-[17px] text-accent'>{member.title}</p>
            <p className='mt-6 max-w-[600px] text-[17px] leading-relaxed text-body'>{member.description}</p>
            <div className='mt-8 flex flex-wrap items-center gap-x-7 gap-y-3'>
              {agency
                ? <BookCall service={agency.slug} calendlyUrl={member.calendlyUrl ?? agency.calendlyUrl} className={button}>Book a session with {firstName}</BookCall>
                : <Link href='/work-with-us#get-in-touch' className={button}>Get in touch</Link>}
              {agency && <Link href={`/agencies/${agency.slug}`} className={link}>View {agency.name}</Link>}
            </div>
          </div>
        </div>
      </section>

      <section className='wrap grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_320px] lg:gap-24'>
        <div>
          <h2 className='h2'>About {firstName}</h2>
          <p className='mt-6 text-[21px] font-medium leading-[1.5] text-ink md:text-[24px]'>{opening}</p>
          <div className='mt-6 space-y-5 text-[17px] leading-[1.7] text-body'>{story.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <div className='self-start lg:sticky lg:top-32'>
          <h2 className='h3'>Specializes in</h2>
          <ul className='mt-5 border-t-2 border-brand text-[17px] font-medium text-ink'>
            {member.expertise.map((e) => <li key={e} className='border-b border-line py-4 leading-snug'>{e}</li>)}
          </ul>
        </div>
      </section>

      {member.steps && (
        <section className='bg-mist'>
          <div className='wrap py-16 md:py-24'>
            <h2 className='h2'>How {firstName} works</h2>
            <ol className='mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4'>
              {member.steps.map((step, i) => (
                <li key={step.num}>
                  <span className='flex size-11 items-center justify-center rounded-full bg-brand text-[17px] font-bold text-white'>{i + 1}</span>
                  <h3 className='mt-5 text-[21px] font-bold leading-snug text-ink'>{step.title}</h3>
                  <p className='mt-1.5 text-[16px] leading-relaxed text-body'>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <nav aria-label='More directors' className='border-t border-line'>
        <div className='wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 '>
          <Link href={`/members/${next.slug}`} className='group flex items-center gap-5'>
            <Photo photo={{ src: next.photo, alt: '', position: 'center top' }} className='size-[76px] shrink-0 rounded-full' sizes='76px' />
            <span>
              <span className='block text-[15px] text-body'>Next director</span>
              <span className='block text-[24px] font-bold leading-tight text-ink group-hover:underline group-hover:underline-offset-4'>{next.name}</span>
            </span>
          </Link>
          <Link href='/members' className={link}>All directors</Link>
        </div>
      </nav>
    </main>
  );
}
