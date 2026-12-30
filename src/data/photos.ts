// Every photo used on the public pages, with its description, in one place.
export interface PhotoData {
  src: string;
  alt: string;
  /** Which part of the photo to keep when it is cropped */
  position?: string;
}

export const photos = {
  // On the sugarcane farm
  field: { src: '/field/sugarcane-field.jpg', alt: 'Sugarcane fields under a wide sky' },
  reservoirGroup: { src: '/field/reservoir-group.jpg', alt: 'The TOIG team with farmers beside a newly dug water reservoir on a sugarcane farm', position: '50% 80%' },
  reservoirEdge: { src: '/field/reservoir-edge.jpg', alt: 'Three people standing at the edge of the reservoir in a sugarcane field', position: '100% 80%' },
  caneRows: { src: '/field/cane-rows.jpg', alt: 'Rows of sugarcane beside a drainage ditch' },
  fieldVisit: { src: '/field/field-visit.jpg', alt: 'A team member pointing across the sugarcane during a farm visit', position: '100% 80%' },
  farmRoad: { src: '/field/farm-road.jpg', alt: 'A dirt road running past the sugarcane farm, with people walking in the distance' },

  // At community sessions
  roundTable: { src: '/photo/S43A0049.jpg', alt: 'Founders in discussion, seated in a circle' },
  fullRoom: { src: '/photo/S43A9123.jpg', alt: 'A full room watching a panel discussion' },
  groupPhoto: { src: '/photo/S43A3804.jpg', alt: 'Members of the Impact360 community gathered for a group photo', position: '50% 60%' },
  panel: { src: '/photo/S43A3774.jpg', alt: 'Four speakers on an Impact360 panel' },
  speakerSeated: { src: '/photo/S43A9142.jpg', alt: 'A speaker raising a hand while talking to the audience' },
  hallReady: { src: '/photo/S43A9039.jpg', alt: 'An event hall set up with rows of red and black chairs' },
  question: { src: '/photo/S43A9196.jpg', alt: 'A man standing to speak during a community session' },
  audience: { src: '/photo/S43A9091.jpg', alt: 'Young men listening closely at a community session' },
  smile: { src: '/images/DSC_2662.jpg', alt: 'A woman smiling in the audience at a community session' },
  listening: { src: '/images/DSC_2565.jpg', alt: 'A woman making a point in a group conversation' },
  workshop: { src: '/images/_DSC2948.jpg', alt: 'A woman presenting beside a screen at a workshop' },
  sharedLaugh: { src: '/images/_DSC2917.jpg', alt: 'Two people smiling in the audience while a woman stands to speak' },
  readingTogether: { src: '/images/_DSC9926.jpg', alt: 'A woman and a man working through something together at a session' },
  twoSpeakers: { src: '/images/_DSC0139.jpg', alt: 'Two speakers on stage, one raising a hand', position: '30% 50%' },
  thinking: { src: '/images/DSC_2759.jpg', alt: 'A man in a jacket listening with his hands together' },
  crowd: { src: '/images/DSC_2639.jpg', alt: 'People seated close together at a community session' },
  neighbours: { src: '/images/DSC_2608.jpg', alt: 'People in the audience leaning in to listen' },
  friends: { src: '/images/hero_images/Consult1.jpg', alt: 'Two women laughing together at a community event' },
  leaningIn: { src: '/images/hero_images/DSC_2566.jpg', alt: 'A man in a polo shirt reaching across during a discussion' },
  smallGroup: { src: '/photo/S43A0051.jpg', alt: 'Two men in close conversation in a small group' },
  townPanel: { src: '/photo/S43A1930.jpg', alt: 'An audience facing a panel at an Impact360 event', position: '50% 72%' },
  storyteller: { src: '/photo/S43A9154.jpg', alt: 'A woman telling her story into a microphone' },
  presenter: { src: '/images/_DSC0150.jpg', alt: 'A man speaking into a microphone in front of a screen' },

  // At work
  qrScan: { src: '/photo/S43A9204.jpg', alt: 'Hands holding a phone that is scanning a QR code' },
  interview: { src: '/photo/S43A9217.jpg', alt: 'A man being filmed on phones during an interview' },
  guest: { src: '/photo/S43A3792.jpg', alt: 'A woman smiling in front of the Impact360 banner' },
  host: { src: '/photo/S43A3789.jpg', alt: 'A man speaking into a microphone in front of an Impact360 banner' },
  crew: { src: '/i3Studios/S43A3874.jpg', alt: 'Two camera operators reviewing their footage' },
  filming: { src: '/i3Studios/S43A1971.jpg', alt: 'A camera operator filming a session' },
  onStage: { src: '/i3Studios/S43A9136.jpg', alt: 'A speaker on stage, photographed from the audience' },
  photographer: { src: '/i3Studios/S43A9115.jpg', alt: 'A photographer sitting on a stage, checking shots' },
  phoneFilming: { src: '/i3Studios/S43A9214.jpg', alt: 'A phone recording a man as he speaks' },
} satisfies Record<string, PhotoData>;
