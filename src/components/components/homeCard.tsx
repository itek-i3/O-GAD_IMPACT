import Link from 'next/link';
import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';
import css from './home.module.css';

interface CardProps {
  icon?: IconType;
  /** A drawing across the top of the card, in place of the icon */
  art?: ReactNode;
  label?: string;
  title: string;
  body?: string;
  href?: string;
  children?: ReactNode;
}

/** The only card on the home page. */
export default function HomeCard({ icon: Icon, art, label, title, body, href, children }: CardProps) {
  return (
    <article className={css.card}>
      {art && <div className={css.cardArt}>{art}</div>}
      {Icon && <Icon aria-hidden='true' className={css.cardIcon} strokeWidth={1.8} />}
      {label && <p className={`${css.small} mb-1 text-gray-600`}>{label}</p>}
      <h3 className={css.sub}>
        {href ? <Link href={href} className={css.cardLink}>{title}</Link> : title}
      </h3>
      {body && <p className={`${css.text} mt-2 text-gray-600`}>{body}</p>}
      {children}
    </article>
  );
}
