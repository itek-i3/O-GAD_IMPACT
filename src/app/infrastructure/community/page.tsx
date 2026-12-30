import type { Metadata } from 'next';
import CountUp from '@/components/site/CountUp';
import ScrollText from '@/components/site/ScrollText';
import Photo from '@/components/site/Photo';
import PageHero from '@/components/site/PageHero';
import WhoToContact, { type Contact } from '@/components/site/WhoToContact';
import { numbers, towns } from '@/data/community';
import { photos } from '@/data/photos';

export const metadata: Metadata = {
  title: 'Community infrastructure | The O’Gad Impact Group',
  description: 'How TOIG builds communities with Impact360 before it builds assets.',
};

const steps = [
  { title: 'Open: Impact360 Roadshow', photo: photos.townPanel, text: 'We open a new town by bringing experienced professionals and founders to it, so people don’t have to travel to Nairobi to access them.' },
  { title: 'Connect: Impact360 Locals', photo: photos.smallGroup, text: 'Recurring gatherings built around the town’s own ecosystem keep the conversation going long after the Roadshow leaves.' },
  { title: 'Equip: i3Forge workshops', photo: photos.workshop, text: 'Weekend founder workshops in towns and universities build practical skills in business, innovation, marketing, finance and leadership.' },
  { title: 'Showcase: Unmasked360', photo: photos.storyteller, text: 'Founder interviews and city editions tell the real stories of local builders and put each town’s businesses on the map.' },
  { title: 'Own: local leaders', photo: photos.leaningIn, text: 'We train local ecosystem builders and asset managers who lead the community and run its infrastructure after handover.' },
];

const journey = [
  ['From 2022', 'Workshops', 'With companies and innovators across universities.'],
  ['End of 2024', 'Impact360 founded', 'Bringing high-level professionals to student centres.'],
  ['Then', 'A consistent programme', 'Business, innovation and faith, every month.'],
  ['Next', 'Supporting local businesses', 'Marketing, finance, structure and leadership.'],
  ['2027', 'Community infrastructure', 'Communities ready to own physical and data infrastructure.'],
];

const contacts: Contact[] = [
  { slug: 'maxwell-gad', when: ['run a business and want to join Impact360 Locals', 'want to take part in an i3Forge workshop', 'want to sponsor a Roadshow, a Locals series or a workshop'] },
  { slug: 'collins-aroni', when: ['want an Impact360 Roadshow in your town or county', 'want to start building community infrastructure where you are'] },
];

export default function CommunityPage() {
  return (
    <main className='tone-prepare'>
      <PageHero layout='photo-first' tone='prepare' photo={photos.groupPhoto} eyebrow='Community infrastructure' title='We build the people before we build the assets' lead='Infrastructure only lasts when a community is ready to own it. Through Impact360, we build that community first: connected founders, skilled business owners and local leaders who run what we build.'>
        <a href='#who-to-talk-to' className='btn btn-white'>Who to talk to</a>
      </PageHero>

      <section>
        <div className='wrap section grid gap-8 lg:grid-cols-2 lg:gap-20'>
          <h2 className='h2'>Assets without people get abandoned</h2>
          <p className='lead text-body'><ScrollText>Too many projects arrive, donate equipment and leave. Nobody locally owns it, nobody knows how to fix it, and it stops working. We reverse the order: we earn a town’s trust, grow its skills and find its leaders, so that when a cooling station, irrigation system or workspace arrives, there is a community ready to run it and pay for it.</ScrollText></p>
        </div>
      </section>

      <section className='bg-mist'>
        <div className='wrap section'>
          <h2 className='h2'>Five steps, led by Impact360</h2>
          <ol className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6'>
            {steps.map((s, i) => (
              <li key={s.title} className={`flex flex-col overflow-clip rounded-3xl bg-white ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'sm:max-lg:col-span-2' : ''}`}>
                <Photo photo={s.photo} className={`aspect-[3/2] ${i < 2 ? 'lg:aspect-[2/1]' : ''} ${i === 4 ? 'sm:max-lg:aspect-[2/1]' : ''}`} sizes='(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw' />
                <div className='p-6 md:p-8'>
                  <h3 className='h3'>{i + 1}. {s.title}</h3>
                  <p className='mt-3 text-[17px] leading-relaxed text-body'>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className='tone-fill'>
        <div className='wrap section'>
          <h2 className='h2'>Built face to face</h2>
          <dl className='mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4'>
            {numbers.map(([value, label]) => (
              <div key={label} className='flex flex-col-reverse justify-end'>
                <dt className='mt-2 tone-soft text-[16px] leading-normal'>{label}</dt>
                <dd className='text-[clamp(36px,4.4vw,54px)] font-extrabold leading-none tracking-[-0.04em]'><CountUp value={value} /></dd>
              </div>
            ))}
          </dl>
          <p className='tone-soft mt-12 text-[17px]'><b>Active towns:</b> {towns.slice(0, -1).join(', ')} and {towns.at(-1)}. Impact360 Locals meets in Nakuru and Nairobi.</p>
        </div>
      </section>

      <section>
        <div className='wrap section'>
          <h2 className='h2'>From workshops to a full ecosystem</h2>
          <ol className='mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6'>
            {journey.map(([when, what, text]) => (
              <li key={what} className='tone-line border-t-4 pt-4'>
                <p className='text-[15px] font-bold text-accent'>{when}</p>
                <h3 className='mt-2 text-[19px] font-bold leading-snug'>{what}</h3>
                <p className='mt-2 text-[16px] leading-relaxed text-body'>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WhoToContact lead='Impact360 leads this work. Pick the reason that fits you and book a call with that person.' contacts={contacts} />
    </main>
  );
}
