import Image from 'next/image';
import {
  LuBlocks, LuBuilding2, LuClapperboard, LuCoins, LuCpu, LuFlag, LuGlobe, LuHammer, LuHandCoins,
  LuLaptop, LuPlug, LuRocket, LuSmartphone, LuSprout, LuStore, LuTruck, LuUsers, LuUtensils,
} from 'react-icons/lu';
import HomeCard from './homeCard';
import { EmptyPlotArt, FarmArt } from './projectArt';
import Reveal from './reveal';
import Town from './town';
import css from './home.module.css';

const wrap = 'mx-auto max-w-7xl px-7 md:px-16 lg:px-24';
const heading = { fontFamily: 'var(--font-heading)' };

/* ── Our shift ─────────────────────────────────────────── */

const principles = [
  { title: 'Infrastructure, not advice', body: 'Real assets that earn and last.' },
  { title: 'Owned locally', body: 'Run by the community that uses it.' },
  { title: 'Pays for itself', body: 'User fees cover running and repairs.' },
];

function Shift() {
  return (
    <section className='relative rounded-t-[2rem] bg-[#f6f6f7] pb-[5.5rem] pt-14 md:rounded-t-[3rem] md:pb-24 md:pt-20'>
      <div className={wrap}>
        <div className='grid items-center gap-10 lg:grid-cols-2 lg:gap-16'>
          <div>
            <h2 className={css.title}>We don’t advise. <em className='block'>We build, and we stay.</em></h2>
            <p className={`${css.reveal} mt-4 max-w-[56ch] ${css.lead} text-gray-600`}>
              Most businesses don’t fail for lack of ideas. They fail because they can’t store, power, connect, finance or scale what they already do. TOIG builds that missing layer, town by town, and trains local people to own and run it.
            </p>
          </div>
          <div className={`${css.reveal} ${css.photo} relative aspect-[3/2] overflow-hidden rounded-2xl`}>
            <Image src='/photo/S43A0049.jpg' alt='A group of young founders talking around a table' fill sizes='(min-width: 1024px) 50vw, 100vw' className='object-cover' />
          </div>
        </div>

        <dl className='mt-12 grid gap-6 md:grid-cols-3 md:gap-10'>
          {principles.map((p) => (
            <div key={p.title} className={css.reveal}>
              <dt className={css.sub} style={heading}>{p.title}</dt>
              <dd className={`${css.text} mt-1 text-gray-600`}>{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── The town ──────────────────────────────────────────── */

function TownSection() {
  return (
    <section className='overflow-hidden bg-[#0b1020] py-[5.5rem] text-white md:py-24'>
      <div className={wrap}>
        <h2 className={`${css.title} ${css.titleDark} mx-auto text-center`}>Switch one off to see <em className='block'>what a town loses.</em></h2>
        <div className='mt-10 md:mt-14'><Town /></div>
      </div>
    </section>
  );
}

/* ── What we build ─────────────────────────────────────── */

const layers = [
  { icon: LuBuilding2, label: '01 · Physical', title: 'Assets that earn', body: 'Cooling and cold storage, solar power and mini-grids, solar irrigation, water points, shared workshops, markets and storage, innovation hubs, collection and logistics.' },
  { icon: LuSmartphone, label: '02 · Digital', title: 'Run without cash or guesswork', body: 'Mobile payments and bookings, usage and income records, and market-access tools that link local businesses to buyers. Built by iTek.' },
  { icon: LuCoins, label: '03 · Capital', title: 'Money to build, fees to run', body: 'ImpactFund co-invests alongside development partners, government, corporates and investors. User fees keep each asset running.' },
  { icon: LuUsers, label: '04 · People', title: 'Skills to own it', body: 'i3Forge workshops, technical training and local leaders who run every asset after handover. Led by Impact360.' },
];

function Layers() {
  return (
    <section id='build' className='bg-[#f0f5fe] py-[5.5rem] md:py-24'>
      <div className={wrap}>
        <h2 className={css.title}>Four layers of infrastructure <em className='block'>in every town</em></h2>
        <div className='mt-10 grid gap-5 sm:grid-cols-2'>
          {layers.map((l) => <HomeCard key={l.label} {...l} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Who it's for ──────────────────────────────────────── */

const audiences = [
  { icon: LuSprout, title: 'Agriculture', body: 'Cold storage, irrigation, collection' },
  { icon: LuStore, title: 'Retail and trade', body: 'Market stalls, shared storage' },
  { icon: LuHammer, title: 'Artisans and makers', body: 'Powered shared workshops' },
  { icon: LuPlug, title: 'Services', body: 'Reliable power and water' },
  { icon: LuUtensils, title: 'Food and hospitality', body: 'Shared kitchens, cold storage' },
  { icon: LuLaptop, title: 'Tech and creative', body: 'Innovation hubs, Wi\u2060-\u2060Fi, studios' },
  { icon: LuTruck, title: 'Transport', body: 'Shared logistics, loading points' },
  { icon: LuRocket, title: 'Youth and founders', body: 'Hubs, i3Forge, mentorship' },
];

function Audiences() {
  return (
    <section className='py-[5.5rem] md:py-24'>
      <div className={wrap}>
        <h2 className={css.title}>Built for every kind <em className='block'>of local business</em></h2>
        <p className={`${css.reveal} mt-4 max-w-[56ch] ${css.lead} text-gray-600`}>
          Each town gets infrastructure that matches its own economy, not a <span className='whitespace-nowrap'>one-size</span> package.
        </p>
        <div className='mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4'>
          {audiences.map((a) => <HomeCard key={a.title} {...a} />)}
        </div>
      </div>
    </section>
  );
}

/* ── How we enter a town ───────────────────────────────── */

const phases = [
  { title: 'Scout and map', body: 'A Roadshow opens the town; we map its businesses and biggest losses.' },
  { title: 'Build trust', body: 'Impact360 Locals and i3Forge run monthly; anchor users sign up.' },
  { title: 'Organise and fund', body: 'A local entity forms; a business case secures the capital.' },
  { title: 'Build and operate', body: 'We build the asset, set up payments and train a local manager.' },
  { title: 'Hand over and grow', body: 'The local team runs it. We stay on as a long-term partner.' },
];

function Phases() {
  return (
    <section id='towns' className='bg-[#f0f5fe] py-[5.5rem] md:py-24'>
      <div className={wrap}>
        <h2 className={css.title}>Five phases. Four&nbsp;gates. <em className='block'>No&nbsp;shortcuts.</em></h2>
        <ol className='mt-10 lg:grid lg:grid-cols-5'>
          {phases.map((p, i) => (
            <li key={p.title} style={{ '--i': i } as React.CSSProperties} className={`${css.phase} relative pb-8 pl-14 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-6`}>
              {i < phases.length - 1 && (
                <span aria-hidden='true' className={`${css.phaseLine} absolute bottom-0 left-[17px] top-0 w-px bg-[#306CEC]/35 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[17px] lg:h-px lg:w-auto`} />
              )}
              <span aria-hidden='true' className={`${css.phaseDot} absolute left-0 top-0 grid size-9 place-items-center rounded-full bg-[#306CEC] font-bold text-white lg:relative`}>{i + 1}</span>
              <h3 className={`${css.sub} pt-1 lg:mt-4 lg:pt-0`}>{p.title}</h3>
              <p className={`${css.text} mt-1.5 max-w-[40ch] text-gray-600`}>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Projects ──────────────────────────────────────────── */

function Projects() {
  return (
    <section id='projects' className='py-[5.5rem] md:py-24'>
      <div className={wrap}>
        <h2 className={css.title}>Infrastructure <em className='block'>we’re building now</em></h2>
        <div className='mt-10 grid gap-5 lg:grid-cols-2'>
          <HomeCard art={<FarmArt />} label='Agriculture · Water and irrigation · In progress' title='Solar irrigation for year-round farming' body={'Turning a rain-dependent farm into a year\u2060-\u2060round business.'} />
          <HomeCard art={<EmptyPlotArt />} label='Your project here' title='Need water, power, cold storage or a workspace for your business?' body='Tell us what’s holding your business or town back. We’ll design the infrastructure and help you fund it.'>
            <a href='#get-in-touch' className={`${css.btn} mt-5 self-start`}>Start a project</a>
          </HomeCard>
        </div>
      </div>
    </section>
  );
}

/* ── Our agencies ──────────────────────────────────────── */

// ImpactFund has no page of its own yet, so it leads to the partner form.
const agencies = [
  { icon: LuFlag, label: 'Entry and community', title: 'Impact360', href: '/agencies/impact360', body: 'Opens new towns through Roadshows, Impact360 Locals and i3Forge, and supports local businesses.' },
  { icon: LuBlocks, label: 'Assets', title: 'i3 Launchpad and ACR', href: '/agencies/i3-launchpad', body: 'Designs, acquires, builds and manages the infrastructure, through the Asset Control Room.' },
  { icon: LuHandCoins, label: 'Capital', title: 'ImpactFund', href: '#get-in-touch', body: 'Co-finances assets and local enterprises alongside partners and investors.' },
  { icon: LuCpu, label: 'Technology', title: 'iTek', href: '/agencies/itek', body: 'Software and AI systems, and the payments, records and market-access layer behind every asset.' },
  { icon: LuClapperboard, label: 'Story and growth', title: 'i3+ Studios', href: '/agencies/i3-studios', body: 'Brand, marketing and production that make local businesses seen, including Unmasked360.' },
  { icon: LuGlobe, label: 'Expansion', title: 'i3X Africa', href: '/agencies/i3x-events', body: 'Events, experiences and the expansion of the model to new towns and countries.' },
];

function Agencies() {
  return (
    <section id='agencies' className='bg-[#f0f5fe] py-[5.5rem] md:py-24'>
      <div className={wrap}>
        <h2 className={css.title}>One group. <em className='block'>The full stack for every town.</em></h2>
        <div className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {agencies.map((a) => <HomeCard key={a.title} {...a} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Where we build ────────────────────────────────────── */

const towns = [
  { title: 'Nakuru', body: 'Pilot town · 2027' },
  { title: 'Eldoret', body: 'Next cluster · 2028' },
  { title: 'Kisumu', body: 'Next cluster · 2028' },
  { title: 'Nairobi', body: 'Next cluster · 2028' },
];

function Where() {
  return (
    <section id='where' className='py-[5.5rem] md:py-24'>
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <h2 className={css.title}>Proving it in Nakuru. <em className='block'>Then town by town.</em></h2>
          <p className={`${css.reveal} mt-4 max-w-[54ch] ${css.lead} text-gray-600`}>
            We start where Impact360 already has trust, and only move on once a town’s first asset pays for itself.
          </p>
          <dl className='mt-8 grid grid-cols-2 gap-x-8 gap-y-5'>
            {towns.map((t) => (
              <div key={t.title} className={css.reveal}>
                <dt className={css.sub} style={heading}>{t.title}</dt>
                <dd className={`${css.text} mt-1 text-gray-600`}>{t.body}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={`${css.reveal} ${css.photo} relative aspect-[3/2] overflow-hidden rounded-2xl`}>
          <Image src='/photo/S43A3804.jpg' alt='Members of an Impact360 community gathered for a group photo' fill sizes='(min-width: 1024px) 50vw, 100vw' className='object-cover' />
        </div>
      </div>
    </section>
  );
}

export default function AboutSection() {
  return (
    // The navbar watches #our-company to switch to its solid background, so the id covers every section here.
    <div id='our-company' className='bg-white text-[#0b1020]'>
      <Reveal />
      <Shift />
      <TownSection />
      <Layers />
      <Audiences />
      <Phases />
      <Projects />
      <Agencies />
      <Where />
    </div>
  );
}
