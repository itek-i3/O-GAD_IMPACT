import { redirect } from 'next/navigation';

// I3 Plus joined I3 Studios; send old links there.
export default function I3PlusRedirect() {
  redirect('/agencies/i3-studios');
}
