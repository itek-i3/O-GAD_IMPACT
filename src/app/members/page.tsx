import type { Metadata } from 'next';
import DirectorsPage from '@/components/site/DirectorsPage';

export const metadata: Metadata = {
  title: 'Directors | The O’Gad Impact Group',
  description: 'Meet the directors who lead TOIG and its five agencies.',
};

export default function MembersPage() {
  return <DirectorsPage />;
}
