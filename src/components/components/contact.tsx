import { LuMessageCircle } from 'react-icons/lu';
import { agencies } from '@/data/agencies';
import { members } from '@/data/members';
import ContactForm from './contactForm';

// Calendars come from src/data/agencies.ts, and who runs each agency from src/data/members.ts
const agencyOptions = agencies.map(({ slug, name, calendlyUrl }) => ({
  slug, name, calendlyUrl, director: members.find((m) => m.agencySlug === slug)?.name ?? 'our team',
}));

export default function ContactSection({ initialInterest }: { initialInterest?: string }) {
  return (
    <section id='get-in-touch' className='bg-mist'>
      <div className='wrap section grid gap-10 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h2 className='h2'>Build the next town <span className='block'>with us</span></h2>
          <p className='lead mt-5 max-w-[52ch] text-body'>We work with development partners and foundations, county governments, corporates and buyers, impact investors and equipment suppliers.</p>
          <address className='mt-6 flex flex-col items-start text-[17px] not-italic'>
            <a href='mailto:ogadimpactgroup@gmail.com' className='text-link py-2'>ogadimpactgroup@gmail.com</a>
            <a href='tel:+254113569079' className='text-link py-2'>+254 113 569 079</a>
            <span className='py-2 text-body'>Nakuru, Kenya · serving Africa</span>
          </address>
        </div>
        <div className='rounded-3xl bg-white p-6 md:p-9'>
          <LuMessageCircle aria-hidden='true' className='mb-4 size-8 text-accent' strokeWidth={1.8} />
          <p className='mb-1 text-[16px] text-muted'>We reply within 24 hours.</p>
          <h3 className='h3'>Book a conversation</h3>
          <ContactForm agencies={agencyOptions} initialInterest={initialInterest} />
        </div>
      </div>
    </section>
  );
}
