import img01 from '../../images/0 (1).webp';
import img02 from '../../images/1 (1).webp';
import img03 from '../../images/4 (1).webp';
import img04 from '../../images/3 (1).webp';
import img05 from '../../images/7 (1).webp';
import img06 from '../../images/6 (1).webp';
import img07 from '../../images/5 (1).webp';
import img08 from '../../images/9 (1).webp';
import img09 from '../../images/12 (1).webp';
import img10 from '../../images/11 (1).webp';
import img11 from '../../images/15 (1).webp';
import img12 from '../../images/14 (1).webp';
import img13 from '../../images/13 (1).webp';

export type GalleryCategory = 'WEDDINGS' | 'PORTRAITS' | 'CANDID' | 'EVENTS' | 'PRE-WEDDING';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  size: 'featured' | 'wide' | 'tall' | 'standard';
  subtitle?: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: '01',
    title: 'Royal Wedding Union',
    category: 'WEDDINGS',
    src: img01,
    alt: 'Royal Wedding Union - Groom in ivory sherwani and bride in embroidered crimson lehenga',
    size: 'featured',
    subtitle:
      'Full-length wedding portrait beneath glowing ceremonial lights, capturing intricate zardozi craftsmanship and timeless devotion in Arrah.',
  },
  {
    id: '02',
    title: 'Henna & Kaleere Gaze',
    category: 'PORTRAITS',
    src: img02,
    alt: 'Henna & Kaleere Gaze - Bridal portrait with henna-adorned hands, chooda bangles, and kaleere',
    size: 'wide',
  },
  {
    id: '03',
    title: 'Groom’s Quiet Anticipation',
    category: 'CANDID',
    src: img03,
    alt: 'Groom’s Quiet Anticipation - Candid groom portrait in embroidered cream sherwani and turban',
    size: 'standard',
  },
  {
    id: '04',
    title: 'Window Light Bridal Portrait',
    category: 'PORTRAITS',
    src: img04,
    alt: 'Window Light Bridal Portrait - Dramatic side-lit bride in red lehenga and emerald kundan jewelry',
    size: 'standard',
  },
  {
    id: '05',
    title: 'Playful Mehndi Candid',
    category: 'CANDID',
    src: img05,
    alt: 'Playful Mehndi Candid - Bride in green saree with intricate henna adjusting aviator sunglasses',
    size: 'tall',
  },
  {
    id: '06',
    title: 'Traditional Heritage Vows',
    category: 'WEDDINGS',
    src: img06,
    alt: 'Traditional Heritage Vows - Couple portrait in traditional white and saffron wedding attire',
    size: 'tall',
  },
  {
    id: '07',
    title: 'Radiant Velvet Bride',
    category: 'PORTRAITS',
    src: img07,
    alt: 'Radiant Velvet Bride - Studio portrait of smiling bride in maroon velvet shawl and embroidered veil',
    size: 'tall',
  },
  {
    id: '08',
    title: 'Mehndi Celebration & Dance',
    category: 'EVENTS',
    src: img08,
    alt: 'Mehndi Celebration & Dance - Bride showcasing full-arm henna against festive marigold backdrop',
    size: 'wide',
    subtitle:
      'Joyous mehndi festivities filled with intricate henna artistry, floral backdrops, and radiant bridal laughter.',
  },
  {
    id: '09',
    title: 'Sacred Ritual Shower',
    category: 'WEDDINGS',
    src: img09,
    alt: 'Sacred Ritual Shower - Intimate wedding ceremony blessing with bride and groom in traditional attire',
    size: 'wide',
    subtitle:
      'A deeply moving wedding ritual sealed with ancestral blessings and dramatic ceremonial light.',
  },
  {
    id: '10',
    title: 'Maang Tikka Poise',
    category: 'PORTRAITS',
    src: img10,
    alt: 'Maang Tikka Poise - Side-profile bridal portrait adjusting maang tikka and bangles',
    size: 'tall',
  },
  {
    id: '11',
    title: 'Sacred Sindoor Moment',
    category: 'CANDID',
    src: img11,
    alt: 'Sacred Sindoor Moment - Candid wedding ritual of sindoor application with joyful bride',
    size: 'tall',
  },
  {
    id: '12',
    title: 'Floral Veil Glance',
    category: 'PORTRAITS',
    src: img12,
    alt: 'Floral Veil Glance - Smiling bride framed softly through pink floral foreground bokeh',
    size: 'tall',
  },
  {
    id: '13',
    title: 'Serene Bridal Grace',
    category: 'PORTRAITS',
    src: img13,
    alt: 'Serene Bridal Grace - Close-up bridal portrait with delicate henna, nath, and embroidered veil',
    size: 'tall',
  },
];
