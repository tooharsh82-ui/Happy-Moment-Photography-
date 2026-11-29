import { galleryItems } from './gallery';
import { siteImages } from './siteImages';

export { galleryItems, siteImages };

export const mediaConfig = {
  site: {
    heroMain: siteImages.heroMain.src,
    heroSecondary: siteImages.heroSecondary.src,
    aboutMain: siteImages.aboutMain.src,
    aboutCollage: siteImages.aboutCollage.src,
  },
  gallery: galleryItems.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    src: item.src,
  })),
};
