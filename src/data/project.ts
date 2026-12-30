import { photos } from './photos';

/** Opens the enquiry form with the project option already chosen */
export const startProjectHref = '/work-with-us?interest=getting-my-project-funded#get-in-touch';

// TOIG's first published project. Facts still to come (town, acreage, start
// date, measured results) are left out of the page until they are confirmed.
export const irrigation = {
  href: '/projects/sugarcane-irrigation',
  title: 'Irrigation for a sugarcane farm',
  summary: 'An on-farm water reservoir and irrigation system, so the farm no longer depends on rain alone.',
  tags: 'Agriculture · Water and irrigation',
  status: 'In progress: installation under way',
  photo: photos.reservoirEdge,
  /** Where the work stands; each line matches one of i3 Launchpad's five steps */
  timeline: [
    ['Site assessment', 'Done'],
    ['Design and costing', 'Done'],
    ['Installation', 'In progress'],
    ['Training and handover', 'Next'],
    ['Six-month results', 'After handover'],
  ],
  /** What gets published six months after handover */
  measures: [
    ['Acres irrigated', 'How much of the farm the system reaches'],
    ['Months to harvest', 'Before irrigation and after it'],
    ['Cane yield', 'The change once water is reliable'],
  ],
};
