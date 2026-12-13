/**
 * Curated Wedding Stills & Cinema Reels Configuration
 * ======================================================
 * Add or replace entries here as Deepak provides new photographs
 * or highlight videos/reels in portrait (`aspect: 'portrait'`) or
 * landscape (`aspect: 'landscape'`) orientation.
 *
 * Powers the homepage Works Bento (`WorksGallerySection`), About masthead,
 * and the Visual Archive section inside `/stories`.
 */

import type { LocalizedWorkItem } from '@/lib/works';

export interface RawWorkConfigItem {
  id: string;
  titleEn: string;
  titleOr: string;
  category:
    | 'mandap_rituals'
    | 'candid_portraiture'
    | 'twilight_celebration'
    | 'cinematic_reels'
    | 'analog_stills';
  mediaType?: 'image' | 'video';
  aspect: 'portrait' | 'landscape' | 'square';
  src: string;
  poster?: string;
  objectPosition?: string;
  filmStock: string;
  locationEn: string;
  locationOr: string;
  isFeatured: boolean;
  sortOrder: number;
}

export const worksArchiveConfig: RawWorkConfigItem[] = [
  {
    id: 'work-mandap-1',
    titleEn: 'Sacred Vedic Mandap & Sindoor Daan in Puri',
    titleOr: 'ପୁରୀର ପବିତ୍ର ବେଦୀ ଓ ସିନ୍ଦୂର ଦାନ ମୁହୂର୍ତ୍ତ',
    category: 'mandap_rituals',
    mediaType: 'image',
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed.jpg',
    objectPosition: 'object-center',
    filmStock: 'Kodak Portra 400 Color Film',
    locationEn: 'Puri, Odisha',
    locationOr: 'ପୁରୀ, ଓଡ଼ିଶା',
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: 'work-mandap-2',
    titleEn: 'Saptapadi Sacred Agni Circumambulation',
    titleOr: 'ସପ୍ତପଦୀ ପବିତ୍ର ଅଗ୍ନି ପ୍ରଦକ୍ଷିଣ',
    category: 'mandap_rituals',
    mediaType: 'image',
    aspect: 'landscape',
    src: '/assets/images/Landing.png',
    objectPosition: 'object-[50%_20%]',
    filmStock: 'Natural Available Mandap Light',
    locationEn: 'Sambalpur, Odisha',
    locationOr: 'ସମ୍ବଲପୁର, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 2,
  },
  {
    id: 'work-mandap-3',
    titleEn: 'Hastaganthi & Seven Sacred Vows in Bhubaneswar',
    titleOr: 'ଭୁବନେଶ୍ୱରରେ ପବିତ୍ର ହସ୍ତଗଣ୍ଠି ଓ ବୈଦିକ ଶପଥ',
    category: 'mandap_rituals',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed5.jpg',
    objectPosition: 'object-[50%_85%]',
    filmStock: 'Fuji 400H Color Palette',
    locationEn: 'Bhubaneswar, Odisha',
    locationOr: 'ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା',
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: 'work-portrait-1',
    titleEn: 'Candid Haldi Laughter & Khandua Silk Alta Details',
    titleOr: 'ହଳଦୀର ହସଖୁସି ଓ ଖଣ୍ଡୁଆ ପାଟ ଅଳତା ସାଜ',
    category: 'candid_portraiture',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed2.jpg',
    objectPosition: 'object-[50%_20%]',
    filmStock: '35mm Prime Lens',
    locationEn: 'Cuttack, Odisha',
    locationOr: 'କଟକ, ଓଡ଼ିଶା',
    isFeatured: true,
    sortOrder: 4,
  },
  {
    id: 'work-portrait-2',
    titleEn: 'Bride Shringar & Silver Filigree Mathamani',
    titleOr: 'କଟକର ତାରାକସି ମଥାମଣି ଓ କନ୍ୟା ଶୃଙ୍ଗାର',
    category: 'candid_portraiture',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed3.jpg',
    objectPosition: 'object-top',
    filmStock: 'Kodak Portra 160 Soft Skin Tone',
    locationEn: 'Cuttack, Odisha',
    locationOr: 'କଟକ, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 5,
  },
  {
    id: 'work-portrait-3',
    titleEn: 'Quiet Maternal Blessing Before the Mandap',
    titleOr: 'ବେଦୀକୁ ଯିବା ପୂର୍ବରୁ ମାଆଙ୍କ ସ୍ନେହଭରା ଆଶୀର୍ବାଦ',
    category: 'candid_portraiture',
    mediaType: 'image',
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed9.jpg',
    objectPosition: 'object-[50%_38%]',
    filmStock: '35mm Ambient Tones',
    locationEn: 'Angul, Odisha',
    locationOr: 'ଅନୁଗୁଳ, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 6,
  },
  {
    id: 'work-celebration-1',
    titleEn: 'High-Energy Evening Baraat & Brass Band in Cuttack',
    titleOr: 'କଟକର ଉତ୍ସାହଭରା ବରଯାତ୍ରୀ ଓ ବାଜା-ରୋଶଣୀ',
    category: 'twilight_celebration',
    mediaType: 'image',
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed8.jpg',
    objectPosition: 'object-[50%_40%]',
    filmStock: 'Cinematic 4K 60fps Prime',
    locationEn: 'Cuttack, Odisha',
    locationOr: 'କଟକ, ଓଡ଼ିଶା',
    isFeatured: true,
    sortOrder: 7,
  },
  {
    id: 'work-celebration-2',
    titleEn: 'Grand Reception Stage along the Mahanadi Riverfront',
    titleOr: 'ମହାନଦୀ କୂଳରେ ରାଜକୀୟ ରିସେପ୍ସନ୍ ସମାରୋହ',
    category: 'twilight_celebration',
    mediaType: 'image',
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed.jpg',
    filmStock: 'Low-light Prime Lens',
    locationEn: 'Cuttack, Odisha',
    locationOr: 'କଟକ, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 8,
  },
  {
    id: 'work-celebration-3',
    titleEn: 'Family Folk Dance & Twilight Sparklers Celebration',
    titleOr: 'ସନ୍ଧ୍ୟା ଆତସବାଜି ଓ ପରିବାରର ଖୁସି ନୃତ୍ୟ',
    category: 'twilight_celebration',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed4.jpg',
    objectPosition: 'object-[50%_20%]',
    filmStock: 'Cinematic Ambient Light',
    locationEn: 'Balasore, Odisha',
    locationOr: 'ବାଲେଶ୍ୱର, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 9,
  },
  {
    id: 'work-reels-1',
    titleEn: 'Sunset Marine Drive Pre-Wedding Story along Konark',
    titleOr: 'କୋଣାର୍କ ମେରାଇନ୍ ଡ୍ରାଇଭ୍ ସୂର୍ଯ୍ୟାସ୍ତ କପଲ୍ କାହାଣୀ',
    category: 'cinematic_reels',
    mediaType: 'image',
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed9.jpg',
    filmStock: '35mm Analog Prime & 4K Reel',
    locationEn: 'Konark Coastline, Odisha',
    locationOr: 'କୋଣାର୍କ, ଓଡ଼ିଶା',
    isFeatured: true,
    sortOrder: 10,
  },
  {
    id: 'work-reels-2',
    titleEn: 'Golden Hour Beach Stroll in Puri',
    titleOr: 'ପୁରୀ ସମୁଦ୍ରକୂଳରେ ଗୋଲ୍ଡେନ୍ ଆୱାର୍ କପଲ୍ ସୁଟ୍',
    category: 'cinematic_reels',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed6.jpg',
    objectPosition: 'object-[50%_62%]',
    filmStock: '4K 60fps Drone & Prime',
    locationEn: 'Puri, Odisha',
    locationOr: 'ପୁରୀ, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 11,
  },
  {
    id: 'work-reels-3',
    titleEn: 'Temple Heritage Shadows at Dhauli Peace Pagoda',
    titleOr: 'ଧଉଳି ଶାନ୍ତିସ୍ତୂପରେ ଐତିହ୍ୟ ଫଟୋଗ୍ରାଫି',
    category: 'cinematic_reels',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed5.jpg',
    filmStock: 'Architectural Prime & 4K Reel',
    locationEn: 'Bhubaneswar, Odisha',
    locationOr: 'ଭୁବନେଶ୍ୱର, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 12,
  },
  {
    id: 'work-analog-1',
    titleEn: 'Vintage 35mm Monochrome Vidaai Moment',
    titleOr: '୩୫mm ବ୍ଲାକ୍-ଆଣ୍ଡ-ହ୍ୱାଇଟ୍ କନ୍ୟା ବିଦାୟ ସ୍ମୃତି',
    category: 'analog_stills',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed7.jpg',
    objectPosition: 'object-[50%_60%]',
    filmStock: 'Kodak Tri-X 400 Monochrome Film',
    locationEn: 'Jajpur, Odisha',
    locationOr: 'ଯାଜପୁର, ଓଡ଼ିଶା',
    isFeatured: true,
    sortOrder: 13,
  },
  {
    id: 'work-analog-2',
    titleEn: 'Grain & Silk: 35mm Kodak Portra Bridal Stills',
    titleOr: '୩୫mm କୋଡାକ୍ ପୋର୍ଟ୍ରାରେ କନ୍ୟା ପୋଟ୍ରେଟ୍',
    category: 'analog_stills',
    mediaType: 'image',
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed2.jpg',
    filmStock: 'Kodak Portra 800 Natural Grain',
    locationEn: 'Puri, Odisha',
    locationOr: 'ପୁରୀ, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 14,
  },
  {
    id: 'work-analog-3',
    titleEn: 'Analog Father-Daughter Tearful Embrace',
    titleOr: 'ବାପା ଓ ଝିଅଙ୍କ ଭାବବିହ୍ୱଳ ଆଲିଙ୍ଗନ',
    category: 'analog_stills',
    mediaType: 'image',
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed8.jpg',
    filmStock: 'Ilford HP5 Plus Monochrome',
    locationEn: 'Rourkela, Odisha',
    locationOr: 'ରାଉରକେଲା, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 15,
  },
];

export function getWorksFromConfig(locale: string = 'en'): LocalizedWorkItem[] {
  const isOr = locale === 'or';
  return [...worksArchiveConfig]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((item) => {
      const aspect = item.aspect || 'portrait';
      const title = isOr ? item.titleOr : item.titleEn;
      const location = isOr ? item.locationOr : item.locationEn;
      const aspectRatio = aspect === 'landscape' ? '16/9' : aspect === 'square' ? '1/1' : '4/5';

      return {
        id: item.id,
        title,
        category: item.category,
        mediaType: item.mediaType || 'image',
        aspect,
        aspectRatio,
        src: item.src,
        poster: item.poster,
        objectPosition: item.objectPosition,
        filmStock: item.filmStock,
        location,
        descriptor: `${item.filmStock} • ${location}`,
        isFeatured: item.isFeatured,
        sortOrder: item.sortOrder,
      };
    });
}
