import type { ReactNode } from 'react';
import type { Tone } from '@/data/agencies';
import type { PhotoData } from '@/data/photos';
import Photo from './Photo';

interface Props {
  /**
   * How the page opens, so different kinds of page look different:
   * - text: words only, on white
   * - photo-first: a wide photo, then the words
   * - over: words on the photo (projects)
   * - split: words beside a photo
   */
  layout: 'text' | 'photo-first' | 'over' | 'split';
  /** Fills the opening with the colour of the work this page is about */
  tone?: Tone;
  photo?: PhotoData;
  eyebrow?: ReactNode;
  title: string;
  lead: string;
  children?: ReactNode;
}

export default function PageHero({ layout, tone, photo, eyebrow, title, lead, children }: Props) {
  const fill = tone && `tone-${tone} tone-fill`;
  const soft = tone ? 'tone-soft' : 'text-body';
  const label = eyebrow && <p className='eyebrow'>{eyebrow}</p>;
  const actions = children && <div className='mt-7 flex flex-wrap gap-3'>{children}</div>;

  if (layout === 'over' && photo) {
    return (
      <section className='on-dark relative isolate flex min-h-[440px] items-end bg-black text-white md:min-h-[480px]'>
        <Photo photo={photo} priority className='!absolute inset-0 -z-20' sizes='100vw' />
        <div aria-hidden='true' className='absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 via-50% to-transparent' />
        <div className='arrive wrap pb-12 pt-32 md:pb-16'>
          {eyebrow && <p className='eyebrow !text-white'>{eyebrow}</p>}
          <h1 className='h1 max-w-[900px]'>{title}</h1>
          <p className='lead mt-4 max-w-[640px]'>{lead}</p>
          {actions}
        </div>
      </section>
    );
  }

  if (layout === 'split' && photo) {
    return (
      <section className={fill}>
        <div className='wrap grid items-center gap-x-16 gap-y-9 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-[1.1fr_1fr]'>
          <div className='arrive'>{label}<h1 className='h1'>{title}</h1><p className={`lead mt-5 ${soft}`}>{lead}</p>{actions}</div>
          <Photo photo={photo} priority className='aspect-[3/2] rounded-3xl lg:aspect-[5/4]' sizes='(min-width: 1024px) 520px, 100vw' />
        </div>
      </section>
    );
  }

  return (
    <section className={fill && `${fill} pb-12 md:pb-16`}>
      {layout === 'photo-first' && photo && <div className='wrap pt-8 md:pt-12'><Photo photo={photo} priority className='h-[clamp(200px,28vw,340px)] rounded-3xl' sizes='(min-width: 1200px) 1136px, 100vw' /></div>}
      <div className={`arrive wrap ${layout === 'photo-first' ? 'pt-8 md:pt-10' : 'pt-12 md:pt-16'}`}>
        {label}
        <h1 className='h1 max-w-[900px]'>{title}</h1>
        <p className={`lead mt-5 max-w-[720px] ${soft}`}>{lead}</p>
        {actions}
      </div>
    </section>
  );
}
