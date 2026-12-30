import Link from 'next/link';
import { stageOf, type Agency } from '@/data/agencies';
import { numbers, towns } from '@/data/community';
import CountUp from './CountUp';
import Photo from './Photo';
import { pageContent, studioCards, type PageContent } from './agency/content';
import { BookRow, Closing, Lockup, OtherAgencies } from './agency/shared';

/** Agency pages share one order: photo, introduction, services, steps, closing photo. The collage, cards and steps differ by agency. */
export default function AgencyDetail({ agency }: { agency: Agency }) {
  const page = pageContent[agency.slug];
  return (
    <main>
      <section className='relative isolate flex items-end overflow-clip bg-black text-white md:min-h-[min(86vh,760px)]'>
        <Photo photo={page.hero} priority className='!absolute inset-x-0 top-0 -z-20 h-[360px] md:left-[22%] md:h-full' sizes='(min-width: 768px) 78vw, 100vw' />
        {/* The photo fades to black under the words, so nobody’s face is covered */}
        <div aria-hidden='true' className='absolute inset-x-0 top-0 -z-10 h-[361px] bg-gradient-to-t from-black to-transparent to-45% md:h-full md:bg-gradient-to-r md:from-22% md:via-black/60 md:via-45% md:to-72%' />
        <div className='arrive wrap pb-12 pt-[312px] md:pb-16 md:pt-28'>
          <Lockup agency={agency} />
          <p className='mb-8 mt-5 max-w-[480px] text-[19px] leading-[1.5] md:text-[21px]'>{agency.tagline}</p>
          <BookRow agency={agency} button='btn-brand' />
        </div>
      </section>

      <section>
        <div className='wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-2'>
          <div>
            <h2 className='text-[clamp(34px,4.4vw,56px)] font-extrabold leading-[1.05] tracking-[-0.035em]'>{page.title[0]} <span className='block text-accent'>{page.title[1]}</span></h2>
            <div className='mt-6 space-y-4 text-[18px] leading-[1.65] text-body'>{agency.overviewParagraphs.map((p) => <p key={p}>{p}</p>)}</div>
            {agency.slug === 'impact360' && <CommunityNumbers />}
            {agency.related && <Link href={agency.related.href} className='text-link mt-5 inline-block py-2'>{agency.related.label}</Link>}
          </div>
          <Collage {...page.collage} />
        </div>
      </section>

      {agency.serviceCategories && (
        <section className='overflow-clip bg-mist'>
          <div className='wrap section'>
            <h2 className='h2 text-center'>Everything we cover</h2>
            {/* A loose pile of prints. Each one straightens when pointed at. */}
            <ul className='-mx-6 mt-10 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-8 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:p-0 lg:gap-x-3 lg:gap-y-8'>
              {agency.serviceCategories.map((c, i) => (
                <li key={c.title} className='w-[78%] shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[272px]'>
                  <div className={`relative isolate flex h-full min-h-[340px] flex-col justify-end overflow-clip rounded-2xl p-6 text-white shadow-[0_12px_28px_rgb(15_37_87/0.18)] transition-[rotate] duration-300 hover:rotate-0 lg:min-h-[350px] ${tilts[i % tilts.length]}`}>
                    <Photo photo={studioCards[i]} className='!absolute inset-0 -z-20' sizes='(min-width: 1024px) 272px, (min-width: 640px) 50vw, 100vw' />
                    <div aria-hidden='true' className='absolute inset-0 -z-10 bg-gradient-to-t from-black from-25% via-black/80 via-60% to-black/10' />
                    <h3 className='text-[22px] font-extrabold leading-tight tracking-[-0.02em]'>{c.title}</h3>
                    <p className='mt-2 text-[15px] leading-relaxed'>{c.items.join(', ')}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Services agency={agency} page={page} />
      <Steps agency={agency} page={page} />
      <Closing agency={agency} {...page.closing} />
      <OtherAgencies agency={agency} />
    </main>
  );
}

const tilts = ['lg:-rotate-2', 'lg:rotate-2', 'lg:-rotate-1', 'lg:rotate-3', 'lg:rotate-2', 'lg:-rotate-2', 'lg:rotate-1'];

function CommunityNumbers() {
  return (
    <>
      <dl className='mt-8 flex flex-wrap gap-x-12 gap-y-5 border-t border-line pt-6'>
        {[numbers[0], numbers[3]].map(([value, label]) => (
          <div key={label} className='flex max-w-[200px] flex-col-reverse justify-end'>
            <dt className='mt-1.5 text-[16px] leading-snug text-body'>{label}</dt>
            <dd className='text-[36px] font-extrabold leading-none tracking-[-0.03em] text-accent'><CountUp value={value} /></dd>
          </div>
        ))}
      </dl>
      <p className='mt-6 text-[17px] text-body'>Active in {towns.slice(0, -1).join(', ')} and {towns.at(-1)}.</p>
    </>
  );
}

function Collage({ layout, photos, captions }: PageContent['collage']) {
  if (layout === 'single') return <Photo photo={photos[0]} className='aspect-[4/3] rounded-3xl' sizes='(min-width: 1024px) 536px, 100vw' />;

  if (layout === 'path') {
    // Three numbered photos down one line
    return (
      <ol className='relative space-y-4 before:absolute before:bottom-16 before:left-[19px] before:top-6 before:w-0.5 before:bg-line'>
        {photos.map((p, i) => (
          <li key={p.src} className='relative grid grid-cols-[40px_1fr] gap-x-5'>
            <span className='flex size-10 items-center justify-center rounded-full bg-brand text-[17px] font-bold text-white'>{i + 1}</span>
            <div className='relative isolate overflow-clip rounded-2xl'>
              <Photo photo={p} className='h-[170px]' sizes='(min-width: 1024px) 476px, 90vw' />
              {captions && <p className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-5 pb-3.5 pt-10 text-[17px] font-bold text-white'>{captions[i]}</p>}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  const shapes = {
    mosaic: ['col-span-2 aspect-[2/1]', 'aspect-[4/3]', 'aspect-[4/3]'],
    strip: ['row-span-2', 'aspect-[4/3]', 'aspect-[4/3]'],
    grid: ['aspect-[4/3]', 'aspect-[4/3]', 'aspect-[4/3]', 'aspect-[4/3]'],
  }[layout];
  return (
    <div className='grid grid-cols-2 gap-3 md:gap-4'>
      {photos.map((p, i) => <Photo key={p.src} photo={p} className={`rounded-2xl ${shapes[i]}`} sizes={shapes[i].includes('col-span-2') ? '(min-width: 1024px) 536px, 100vw' : '(min-width: 1024px) 260px, 50vw'} />)}
    </div>
  );
}

function Services({ agency, page }: { agency: Agency; page: PageContent }) {
  const groups = agency.offeringGroups ?? [{ title: '', offerings: agency.offerings.map((o) => o.title) }];
  return (
    <section className={agency.serviceCategories ? '' : 'bg-mist'}>
      <div className='wrap section'>
        <h2 className='h2'>{page.servicesTitle}</h2>
        <p className='lead mt-3 text-body'>{agency.offeringsIntro}</p>
        {page.servicePhotos ? (
          // Slides sideways on phones, with the next card showing at the edge
          <ul className='-mx-6 mt-10 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-3 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4'>
            {agency.offerings.map((o, i) => (
              <li key={o.title} className='flex w-[78%] max-w-[320px] shrink-0 snap-start flex-col overflow-clip rounded-2xl bg-white md:w-auto md:max-w-none'>
                <Photo photo={page.servicePhotos![i]} className='aspect-[4/3]' sizes='(min-width: 1024px) 272px, (min-width: 768px) 50vw, 78vw' />
                <div className='p-6'>
                  <h3 className='text-[20px] font-bold leading-snug tracking-[-0.01em]'>{o.title}</h3>
                  <p className='mt-2 text-[16px] leading-relaxed text-body'>{o.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          groups.map((g) => (
            <div key={g.title} className='mt-10'>
              {g.title && <h3 className='mb-5 text-[22px] font-bold text-accent'>{g.title}</h3>}
              <ul className={`grid gap-4 sm:grid-cols-2 ${agency.offeringGroups ? 'lg:grid-cols-4' : ''}`}>
                {agency.offerings.filter((o) => g.offerings.includes(o.title)).map((o) => (
                  <li key={o.title} className={`rounded-2xl p-6 md:p-7 ${agency.offeringGroups ? 'bg-mist' : 'bg-white'}`}>
                    <h4 className='text-[20px] font-bold leading-snug tracking-[-0.01em]'>{o.title}</h4>
                    <p className='mt-2 text-[16px] leading-relaxed text-body'>{o.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

const climb = ['lg:mt-24', 'lg:mt-18', 'lg:mt-12', 'lg:mt-6', ''];

function Steps({ agency, page }: { agency: Agency; page: PageContent }) {
  return (
    // In the agency’s own colour: see the colour code in globals.css
    <section className={`tone-${stageOf(agency.slug)?.tone ?? 'group'} tone-fill`}>
      <div className='wrap section'>
        <h2 className='h2'>{page.stepsTitle}</h2>
        <ol className={`mt-10 grid gap-x-5 gap-y-7 lg:grid-cols-5 ${page.climbing ? 'lg:-mt-4' : ''}`}>
          {agency.steps.map((s, i) => (
            <li key={s.num} className={`group/step grid grid-cols-[40px_1fr] gap-x-5 lg:block ${page.climbing ? climb[i] : ''}`}>
              <div className='flex items-center'>
                <span className='flex size-10 shrink-0 items-center justify-center self-start rounded-full bg-white text-[17px] font-bold text-accent'>{i + 1}</span>
                {/* The line to the next step */}
                {!page.climbing && <span aria-hidden='true' className='-mr-5 ml-3 hidden h-0.5 flex-1 bg-current opacity-40 group-last/step:invisible lg:block' />}
              </div>
              <div className='lg:mt-4'>
                <h3 className='text-[20px] font-bold leading-snug'>{s.title}</h3>
                <p className='tone-soft mt-1.5 text-[16px] leading-relaxed'>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
