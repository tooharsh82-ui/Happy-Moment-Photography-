export type ServiceFilterGroup =
  | 'All (26)'
  | 'Weddings'
  | 'Portraits & Glamour'
  | 'Celebrations & Events'
  | 'Studio & Printing';

export interface ServiceItem {
  number: string;
  title: string;
  category: 'WEDDINGS' | 'CELEBRATIONS' | 'PORTRAITS' | 'STUDIO';
  filterGroup: Exclude<ServiceFilterGroup, 'All (26)'>;
  description: string;
}

export const SERVICE_FILTERS: ServiceFilterGroup[] = [
  'All (26)',
  'Weddings',
  'Portraits & Glamour',
  'Celebrations & Events',
  'Studio & Printing',
];

export const servicesList: ServiceItem[] = [
  {
    number: '01',
    title: 'Bridal Photography',
    category: 'WEDDINGS',
    filterGroup: 'Weddings',
    description:
      'Timeless bridal portraits capturing grace, heirloom ornamentation, and quiet anticipation before the ceremony.',
  },
  {
    number: '02',
    title: 'Candid Shots',
    category: 'CELEBRATIONS',
    filterGroup: 'Celebrations & Events',
    description:
      'Unscripted, genuine laughter and heartfelt glimpses that occur between the planned ceremonial moments.',
  },
  {
    number: '03',
    title: 'Wedding Photography',
    category: 'WEDDINGS',
    filterGroup: 'Weddings',
    description:
      'Comprehensive ceremonial documentation honoring the grandeur, sacred rituals, and emotional depth of your union.',
  },
  {
    number: '04',
    title: 'Portrait Photography',
    category: 'PORTRAITS',
    filterGroup: 'Portraits & Glamour',
    description:
      'Fine-art natural light and studio compositions focused on authentic character and enduring elegance.',
  },
  {
    number: '05',
    title: 'Pre-Wedding Shoots',
    category: 'WEDDINGS',
    filterGroup: 'Weddings',
    description:
      'Scenic, story-driven couple sessions tailored to your shared history and chemistry across curated locales.',
  },
  {
    number: '06',
    title: 'Cinematic Videography',
    category: 'CELEBRATIONS',
    filterGroup: 'Celebrations & Events',
    description:
      '4K filmic storytelling with balanced color grading, drone perspectives, and custom sound design.',
  },
  {
    number: '07',
    title: 'Destination Weddings',
    category: 'WEDDINGS',
    filterGroup: 'Weddings',
    description:
      'Multi-day coverage anywhere across India, adapting seamlessly to cultural heritage and grand venues.',
  },
  {
    number: '08',
    title: 'Weddings Candid',
    category: 'WEDDINGS',
    filterGroup: 'Weddings',
    description:
      'Stealthy, non-intrusive lens craft capturing genuine family embraces and celebratory joy as it unfolds.',
  },
  {
    number: '09',
    title: 'Traditional Photography',
    category: 'WEDDINGS',
    filterGroup: 'Weddings',
    description:
      'Classic ceremonial staging ensuring every family member and formal milestone is preserved with clarity.',
  },
  {
    number: '10',
    title: 'Maternity & Newborn',
    category: 'PORTRAITS',
    filterGroup: 'Portraits & Glamour',
    description:
      'Tender maternal glow and peaceful newborn portraits captured in hygienic, serene studio conditions.',
  },
  {
    number: '11',
    title: 'Kids & Baby Shoot',
    category: 'PORTRAITS',
    filterGroup: 'Portraits & Glamour',
    description:
      'Playful, patient sessions documenting childhood wonder, first milestones, and expressive innocence.',
  },
  {
    number: '12',
    title: 'Maternity Shoot',
    category: 'PORTRAITS',
    filterGroup: 'Portraits & Glamour',
    description:
      'Artfully styled solo and couple maternity sessions celebrating motherhood with refined grace.',
  },
  {
    number: '13',
    title: 'Glamour Photography',
    category: 'PORTRAITS',
    filterGroup: 'Portraits & Glamour',
    description:
      'High-fashion lighting, refined styling, and editorial magazine aesthetics tailored to your confidence.',
  },
  {
    number: '14',
    title: 'Glamour Shoot',
    category: 'PORTRAITS',
    filterGroup: 'Portraits & Glamour',
    description:
      'Custom creative sets, dramatic rim lighting, and runway-inspired direction in our Arrah studio.',
  },
  {
    number: '15',
    title: 'Individual Photography',
    category: 'PORTRAITS',
    filterGroup: 'Portraits & Glamour',
    description:
      'Distinctive creative portraits and artist profiles crafted with depth, poise, and tonal richness.',
  },
  {
    number: '16',
    title: 'Commercial Photography',
    category: 'STUDIO',
    filterGroup: 'Studio & Printing',
    description:
      'Visual assets for brands, architectural spaces, culinary arts, and campaigns with crisp editorial detail.',
  },
  {
    number: '17',
    title: 'Corporate Photography',
    category: 'STUDIO',
    filterGroup: 'Studio & Printing',
    description:
      'Polished executive headshots, company summit archives, and office lifestyle documentation.',
  },
  {
    number: '18',
    title: 'Event Photography',
    category: 'CELEBRATIONS',
    filterGroup: 'Celebrations & Events',
    description:
      'Anniversaries, milestone birthdays, cultural galas, and festive get-togethers captured end to end.',
  },
  {
    number: '19',
    title: 'Videography Services',
    category: 'CELEBRATIONS',
    filterGroup: 'Celebrations & Events',
    description:
      'High-definition video coverage for special occasions with multi-camera setups and crisp audio.',
  },
  {
    number: '20',
    title: 'Moment Photography',
    category: 'CELEBRATIONS',
    filterGroup: 'Celebrations & Events',
    description:
      'Dedicated capture of fleeting, deeply emotional split-second memories before they pass.',
  },
  {
    number: '21',
    title: 'Special Day',
    category: 'CELEBRATIONS',
    filterGroup: 'Celebrations & Events',
    description:
      'Bespoke full-day documentary coverage dedicated entirely to your milestone celebration.',
  },
  {
    number: '22',
    title: 'Photo Session',
    category: 'STUDIO',
    filterGroup: 'Studio & Printing',
    description:
      'Structured studio or outdoor creative sessions guided with ease, warmth, and natural direction.',
  },
  {
    number: '23',
    title: 'Personalized Services',
    category: 'STUDIO',
    filterGroup: 'Studio & Printing',
    description:
      'Tailored photography packages customized to your exact schedule, rituals, and family preferences.',
  },
  {
    number: '24',
    title: 'Wedding Planning',
    category: 'WEDDINGS',
    filterGroup: 'Weddings',
    description:
      'Visual timeline coordination and shot-list curation ensuring stress-free, unhurried ceremonies.',
  },
  {
    number: '25',
    title: 'Photo Printing',
    category: 'STUDIO',
    filterGroup: 'Studio & Printing',
    description:
      'Archival fine-art prints, premium layflat albums, and luxury canvas wall art.',
  },
  {
    number: '26',
    title: 'Instant Photo',
    category: 'STUDIO',
    filterGroup: 'Studio & Printing',
    description:
      'On-site instant keepsake prints and live photo booth stations for guests.',
  },
];
