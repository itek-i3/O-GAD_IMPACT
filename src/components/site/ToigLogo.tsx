import Image from 'next/image';

/**
 * The TOIG logo with its blue flare. The box is the size of the letters, so it lines up
 * with text around it; the flare spills past the box. `bar` is cropped to fit the menu bar.
 */
export default function ToigLogo({ variant, alt, className = '' }: { variant: 'bar' | 'flare'; alt: string; className?: string }) {
  const bar = variant === 'bar';
  return (
    <span className={`relative block aspect-[1081/468] ${className}`}>
      <Image
        src={`/images/toig-logo-${variant}.png`}
        alt={alt}
        width={1039}
        height={bar ? 528 : 984}
        sizes='260px'
        priority={bar}
        className={`pointer-events-none absolute left-[-32.65%] h-auto w-[144.2%] max-w-none ${bar ? 'top-[-34.6%]' : 'top-[-106.8%]'}`}
      />
    </span>
  );
}
