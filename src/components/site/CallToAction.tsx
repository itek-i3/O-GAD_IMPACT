import Link from 'next/link';

export default function CallToAction({ title, text, href = '/work-with-us', label = 'Work with us' }: { title: string; text: string; href?: string; label?: string }) {
  return (
    <section className='bg-brand text-white'>
      <div className='wrap flex flex-wrap items-center justify-between gap-8 py-16 md:py-20'>
        <div className='max-w-[680px]'>
          <h2 className='h2'>{title}</h2>
          <p className='lead mt-3 text-white'>{text}</p>
        </div>
        <Link href={href} className='btn btn-black'>{label}</Link>
      </div>
    </section>
  );
}
