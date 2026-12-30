import Image from 'next/image';

/**
 * An agency's logo on its black tile. Files are public/agency-logos/<slug>.png, all 900 x 600.
 * The agency's name is always written beside it, so the image itself is decorative.
 */
export default function AgencyLogo({ slug, className = '', sizes }: { slug: string; className?: string; sizes: string }) {
  return <Image src={`/agency-logos/${slug}.png`} alt='' width={900} height={600} sizes={sizes} className={`h-auto shrink-0 ${className}`} />;
}
