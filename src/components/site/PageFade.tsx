/// <reference types="react/canary" />
'use client';

import { usePathname } from 'next/navigation';
import { ViewTransition } from 'react';

/** Fades from one page to the next. The looks are in globals.css under ::view-transition. Browsers without this simply change page. */
export default function PageFade({ children }: { children: React.ReactNode }) {
  return <ViewTransition key={usePathname()} enter='page' exit='page' default='none'>{children}</ViewTransition>;
}
