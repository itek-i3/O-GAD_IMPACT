import { photos, type PhotoData } from '@/data/photos';

/** What each agency page shows beyond the agency's own details: its headings and its photos */
export interface PageContent {
  hero: PhotoData;
  /** The headline in two parts; the second is blue */
  title: [string, string];
  /** Photos beside the introduction, and how they are arranged */
  collage: { layout: 'mosaic' | 'strip' | 'path' | 'grid' | 'single'; photos: PhotoData[]; captions?: string[] };
  servicesTitle: string;
  /** One per service, in order. Without photos the services are plain cards. */
  servicePhotos?: PhotoData[];
  stepsTitle: string;
  /** Steps climb from left to right */
  climbing?: boolean;
  closing: { text: string; photo: PhotoData };
}

export const pageContent: Record<string, PageContent> = {
  'i3-studios': {
    hero: { ...photos.phoneFilming, position: '50% 42%' },
    title: ['Stories told', 'with craft'],
    collage: { layout: 'mosaic', photos: [photos.crew, photos.filming, photos.onStage] },
    servicesTitle: 'Our disciplines',
    stepsTitle: 'Our approach',
    closing: { text: 'Creative production built to serve the business behind it.', photo: photos.photographer },
  },
  'i3x-events': {
    hero: { ...photos.host, position: '50% 30%' },
    title: ['Where business', 'meets opportunity'],
    collage: { layout: 'strip', photos: [photos.hallReady, photos.speakerSeated, photos.audience] },
    servicesTitle: 'Every event, engineered',
    servicePhotos: [photos.fullRoom, { ...photos.panel, position: '12% 50%' }, photos.townPanel, { ...photos.twoSpeakers, position: '62% 50%' }],
    stepsTitle: 'Run of show',
    closing: { text: 'Every event is built around a business result, not just an agenda.', photo: photos.crowd },
  },
  'i3-launchpad': {
    hero: { ...photos.groupPhoto, position: '50% 68%' },
    title: ['From idea to', 'scalable business'],
    collage: { layout: 'path', photos: [photos.roundTable, photos.readingTogether, photos.reservoirGroup], captions: ['Find the problem', 'Plan the fix', 'Build it together'] },
    servicesTitle: 'Every stage, covered',
    servicePhotos: [photos.question, photos.workshop, photos.leaningIn, photos.fieldVisit],
    stepsTitle: 'The growth path',
    climbing: true,
    closing: { text: 'We don’t hand over a strategy deck and walk away. We stay for the build.', photo: photos.field },
  },
  itek: {
    hero: { ...photos.qrScan, position: '50% 50%' },
    title: ['Technology as', 'infrastructure'],
    collage: { layout: 'grid', photos: [photos.presenter, photos.interview, photos.workshop, photos.listening] },
    servicesTitle: 'Every system, engineered',
    stepsTitle: 'Our approach',
    closing: { text: 'Technology put in to help a business grow, not to add another cost.', photo: photos.neighbours },
  },
  impact360: {
    hero: { ...photos.fullRoom, position: '50% 60%' },
    title: ['Opportunity without', 'geography'],
    collage: { layout: 'single', photos: [photos.smallGroup] },
    servicesTitle: 'Our offerings',
    servicePhotos: [photos.listening, photos.sharedLaugh, photos.townPanel, photos.friends],
    stepsTitle: 'Our approach',
    closing: { text: 'Where businesses first connect to the group.', photo: photos.groupPhoto },
  },
};

/** Behind each of i3 Studios’ service cards, in order */
export const studioCards: PhotoData[] = [photos.crew, photos.filming, photos.phoneFilming, photos.storyteller, photos.photographer, photos.onStage, photos.interview];
