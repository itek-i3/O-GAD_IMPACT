import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { directors, getDirector } from '@/data/directors';
import MemberDetail from '@/components/site/MemberDetail';

export function generateStaticParams() {
  return directors.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const member = getDirector(slug);
  if (!member) return {};
  return {
    title: `${member.name} | The O’Gad Impact Group`,
    description: member.description,
  };
}

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = getDirector(slug);
  if (!member) notFound();
  return <MemberDetail member={member} />;
}
