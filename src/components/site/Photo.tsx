import Image from 'next/image';
import type { PhotoData } from '@/data/photos';

interface Props {
  photo: PhotoData;
  /** Set the shape here, e.g. "aspect-[4/3] rounded-2xl" */
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/** A photo cropped to fill its box. */
export default function Photo({ photo, className = '', sizes = '(min-width: 1024px) 33vw, 100vw', priority }: Props) {
  return (
    <div className={`photo relative overflow-clip bg-line ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill priority={priority} sizes={sizes} className='object-cover' style={{ objectPosition: photo.position }} />
    </div>
  );
}
