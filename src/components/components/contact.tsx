import { LuMessageCircle } from 'react-icons/lu';
import { agencies } from '@/data/agencies';
import { members } from '@/data/members';
import ContactForm from './contactForm';
import HomeCard from './homeCard';
import css from './home.module.css';

// Calendars come from src/data/agencies.tsx, and who runs each agency from src/data/members.tsx
const agencyOptions = agencies.map(({ slug, name, calendlyUrl }) => ({
  slug, name, calendlyUrl, director: members.find((m) => m.agencySlug === slug)?.name ?? 'our team',
}));

export default function ContactSection() {
  return (
    <section id='get-in-touch' className='bg-[#f0f5fe] py-[5.5rem] text-[#0b1020] md:py-24'>
      <div className='mx-auto grid max-w-7xl gap-10 px-7 md:px-16 lg:px-24 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h2 className={css.title}>Build the next town <em className='block'>with us</em></h2>
          <p className={`${css.reveal} ${css.lead} mt-4 max-w-[52ch] text-gray-600`}>
            We work with development partners and foundations, county governments, corporates and buyers, impact investors and equipment suppliers.
          </p>
          <address className={`${css.reveal} ${css.text} mt-6 flex flex-col items-start not-italic`}>
            <a href='mailto:ogadimpactgroup@gmail.com' className='py-2 font-medium text-[#306CEC] underline underline-offset-4 hover:text-[#0b1020]'>ogadimpactgroup@gmail.com</a>
            <a href='tel:+254113569079' className='py-2 font-medium text-[#306CEC] underline underline-offset-4 hover:text-[#0b1020]'>+254 113 569 079</a>
            <span className='py-2 text-gray-600'>Nakuru, Kenya · serving Africa</span>
          </address>
        </div>

        <HomeCard icon={LuMessageCircle} label='We reply within 24 hours.' title='Book a conversation'>
          <ContactForm agencies={agencyOptions} />
        </HomeCard>
      </div>
    </section>
  );
}
