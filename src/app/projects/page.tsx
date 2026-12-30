import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/site/Photo';
import PageHero from '@/components/site/PageHero';
import WhoToContact, { type Contact } from '@/components/site/WhoToContact';
import { photos } from '@/data/photos';
import { irrigation, startProjectHref } from '@/data/project';

export const metadata: Metadata = {
  title: 'Projects | The O’Gad Impact Group',
  description: 'The infrastructure TOIG is building with businesses and communities, and how we choose it.',
};

const checks = [
  ['Urgency', 'A clear, painful loss businesses feel today'],
  ['Frequency', 'It hits every week or every season'],
  ['Payability', 'Users can afford a fee that covers running costs'],
  ['Market size', 'Enough businesses to keep an asset busy'],
  ['Local champions', 'Trusted people ready to own and run it'],
  ['Partner support', 'Funders and institutions willing to co-invest'],
];

const contacts: Contact[] = [
  { slug: 'samuel-obukosia', when: ['have a farm or business that needs water, power, cold storage or a place to work', 'supply equipment or services for projects'] },
  { slug: 'maxwell-gad', when: ['want to fund a project', 'want to co-invest with other partners'] },
  { slug: 'collins-aroni', when: ['want to bring TOIG to your town or county'] },
];

export default function ProjectsPage() {
  return (
    <main>
      <PageHero layout='split' tone='build' photo={photos.caneRows} title='Infrastructure, built town by town' lead='Every project is real infrastructure for a business or community. We publish results only once they are measured.'>
        <Link href={startProjectHref} className='btn btn-black'>Start a project</Link>
        <a href='#who-to-talk-to' className='btn btn-white'>Who to talk to</a>
      </PageHero>

      <section>
        <div className='wrap section'>
          <Link href={irrigation.href} className='group grid items-center gap-x-16 gap-y-7 lg:grid-cols-2'>
            <Photo photo={irrigation.photo} className='aspect-[3/2] rounded-3xl' sizes='(min-width: 1024px) 540px, 100vw' />
            <div>
              <p className='text-[15px] font-bold text-accent'>{irrigation.status}</p>
              <h2 className='h2 mt-2'>{irrigation.title}</h2>
              <p className='lead mt-4 text-body'>{irrigation.summary}</p>
              <span className='btn btn-brand mt-7'>View project</span>
            </div>
          </Link>
          <ol className='mt-12 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-5'>
            {irrigation.timeline.map(([step, state]) => (
              <li key={step} className={`border-t-4 pt-4 ${state === 'Done' ? 'border-ink' : state === 'In progress' ? 'border-brand' : 'border-line'}`}>
                <h3 className='text-[18px] font-bold leading-snug'>{step}</h3>
                <p className={`mt-1 text-[16px] ${state === 'In progress' ? 'font-bold text-accent' : 'text-muted'}`}>{state}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id='approach' className='bg-mist'>
        <div className='wrap section'>
          <h2 className='h2'>How we choose where to build</h2>
          <p className='lead mt-5 max-w-[720px] text-body'>We build only where the need is real and the infrastructure can pay for itself. Every project is tested against the same six checks before any capital is committed.</p>
          <dl className='mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'>
            {checks.map(([name, text]) => (
              <div key={name} className='border-t-4 border-brand pt-5'><dt className='h3'>{name}</dt><dd className='mt-2 text-[17px] leading-relaxed text-body'>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <WhoToContact lead='What is holding your business or town back? Tell the person who can help.' contacts={contacts} />
    </main>
  );
}
