'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import BookingModal from '@/components/BookingModal';

interface Props {
  service: string;
  calendlyUrl: string;
  className?: string;
  children: React.ReactNode;
}

/** A button that opens the booking form for one agency's calendar. */
export default function BookCall({ service, calendlyUrl, className = 'btn btn-brand', children }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);
  return (
    <>
      <button type='button' className={className} onClick={() => { setWasOpened(true); setIsOpen(true); }}>{children}</button>
      {/* Placed at the end of the page so nothing on the page can cover it; kept after closing so typed answers aren't lost */}
      {wasOpened && createPortal(
        <BookingModal isOpen={isOpen} onClose={() => setIsOpen(false)} defaultService={service} calendlyUrl={calendlyUrl} />,
        document.body,
      )}
    </>
  );
}
