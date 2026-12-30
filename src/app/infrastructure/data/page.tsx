import type { Metadata } from 'next';
import Link from 'next/link';
import ScrollText from '@/components/site/ScrollText';
import Photo from '@/components/site/Photo';
import PageHero from '@/components/site/PageHero';
import WhoToContact, { type Contact } from '@/components/site/WhoToContact';
import { photos } from '@/data/photos';
import { irrigation } from '@/data/project';

export const metadata: Metadata = {
  title: 'Data infrastructure | The O’Gad Impact Group',
  description: 'How TOIG and iTek map a town before building in it.',
};

const systems = [
  ['Economic mapping', 'What the town produces, where value is lost, and which gaps matter most, scored on urgency, frequency, payability and market size.'],
  ['Business registry', 'Profiles of local businesses, with their consent: sector, size, needs and growth, so the right support reaches the right business.'],
  ['Asset records', 'Mobile payments, usage, income and uptime for every asset we build, so each one is run transparently and maintained on time.'],
  ['Market access', 'Tools that link local producers to buyers in other towns, and a track record that helps businesses reach credit and partners.'],
];

const process = [
  ['Collect', 'Surveys, Impact360 conversations and asset payments.'],
  ['Verify', 'Checked on the ground by local teams.'],
  ['Analyse', 'iTek turns it into maps, scores and reports.'],
  ['Decide', 'What to build, where, and for whom.'],
  ['Share back', 'Results reported openly to the community.'],
];

const serves = [
  ['Communities', 'see their own numbers and how their assets perform.'],
  ['Businesses', 'build a track record that opens credit, buyers and partners.'],
  ['Partners and funders', 'get transparent, verified impact reporting.'],
  ['TOIG', 'decides where to build next, on evidence.'],
];

const principles = [
  ['Consent first', 'No business is profiled or published without its agreement.'],
  ['Communities own their data', 'A town’s data serves that town first.'],
  ['Private and secure', 'Personal and financial details are protected and never sold.'],
  ['Open reporting', 'Asset results are shared openly, in plain numbers.'],
];

const contacts: Contact[] = [
  { slug: 'ephrem-orodi', when: ['want to map a town or build a business registry', 'need help reporting on impact', 'want to know how the data is collected and used'] },
  { slug: 'maxwell-gad', when: ['want to fund data systems for a town', 'want to co-invest with other partners'] },
];

export default function DataPage() {
  return (
    <main>
      <PageHero layout='split' tone='build' photo={photos.qrScan} eyebrow='Data infrastructure' title='We map a town before we build in it' lead='Data tells us what a town produces, where it loses value, which businesses need what, and how every asset performs once it’s built. Built and run by iTek.'>
        <a href='#who-to-talk-to' className='btn btn-white'>Who to talk to</a>
      </PageHero>

      <section>
        <div className='wrap section grid items-center gap-10 lg:grid-cols-[1fr_420px] lg:gap-20'>
          <div>
            <h2 className='h2'>Most local businesses are invisible</h2>
            <p className='lead mt-6 text-body'><ScrollText>They trade every day, but without records, lenders can’t assess them, buyers can’t find them and funders can’t see their impact. Infrastructure built on guesswork ends up in the wrong place. Data changes both: businesses become visible, and every shilling we invest goes where the need is proven.</ScrollText></p>
          </div>
          <Photo photo={photos.listening} className='aspect-[3/2] rounded-3xl lg:aspect-[4/3]' sizes='(min-width: 1024px) 420px, 100vw' />
        </div>
      </section>

      <section className='bg-mist'>
        <div className='wrap section'>
          <h2 className='h2'>Four data systems for every town</h2>
          <ul className='mt-10 grid gap-5 md:grid-cols-2'>
            {systems.map(([name, text]) => (
              <li key={name} className='rounded-3xl bg-white p-7 md:p-9'><h3 className='h3'>{name}</h3><p className='mt-3 text-[17px] leading-relaxed text-body'>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className='bg-black text-white'>
        <div className='wrap section'>
          <h2 className='h2'>From a conversation to a decision</h2>
          <ol className='mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6'>
            {process.map(([name, text], i) => (
              <li key={name} className='border-t border-white/40 pt-4'><h3 className='text-[20px] font-bold'>{i + 1}. {name}</h3><p className='mt-2 text-[16px] leading-relaxed text-on-dark'>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className='wrap pt-[72px] md:pt-[104px]'>
          <div className='grid gap-10 rounded-3xl bg-mist p-7 md:p-12 lg:grid-cols-2 lg:gap-16'>
            <div>
              <h2 className='h2'>Starting with one farm</h2>
              <p className='lead mt-5 text-body'>We’re putting irrigation on a sugarcane farm. Six months after handover, we’ll publish what changed.</p>
              <Link href={irrigation.href} className='text-link mt-4 inline-block py-2'>See the farm project</Link>
            </div>
            <ul className='border-b border-line'>
              {irrigation.measures.map(([name, what]) => <li key={name} className='border-t border-line py-5'><p className='text-[19px] font-bold'>{name}</p><p className='mt-1 text-[17px] text-body'>{what}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className='wrap section grid gap-14 lg:grid-cols-2 lg:gap-20'>
          <div>
            <h2 className='h2'>Data that works for everyone</h2>
            <ul className='mt-8 border-b border-line'>{serves.map(([who, text]) => <li key={who} className='border-t border-line py-5 text-[18px] leading-normal text-body'><b className='text-ink'>{who}</b> {text}</li>)}</ul>
          </div>
          <div>
            <h2 className='h2'>Our data principles</h2>
            <dl className='mt-8 border-b border-line'>{principles.map(([name, text]) => <div key={name} className='border-t border-line py-5'><dt className='text-[18px] font-bold'>{name}</dt><dd className='mt-1 text-[17px] text-body'>{text}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <WhoToContact lead='iTek builds and runs our data systems. Pick the reason that fits you and book a call with that person.' contacts={contacts} />
    </main>
  );
}
