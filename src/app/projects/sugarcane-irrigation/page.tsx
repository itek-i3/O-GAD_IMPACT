import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/site/Photo';
import PageHero from '@/components/site/PageHero';
import CallToAction from '@/components/site/CallToAction';
import { photos } from '@/data/photos';
import { irrigation } from '@/data/project';

export const metadata: Metadata = {
  title: `${irrigation.title} | The O’Gad Impact Group`,
  description: irrigation.summary,
};

// Add town, start date, acreage, pump type and capacity here once they are confirmed
const facts = [
  ['Client', 'Alice S., sugarcane farmer'],
  ['Stage', 'Installation in progress'],
  ['Model', 'Client project'],
  ['Built by', 'i3 Launchpad with ACR'],
];

const team = [
  { name: 'i3 Launchpad', href: '/agencies/i3-launchpad', text: 'Design and installation, with ACR' },
  { name: 'i3 Studios', href: '/agencies/i3-studios', text: 'Photos and story' },
];

const parts = [
  ['Store it', 'A reservoir dug on the farm captures and holds water.'],
  ['Move it', 'A pump lifts the water out of the reservoir.'],
  ['Spread it', 'Irrigation lines carry it across the sugarcane.'],
  ['Keep it running', 'Training on how to run and maintain the system.'],
];

const text = 'text-[18px] leading-[1.7] text-body';

export default function IrrigationPage() {
  return (
    <main>
      <PageHero
        layout='over'
        photo={photos.reservoirGroup}
        eyebrow={<><Link href='/projects' className='underline underline-offset-4 hover:text-white'>Projects</Link> / {irrigation.tags}</>}
        title={irrigation.title}
        lead='Bringing reliable water to a sugarcane farm, so growth no longer waits on the rains.'
      />

      <div className='border-b border-line'>
        <dl className='wrap grid grid-cols-2 gap-6 py-8 lg:grid-cols-4'>
          {facts.map(([k, v]) => <div key={k}><dt className='text-[15px] text-muted'>{k}</dt><dd className='mt-1 text-[17px] font-bold'>{v}</dd></div>)}
        </dl>
      </div>

      <section>
        <div className='wrap section grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16'>
          <div>
            <h2 className='h2'>The problem: a farm that waits on the rain</h2>
            <p className={`mt-5 ${text}`}>Alice’s sugarcane depended on rainfall, so growth slowed in the dry months and harvests were less predictable.</p>
          </div>
          <figure>
            <Photo photo={photos.caneRows} className='aspect-[3/2] rounded-3xl' sizes='(min-width: 1024px) 510px, 100vw' />
            <figcaption className='mt-3 text-[16px] text-muted'>Rain-fed sugarcane on the farm</figcaption>
          </figure>
        </div>
      </section>

      <section className='bg-mist'>
        <div className='wrap section'>
          <h2 className='h2'>What we’re building</h2>
          <div className='mt-10 grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16'>
            <figure>
              <Photo photo={photos.reservoirEdge} className='aspect-[3/2] rounded-3xl' sizes='(min-width: 1024px) 510px, 100vw' />
              <figcaption className='mt-3 text-[16px] text-muted'>The new reservoir, already holding water</figcaption>
            </figure>
            <ol className='border-b border-line'>
              {parts.map(([name, what], i) => (
                <li key={name} className='border-t border-line py-5'><h3 className='text-[20px] font-bold'>{i + 1}. {name}</h3><p className='mt-1 text-[17px] leading-relaxed text-body'>{what}</p></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section>
        <div className='wrap section'>
          <h2 className='h2'>Where it stands</h2>
          <ol className='mt-10 grid gap-y-0 lg:grid-cols-5 lg:gap-x-3'>
            {irrigation.timeline.map(([step, state]) => {
              const now = state === 'In progress';
              return (
                <li key={step} aria-current={now ? 'step' : undefined} className={`flex justify-between gap-4 border-t-4 py-4 lg:block ${state === 'Done' ? 'border-ink' : now ? 'border-brand' : 'border-line'}`}>
                  <p className='text-[18px] font-bold leading-snug'>{step}</p>
                  <p className={`text-[16px] max-lg:text-right lg:mt-1 ${now ? 'font-bold text-accent' : 'text-muted'}`}>{state}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className='bg-mist'>
        <div className='wrap section grid gap-10 items-center lg:grid-cols-[1fr_1.1fr] lg:gap-16'>
          <figure>
            <Photo photo={photos.fieldVisit} className='aspect-[3/2] rounded-3xl' sizes='(min-width: 1024px) 510px, 100vw' />
            <figcaption className='mt-3 text-[16px] text-muted'>Walking the site with the farm team</figcaption>
          </figure>
          <div>
          <h2 className='h2 mb-8'>Who’s doing the work</h2>
          <ul className='border-b border-line'>
            {team.map((t) => (
              <li key={t.name} className='grid gap-1 border-t border-line py-5 sm:grid-cols-[200px_1fr] sm:gap-6'>
                <Link href={t.href} className='text-link text-[19px]'>{t.name}</Link>
                <p className='text-[17px] leading-relaxed text-body'>{t.text}</p>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      <section className='bg-black text-white'>
        <div className='wrap section grid gap-10 lg:grid-cols-2 lg:gap-20'>
          <div>
            <h2 className='h2'>How we’ll know it worked</h2>
            <p className='lead mt-5 text-on-dark'>There are no results to show yet, because the system isn’t finished. We’ll publish these three measures six months after handover.</p>
          </div>
          <dl className='border-b border-white/25'>
            {irrigation.measures.map(([name, what]) => <div key={name} className='border-t border-white/25 py-5'><dt className='text-[20px] font-bold'>{name}</dt><dd className='mt-1 text-[17px] text-on-dark'>{what}</dd></div>)}
          </dl>
        </div>
      </section>

      <CallToAction title='Want reliable water for your farm?' text='We design it, help you fund it, and train you to run it.' label='Talk to us' />
    </main>
  );
}
