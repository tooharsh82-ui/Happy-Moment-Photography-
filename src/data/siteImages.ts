import { galleryItems } from './gallery';
import heroMainImg from '../../images/0 (1).webp';
import heroSecondaryImg from '../../images/2 (1).webp';
import aboutMainImg from '../../images/8 (1).webp';

export const siteImages = {
  heroMain: {
    ...galleryItems[0],
    src: heroMainImg,
  },
  heroSecondary: {
    ...galleryItems[1],
    src: heroSecondaryImg,
  },
  aboutMain: {
    id: 'about-main',
    title: 'Boundless Love Story',
    category: 'PRE-WEDDING' as const,
    src: aboutMainImg,
    alt: 'Boundless Riverbank Couple Portrait - Happy Moment Photography',
    size: 'tall' as const,
  },
  aboutCollage: galleryItems[3],
};
