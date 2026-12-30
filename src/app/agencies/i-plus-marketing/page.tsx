import { redirect } from 'next/navigation';

// I+ Marketing became I3 Plus, which has since joined I3 Studios; send old links there.
export default function IPlusMarketingRedirect() {
  redirect('/agencies/i3-studios');
}
