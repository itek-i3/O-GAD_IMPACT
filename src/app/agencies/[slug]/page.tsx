import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { agencies, getAgency } from '@/data/agencies';
import AgencyDetail from '@/components/site/AgencyDetail';

export function generateStaticParams() {
  return agencies.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const agency = getAgency(slug);
  if (!agency) return {};
  return {
    title: `${agency.name} | The O’Gad Impact Group`,
    description: agency.description,
  };
}

export default async function AgencyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agency = getAgency(slug);
  if (!agency) notFound();
  return <AgencyDetail agency={agency} />;
}
