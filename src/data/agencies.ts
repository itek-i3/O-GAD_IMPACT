export interface AgencyOffering {
  title: string;
  desc: string;
}

export interface AgencyStep {
  num: string;
  title: string;
  desc: string;
}

export interface AgencyServiceCategory {
  title: string;
  items: string[];
}

export interface Agency {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  calendlyUrl: string;
  overviewParagraphs: string[];
  serviceCategories?: AgencyServiceCategory[];
  offerings: AgencyOffering[];
  /** Splits a long list of offerings in two, by their titles */
  offeringGroups?: { title: string; offerings: string[] }[];
  offeringsIntro: string;
  /** A page that explains more about this agency's work */
  related?: { label: string; href: string };
  steps: AgencyStep[];
}

export const agencies: Agency[] = [
  {
    slug: 'i3x-events',
    name: 'i3X Africa',
    shortName: 'i3X Africa',
    category: 'Events & Experiences',
    tagline: 'We plan and run events where people meet the partners, investors and customers they need.',
    description: 'Events that connect people, capital, and ideas.',
    calendlyUrl: 'https://calendly.com/comurwa-kabarak',
    overviewParagraphs: [
      'Deals and partnerships start with a conversation. i3X Africa plans the conferences, summits and roadshows where those conversations happen.',
      'We handle the programme, partners, venue and logistics, then follow up afterwards so the introductions lead somewhere.',
    ],
    offeringsIntro: 'Four kinds of event, from one evening to several cities.',
    offerings: [
      { title: 'Conferences & Summits', desc: 'Large gatherings that bring leaders, investors and innovators together around one agenda.' },
      { title: 'Investment & Business Roadshows', desc: 'Events across several cities that put businesses in front of investors and partners.' },
      { title: 'Corporate Experiences', desc: 'Launches, retreats and stakeholder events for organisations.' },
      { title: 'Community & Networking Platforms', desc: 'Regular meetups that keep founders, operators and investors in touch between big events.' },
    ],
    steps: [
      { num: '01', title: 'Define', desc: 'We agree what the event is for and who needs to be there.' },
      { num: '02', title: 'Design', desc: 'We plan the programme, the format and the partners.' },
      { num: '03', title: 'Secure', desc: 'We book the venue, speakers and sponsors.' },
      { num: '04', title: 'Execute', desc: 'We run the event from start to finish.' },
      { num: '05', title: 'Follow Through', desc: 'We measure how it went and help people act on the connections they made.' },
    ],
  },
  {
    slug: 'i3-launchpad',
    name: 'i3 Launchpad',
    shortName: 'i3 Launchpad',
    category: 'Innovation & Business Support',
    tagline: 'We find what is holding a business back, then stay to help fix it.',
    description: 'From idea to scalable business.',
    calendlyUrl: 'https://calendly.com/samuelobukosia/book-a-session',
    overviewParagraphs: [
      'Most businesses don’t fail from a lack of ideas. They fail from a lack of structure, support and follow-through.',
      'i3 Launchpad works hands-on with startups and small businesses to close that gap. Sometimes the answer is a better plan. Sometimes it is something you can touch, like water on a farm. We work out which, and stay until it is running.',
    ],
    related: { label: 'See the farm project', href: '/projects/sugarcane-irrigation' },
    offeringsIntro: 'Four ways we help, from finding the problem to fixing it.',
    offerings: [
      { title: 'Business Diagnostics', desc: 'We study your model, operations and market to find what is really holding you back.' },
      { title: 'Strategy & Roadmapping', desc: 'We turn that into a clear plan, with the steps in order.' },
      { title: 'Mentorship & Advisory', desc: 'We connect you with people who have built and grown businesses themselves.' },
      { title: 'Operational Execution Support', desc: 'We help you put the systems and processes in place, not just write them down.' },
    ],
    steps: [
      { num: '01', title: 'Diagnose', desc: 'We find the real problem, not just its symptoms.' },
      { num: '02', title: 'Design', desc: 'We plan a fix with you that suits your money, team and market.' },
      { num: '03', title: 'Build', desc: 'We help build the systems and tools the plan needs.' },
      { num: '04', title: 'Execute', desc: 'We help your team put it to work day to day.' },
      { num: '05', title: 'Scale', desc: 'We get the business ready to grow without breaking.' },
    ],
  },
  {
    slug: 'itek',
    name: 'iTek',
    shortName: 'iTek',
    category: 'Technology & Digital Transformation',
    tagline: 'We set up the software, automation and AI a business needs, and make sure people use it.',
    description: 'The software and AI systems businesses need.',
    calendlyUrl: 'https://calendly.com/meet-with-orodi',
    overviewParagraphs: [
      'Many businesses still see technology as a cost. iTek treats it like water or power: something the business runs on.',
      'We look at what you need, set up the right systems, and stay until your team is using them every day.',
    ],
    related: { label: 'How we use data', href: '/infrastructure/data' },
    offeringsIntro: 'Four areas, from choosing software to growing on it.',
    offerings: [
      { title: 'Software Implementation', desc: 'We choose and set up software that fits how your business already works.' },
      { title: 'Business Process Automation', desc: 'We take repetitive manual work off your team’s hands.' },
      { title: 'AI & Data Systems', desc: 'We organise your data and use AI where it helps you decide faster.' },
      { title: 'Digital Infrastructure & Scalability', desc: 'We build systems that keep working as the business gets bigger.' },
    ],
    steps: [
      { num: '01', title: 'Assess', desc: 'We look at your current systems and your team’s skills to find the gaps.' },
      { num: '02', title: 'Define', desc: 'We decide which technology suits your work and your plans.' },
      { num: '03', title: 'Roadmap', desc: 'We set out the work in stages, with dates and people.' },
      { num: '04', title: 'Implement', desc: 'We put the systems in and train the people who will use them.' },
      { num: '05', title: 'Optimize', desc: 'We keep checking and improving how it all runs.' },
    ],
  },
  {
    slug: 'i3-studios',
    name: 'i3 Studios',
    shortName: 'i3 Studios',
    category: 'Creative Production & Marketing',
    tagline: 'We build brands, make photos and films, and run the marketing that brings customers in.',
    description: 'Branding, media and marketing that tell your story and bring customers in.',
    calendlyUrl: 'https://calendly.com/connectwithmaison',
    overviewParagraphs: [
      'A good business can still go unnoticed if it can’t tell its story. i3 Studios gives businesses the brand, photos and film to be seen and understood.',
      'We cover everything from a first logo to regular content. Then we help the right customers see it, and work with your team on marketing and sales.',
    ],
    offeringsIntro: 'From how your business looks to how it wins customers.',
    offeringGroups: [
      { title: 'Creative production', offerings: ['Brand Identity & Design', 'Photography & Videography', 'Media Production', 'Digital Content Strategy'] },
      { title: 'Marketing and growth', offerings: ['Brand Strategy & Positioning', 'Customer Acquisition & Demand Generation', 'Digital & Performance Marketing', 'Sales Enablement & Growth Advisory'] },
    ],
    offerings: [
      { title: 'Brand Identity & Design', desc: 'A logo, colours and type that make your business easy to recognise.' },
      { title: 'Photography & Videography', desc: 'Photos and film of your business, your people and your products.' },
      { title: 'Media Production', desc: 'Promotional films, documentaries and campaigns, from planning to final edit.' },
      { title: 'Digital Content Strategy', desc: 'A plan for what to post, where and when, so people keep seeing you.' },
      { title: 'Brand Strategy & Positioning', desc: 'We help you decide who you serve, what you stand for and why customers should pick you.' },
      { title: 'Customer Acquisition & Demand Generation', desc: 'We set up the channels that bring the right customers to you, month after month.' },
      { title: 'Digital & Performance Marketing', desc: 'We run online campaigns and keep adjusting them, so your budget goes to what works.' },
      { title: 'Sales Enablement & Growth Advisory', desc: 'We give your sales team the words, tools and steps they need to close more sales.' },
    ],
    steps: [
      { num: '01', title: 'Understand', desc: 'We learn your business, your audience and the story you need to tell.' },
      { num: '02', title: 'Concept', desc: 'We agree how the work should look and feel.' },
      { num: '03', title: 'Produce', desc: 'We shoot, design and make it.' },
      { num: '04', title: 'Refine', desc: 'We edit until it does your business justice.' },
      { num: '05', title: 'Deploy', desc: 'We hand it over ready for each place you’ll use it.' },
    ],
    serviceCategories: [
      {
        title: 'Content Production',
        items: ['Brand photography', 'Corporate/event photography', 'Videography', 'Short-form video / Reels / TikToks', 'Event coverage', 'Product/lifestyle content', 'Behind-the-scenes content'],
      },
      {
        title: 'Post-Production',
        items: ['Video editing', 'Motion graphics', 'Color grading', 'Social-media edits', 'Long-form → short-form repurposing', 'Graphic design'],
      },
      {
        title: 'Social Media Management',
        items: ['Content strategy', 'Content calendars', 'Platform management', 'Posting & scheduling', 'Community management', 'Captions/copywriting', 'Performance reporting'],
      },
      {
        title: 'Creative Strategy',
        items: ['Content ideation', 'Campaign concepts', 'Brand storytelling', 'Creative direction', 'Content systems', 'Social-media growth strategy'],
      },
      {
        title: 'Brand & Campaign Content',
        items: ['Campaign development', 'Product launches', 'Brand activations', 'Promotional campaigns', 'Event campaigns', 'Brand photography/video packages'],
      },
      {
        title: 'Event Media',
        items: ['Event photography', 'Event videography', 'Same-day/social-first content', 'Speaker/interview content', 'Event recap videos', 'Social-media coverage'],
      },
      {
        title: 'Design & Brand Assets',
        items: ['Social-media graphics', 'Carousels', 'Posters', 'Presentation/marketing materials', 'Digital campaign assets', 'Visual identity support'],
      },
    ],
  },
  {
    slug: 'impact360',
    name: 'Impact360',
    shortName: 'Impact360',
    category: 'Ecosystem Development & Opportunity Access',
    tagline: 'We bring opportunity to towns outside the big cities.',
    description: 'Connecting entrepreneurs and investors across Africa.',
    calendlyUrl: 'https://calendly.com/o-maxwellgad',
    overviewParagraphs: [
      'Too much support for founders sits in one or two big cities. Impact360 takes it to other towns.',
      'Through roadshows, founder communities, research and training, we find promising businesses and connect them with mentors, investors and each other.',
    ],
    related: { label: 'How we build communities', href: '/infrastructure/community' },
    offeringsIntro: 'Four programmes, from first idea to funding.',
    offerings: [
      { title: 'Business Incubation Program', desc: 'Mentorship, legal setup and early resources to turn an idea into a working business.' },
      { title: 'Startup Acceleration Track', desc: 'Investor preparation, growth coaching and mentors for young businesses that are ready to grow.' },
      { title: 'Decentralized Innovation Hubs', desc: 'Support, bootcamps and programmes brought to founders in towns that usually miss out.' },
      { title: 'Events, Bootcamps & Meetups', desc: 'Practical training, and a chance to meet other people building something.' },
    ],
    steps: [
      { num: '01', title: 'Discover', desc: 'We look for founders and businesses outside the usual centres.' },
      { num: '02', title: 'Connect', desc: 'We introduce them to other founders, mentors and partners.' },
      { num: '03', title: 'Activate', desc: 'We bring roadshows and training to their town.' },
      { num: '04', title: 'Route', desc: 'When a business is ready, we pass it to the TOIG agency that can help next.' },
      { num: '05', title: 'Scale', desc: 'We stay in touch as the business grows.' },
    ],
  },
];

export type Tone = 'prepare' | 'build' | 'grow' | 'group';

/** How the five agencies fit together: the order in which a town meets them. */
export const stages = [
  { tone: 'prepare' as Tone, title: 'Prepare the town', text: 'Bring founders, business owners and local leaders together, so there is a community ready to run what gets built.', slugs: ['impact360', 'i3x-events'] },
  { tone: 'build' as Tone, title: 'Build what it needs', text: 'Work out what is holding businesses back, then put in the infrastructure and the systems to run it.', slugs: ['i3-launchpad', 'itek'] },
  { tone: 'grow' as Tone, title: 'Help its businesses grow', text: 'Help local businesses find customers and tell their story well.', slugs: ['i3-studios'] },
].map((s) => ({ ...s, agencies: s.slugs.map((slug) => agencies.find((a) => a.slug === slug)!) }));

/** The stage an agency works in, and so its colour (see the tones in globals.css) */
export function stageOf(slug: string) {
  return stages.find((s) => s.slugs.includes(slug));
}

export function getAgency(slug: string): Agency | undefined {
  return agencies.find(a => a.slug === slug);
}
