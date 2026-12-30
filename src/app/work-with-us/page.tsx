import type { Metadata } from 'next';
import Link from 'next/link';
import BookCall from '@/components/site/BookCall';
import PageHero from '@/components/site/PageHero';
import Photo from '@/components/site/Photo';
import ContactSection from '@/components/components/contact';
import { getAgency } from '@/data/agencies';
import { getMember } from '@/data/members';

export const metadata: Metadata = {
  title: 'Work with us | The O’Gad Impact Group',
  description: 'Fund, propose or supply a TOIG project, or bring TOIG to your town. Book a call with the director who leads it.',
};

const ways = [
  { title: 'Invest in infrastructure', text: 'Fund irrigation, energy, cold storage, workspaces or data systems, or co-invest with other partners.', people: ['maxwell-gad', 'nelly-waiganjo'] },
  { title: 'Propose a project', text: 'Have a farm, business, town or institution that needs infrastructure? Bring us the problem and we’ll scope it with you.', people: ['samuel-obukosia'] },
  { title: 'Supply equipment or services', text: 'Solar, pumps, cold rooms, building, logistics or other services for TOIG projects.', people: ['samuel-obukosia'] },
  { title: 'Bring TOIG to a new town', text: 'Expand decentralisation to your town or county with an Impact360 Roadshow and Locals, then community infrastructure.', people: ['collins-aroni'] },
];

export default async function WorkWithUsPage({ searchParams }: { searchParams: Promise<{ interest?: string | string[] }> }) {
  const { interest } = await searchParams;
  return (
    <main>
      <PageHero layout='text' title='Fund it, propose it, supply it, or bring it to your town' lead='Choose what you’d like to do and book a call directly with the director who leads it.' />

      <div className='wrap section grid gap-x-14 gap-y-14 md:grid-cols-2'>
        {ways.map((w) => (
          <section key={w.title} className='border-t-2 border-ink pt-6'>
            <h2 className='text-[clamp(25px,2.6vw,32px)] font-extrabold leading-tight tracking-[-0.025em]'>{w.title}</h2>
            <p className='mt-3 text-[17px] leading-relaxed text-body'>{w.text}</p>
            {w.people.map((slug) => {
              const m = getMember(slug)!;
              const agency = m.agencySlug ? getAgency(m.agencySlug) : undefined;
              return (
                <div key={slug} className='mt-7 flex gap-5'>
                  <Photo photo={{ src: m.photo, alt: '', position: 'center top' }} className='aspect-[4/5] w-24 shrink-0 self-start rounded-xl' sizes='96px' />
                  <div>
                    <p className='text-[18px] font-bold'>{m.name}</p>
                    <p className='text-[15px] text-muted'>{m.role}, {m.team}</p>
                    <div className='mt-3 flex flex-wrap items-center gap-x-5 gap-y-1'>
                      {agency && <BookCall service={agency.slug} calendlyUrl={agency.calendlyUrl}>Book a call</BookCall>}
                      <Link href={`/members/${m.slug}`} className='text-link py-2'>View profile</Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        ))}
      </div>

      <ContactSection initialInterest={typeof interest === 'string' ? interest : undefined} />
    </main>
  );
}
