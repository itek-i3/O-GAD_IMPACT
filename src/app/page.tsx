import Link from 'next/link';
import Image from 'next/image';
import ContactSection from '@/components/components/contact';
import AgencyLogo from '@/components/site/AgencyLogo';
import CountUp from '@/components/site/CountUp';
import ScrollText from '@/components/site/ScrollText';
import Photo from '@/components/site/Photo';
import { stages } from '@/data/agencies';
import { photos } from '@/data/photos';
import { irrigation, startProjectHref } from '@/data/project';

const layers = [
  { title: 'Community', text: 'Trusted networks of founders, business owners and local leaders who own and run what we build.', href: '/infrastructure/community', link: 'How we build communities' },
  { title: 'Data', text: 'Knowing what a town produces, where it loses value, and how every asset performs.', href: '/infrastructure/data', link: 'How we use data' },
  { title: 'Physical', text: 'Irrigation, solar power, cold storage, workspaces and markets that businesses share and pay to use.', href: '/projects', link: 'See our projects' },
];

const numbers = [
  { value: '30,000+', label: 'Founders engaged face to face since 2022' },
  { value: '2,000+', label: 'Conversations with business owners in Nakuru' },
  { value: '200+', label: 'Businesses served across our agencies' },
];

export default function HomePage() {
  return (
    <main>
      <section className='relative flex min-h-[640px] items-end overflow-hidden bg-black text-white md:min-h-[min(92svh,820px)]'>
        <Image src={photos.field.src} alt={photos.field.alt} fill priority sizes='100vw' className='object-cover' />
        <div aria-hidden='true' className='absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/75' />
        <div className='arrive wrap relative pb-16 pt-32 md:pb-24'>
          <h1 className='h1 max-w-[900px]'>Building the infrastructure African businesses run on</h1>
          <p className='lead mt-5 max-w-[620px] md:text-[21px]'>We start with what a business is missing. Right now, that means bringing reliable water to a sugarcane farm.</p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <Link href={irrigation.href} className='btn btn-brand'>See the farm project</Link>
            <Link href='/work-with-us' className='btn btn-white'>Work with us</Link>
          </div>
        </div>
      </section>

      <section id='projects'>
        <div className='wrap section'>
          <h2 className='h2'>What we’re building now</h2>
          <div className='mt-10 grid gap-5 md:grid-cols-[1.25fr_1fr] lg:grid-cols-[1.7fr_1fr]'>
            <Link href={irrigation.href} className='group flex flex-col overflow-clip rounded-3xl bg-mist'>
              <Photo photo={irrigation.photo} className='aspect-[16/10] md:aspect-auto md:min-h-[250px] md:flex-1 lg:min-h-[330px] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.03] motion-reduce:[&_img]:transition-none' sizes='(min-width: 1200px) 710px, (min-width: 768px) 60vw, 100vw' />
              <div className='flex flex-col items-start gap-6 p-7 md:p-9 lg:flex-row lg:items-end lg:justify-between lg:gap-10'>
                <div>
                  <p className='text-[15px] font-bold'>{irrigation.status}</p>
                  <h3 className='mt-2 text-[clamp(24px,2.3vw,30px)] font-extrabold leading-[1.15] tracking-[-0.03em]'>{irrigation.title}</h3>
                  <p className='mt-3 max-w-[440px] text-[17px] leading-relaxed text-body'>{irrigation.summary}</p>
                </div>
                <span className='btn btn-brand shrink-0'>View project</span>
              </div>
            </Link>
            <Link href={startProjectHref} className='group flex flex-col justify-between gap-12 rounded-3xl bg-brand p-7 text-white md:p-9'>
              <svg aria-hidden='true' viewBox='0 0 100 100' className='-ml-1 w-20 transition-transform duration-300 group-hover:rotate-90 motion-reduce:transition-none lg:w-28'>
                <path d='M50 6v88M6 50h88' stroke='currentColor' strokeWidth='11' strokeLinecap='round' />
              </svg>
              <div>
                <h3 className='text-[clamp(26px,2.8vw,38px)] font-extrabold leading-[1.1] tracking-[-0.03em]'>Have a project of your own?</h3>
                <p className='mt-3 text-[17px] leading-relaxed'>Tell us what your farm, business or town needs, and we’ll look at how to build it with you.</p>
                <span className='btn btn-white mt-6'>Start a project</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id='about' className='bg-black text-white'>
        <div className='wrap section grid items-center gap-12 lg:grid-cols-[1fr_420px] lg:gap-20'>
          <div>
            <h2 className='h2'>Built on the ground, not in a boardroom</h2>
            <p className='lead mt-6 text-on-dark'>The O’Gad Impact Group is based in Nakuru, Kenya. We prepare a town, build the infrastructure its businesses need, and help those businesses grow.</p>
            <dl className='mt-10 border-b border-white/25'>
              {numbers.map((n) => (
                <div key={n.value} className='grid items-center gap-x-6 gap-y-1 border-t border-white/25 py-5 sm:grid-cols-[190px_1fr]'>
                  <dt className='order-2 text-[16px] leading-normal text-on-dark'>{n.label}</dt>
                  <dd className='order-1 text-[clamp(34px,3.4vw,44px)] font-extrabold leading-none tracking-[-0.04em]'><CountUp value={n.value} /></dd>
                </div>
              ))}
            </dl>
          </div>
          <Photo photo={photos.question} className='aspect-[3/2] rounded-3xl lg:aspect-square' sizes='(min-width: 1024px) 420px, 100vw' />
        </div>
      </section>

      <section id='infrastructure'>
        <div className='wrap section grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20'>
          <div>
            <h2 className='h2'>Three layers in every town</h2>
            <p className='lead mt-5 text-body'>Assets alone don’t last without the people to run them and the data to manage them.</p>
          </div>
          <ul className='border-b border-line'>
            {layers.map((l) => (
              <li key={l.title} className='grid gap-x-8 gap-y-2 border-t border-line py-7 sm:grid-cols-[170px_1fr]'>
                <h3 className='h3'>{l.title}</h3>
                <div>
                  <p className='text-[17px] leading-relaxed text-body'>{l.text}</p>
                  <Link href={l.href} className='text-link mt-1 inline-block py-2'>{l.link}</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id='agencies' className='bg-mist'>
        <div className='wrap section'>
          <h2 className='h2'>Five agencies. One group.</h2>
          <ol className='mt-10 grid gap-6 lg:grid-cols-3'>
            {stages.map((s, i) => (
              <li key={s.title} className={`tone-${s.tone} overflow-clip rounded-3xl bg-white`}>
                <div className='tone-fill p-6 lg:min-h-[236px]'>
                  <h3 className='h3'>{i + 1}. {s.title}</h3>
                  <p className='tone-soft mt-3 text-[17px] leading-relaxed'>{s.text}</p>
                </div>
                <ul className='px-6 py-2'>
                  {s.agencies.map((a) => (
                    <li key={a.slug} className='border-t border-line first:border-t-0'>
                      <Link href={`/agencies/${a.slug}`} className='group flex items-center gap-4 py-4'>
                        <AgencyLogo slug={a.slug} className='w-[108px] rounded-lg' sizes='108px' />
                        <span>
                          <span className='block text-[19px] font-bold text-accent group-hover:underline group-hover:underline-offset-4'>{a.name}</span>
                          <span className='mt-0.5 block text-[16px] text-muted'>{a.category}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className='bg-brand text-white'>
        <div className='wrap section grid items-center gap-10 md:grid-cols-[260px_1fr] md:gap-16 lg:grid-cols-[320px_1fr]'>
          <Photo photo={{ src: '/profile/maxwell-crop.jpg', alt: 'O’Maxwell Gad', position: 'center top' }} className='aspect-[4/5] max-w-[320px] rounded-3xl' sizes='320px' />
          <div>
            <figure>
              <blockquote className='text-[clamp(22px,2.4vw,31px)] font-medium leading-[1.4]'>
                <ScrollText>“Africa’s businesses don’t lack ideas. They lack the foundation to build on. Our goal is to help more than one million businesses grow and scale by 2050, by building that foundation town by town.”</ScrollText>
              </blockquote>
              <figcaption className='mt-6 text-[16px] text-white'>
                <Link href='/members/maxwell-gad' className='text-[18px] font-bold text-white hover:underline hover:underline-offset-4'>O’Maxwell Gad</Link><br />Founder &amp; Executive Director
              </figcaption>
            </figure>
            <div className='mt-9 flex flex-wrap gap-3'>
              <Link href='/work-with-us' className='btn btn-black'>Work with us</Link>
              <a href='mailto:ogadimpactgroup@gmail.com?subject=Send%20me%20TOIG%20updates' className='btn btn-white'>Get updates by email</a>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
