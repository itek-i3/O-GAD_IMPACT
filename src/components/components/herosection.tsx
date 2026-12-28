import Image from 'next/image';
import css from './home.module.css';

export default function HeroSection() {
  return (
    // The next section overlaps the bottom of this one, hence the negative margin
    <section id='hero' className='relative -mb-8 overflow-hidden bg-[#0b1020] text-white md:-mb-12'>
      {/* The photo fills the opening and fades into the background behind the words */}
      <div className={`${css.heroFade} relative h-[46svh] min-h-[290px] overflow-hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-0 lg:h-auto`}>
        <div className='absolute inset-0 lg:left-[28%]'>
          <Image src='/images/DSC_2662.jpg' alt='A young woman smiling among the audience at a community session' fill priority sizes='(min-width: 1024px) 115vw, 170vw' className={`${css.heroPhoto} object-cover object-[52%_30%] lg:object-[30%_40%]`} />
        </div>
        <div aria-hidden='true' className='absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0b1020]/80 to-transparent' />
      </div>

      <div className='relative mx-auto flex max-w-7xl flex-col px-7 md:px-16 lg:px-24 lg:min-h-[min(130svh,1400px)]'>
        <div className={`${css.heroCopy} max-w-[36rem] pb-24 pt-4 md:pb-32 lg:my-auto lg:pb-[40svh] lg:pt-32`}>
          <p className={`${css.small} mb-4 text-white/80`}>The O’Gad Impact Group · Nakuru, Kenya</p>
          <h1 className={css.display}>
            We build the infrastructure African businesses run on.
          </h1>
          <p className={`${css.lead} mt-5 max-w-[46ch] text-white/85`}>
            Power, cold storage, water, workspaces, digital tools and capital, built in the towns where businesses already are, and owned and run by the communities that use them.
          </p>
          <div className='mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7'>
            <a href='#get-in-touch' className={`${css.btn} ${css.onDark}`}>Partner with us</a>
            <a href='#towns' className='py-2.5 font-semibold underline decoration-white/40 underline-offset-[6px] hover:decoration-white'>See how we work</a>
          </div>
        </div>
      </div>
    </section>
  );
}
