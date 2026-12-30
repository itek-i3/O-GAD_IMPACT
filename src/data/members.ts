export interface Member {
  slug: string;
  name: string;
  /** What to call them on buttons */
  firstName: string;
  role: string;
  /** The agency or team they lead, as shown to visitors */
  team: string;
  focus: string;
  /** Whose calendar and page to use; null when they have no booking calendar yet */
  agencySlug: string | null;
  photo: string;
}

/** Where two people share an agency, the one listed first leads it. */
export const members: Member[] = [
  {
    slug: 'maxwell-gad',
    name: 'O’Maxwell Gad',
    firstName: 'O’Maxwell',
    role: 'Founder & Executive Director',
    team: 'TOIG',
    focus: 'Ecosystem development and opportunity access',
    agencySlug: 'impact360',
    photo: '/profile/maxwell-crop.jpg',
  },
  {
    slug: 'nelly-waiganjo',
    name: 'Nelly Waiganjo',
    firstName: 'Nelly',
    role: 'Group Managing Director',
    team: 'TOIG Leadership',
    focus: 'Group strategy and operations',
    agencySlug: null,
    photo: '/profile/nelly-crop.jpg',
  },
  {
    slug: 'collins-aroni',
    name: 'Collins Aroni',
    firstName: 'Collins',
    role: 'Executive Director',
    team: 'i3X Africa',
    focus: 'Events, experiences and expansion',
    agencySlug: 'i3x-events',
    photo: '/profile/collins-crop.jpg',
  },
  {
    slug: 'maison-shani',
    name: 'Maison Shani',
    firstName: 'Maison',
    role: 'Executive Director',
    team: 'i3 Studios',
    focus: 'Creative production',
    agencySlug: 'i3-studios',
    photo: '/profile/maison-crop.jpg',
  },
  {
    slug: 'mercy-protas',
    name: 'Mercy Protas',
    firstName: 'Mercy',
    role: 'Director of Communications, Marketing & PR',
    team: 'i3 Studios',
    focus: 'Growth and marketing',
    agencySlug: 'i3-studios',
    photo: '/profile/mercy-crop.jpg',
  },
  {
    slug: 'samuel-obukosia',
    name: 'Samuel Obukosia',
    firstName: 'Samuel',
    role: 'Executive Director',
    team: 'i3 Launchpad',
    focus: 'Innovation, business support and assets',
    agencySlug: 'i3-launchpad',
    photo: '/profile/samuel-headshot.jpg',
  },
  {
    slug: 'ephrem-orodi',
    name: 'Ephrem Orodi',
    firstName: 'Ephrem',
    role: 'Executive Director',
    team: 'iTek',
    focus: 'Technology and digital transformation',
    agencySlug: 'itek',
    photo: '/profile/ephraim-crop.jpg',
  },
  {
    slug: 'mariama-waiganjo',
    name: 'Mariama Waiganjo',
    firstName: 'Mariama',
    role: 'Head of Legal & Governance',
    team: 'TOIG Leadership',
    focus: 'Legal and governance',
    agencySlug: null,
    photo: '/profile/mariama-crop.jpg',
  },
];

export function getMember(slug: string) {
  return members.find((m) => m.slug === slug);
}
