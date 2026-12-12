/**
 * Centralized Landing Page Media & Editorial Placeholders
 * ========================================================
 * Replace `src` values with your actual image or video paths
 * (e.g., '/assets/videos/mandap-film.mp4' or '/assets/images/bride.jpg').
 *
 * Supported aspect ratios: '21/9' | '16/9' | '3/2' | '4/3' | '1/1' | '4/5' | '9/16'
 * Supported types: 'image' | 'video'
 */

import { LocalizedPortfolioItem } from '@/lib/portfolio';

export type MediaType = 'image' | 'video';
export type AspectRatioToken = '21/9' | '16/9' | '16/10' | '3/2' | '4/3' | '1/1' | '4/5' | '3/4' | '9/16';

export interface MediaConfigSlot {
  id: string;
  type: MediaType;
  src: string;
  poster?: string;
  aspectRatio: AspectRatioToken;
  altEn: string;
  altOr: string;
  objectPosition?: string;
}

export const landingMediaConfig = {
  /**
   * Section 2: Works & Cinema Bento Showcase
   * Includes a 16:9 widescreen highlight film, two 9:16 portrait reels,
   * and curated editorial stills arranged in an adaptive Bento Grid.
   */
  works: {
    featuredCinema: {
      id: 'works-featured-cinema',
      type: 'video' as MediaType,
      src: '', // Replace with 16:9 4K wedding highlight film (.mp4)
      poster: '',
      aspectRatio: '16/9' as AspectRatioToken,
      altEn: 'Cinematic 4K Odia Wedding Highlight Film across Cuttack and Puri',
      altOr: 'କଟକ ଓ ପୁରୀରେ ସୁଟ୍ ହୋଇଥିବା 4K ଓଡ଼ିଆ ବାହାଘର ସିନେମା ଭିଡିଓ',
    },
    portraitReels: [
      {
        id: 'works-reel-1',
        type: 'video' as MediaType,
        src: '', // Replace with 9:16 vertical reel (.mp4)
        poster: '',
        aspectRatio: '9/16' as AspectRatioToken,
        altEn: 'Sacred Odia Bridal Khandua Pata & Alta Rituals Vertical Reel',
        altOr: 'ଖଣ୍ଡୁଆ ପାଟ ଓ କନ୍ୟା ଅଳତା ଶୃଙ୍ଗାର ଭର୍ଟିକାଲ୍ ଭିଡିଓ ରିଲ୍',
      },
      {
        id: 'works-reel-2',
        type: 'video' as MediaType,
        src: '', // Replace with 9:16 vertical reel (.mp4)
        poster: '',
        aspectRatio: '9/16' as AspectRatioToken,
        altEn: 'High-Energy Cuttack Groom Baraat & Mandap Vows Vertical Reel',
        altOr: 'କଟକ ବରଯାତ୍ରୀ ଓ ବେଦୀ ସପ୍ତପଦୀ ଭର୍ଟିକାଲ୍ ଭିଡିଓ ରିଲ୍',
      },
    ],
  },

  /**
   * Section 3: Studio Philosophy & Approach (#about)
   * Pairs a 9:16 portrait video with a 16:9 landscape frame + 3 pillar frames.
   */
  philosophy: {
    leadPortraitVideo: {
      id: 'philosophy-portrait-video',
      type: 'video' as MediaType,
      src: '', // Replace with 9:16 portrait video of candid rituals
      poster: '',
      aspectRatio: '9/16' as AspectRatioToken,
      altEn: 'Unobtrusive candid wedding documentary filming during Mandap rituals',
      altOr: 'ବେଦୀ ପୂଜା ସମୟରେ ଶାନ୍ତ ଓ ସ୍ୱାଭାବିକ ଫଟୋଗ୍ରାଫି',
    },
    secondaryLandscape: {
      id: 'philosophy-secondary-landscape',
      type: 'image' as MediaType,
      src: '', // Replace with 16:9 or 3:2 landscape photograph
      aspectRatio: '16/9' as AspectRatioToken,
      altEn: 'Warm natural skin tones and family emotions at an Odia wedding',
      altOr: 'ପରିବାରର ଅସଲି ହସଖୁସି ଓ ସ୍ୱାଭାବିକ ରଙ୍ଗର ବାହାଘର ଫଟୋ',
    },
    pillars: [
      {
        id: 'philosophy-pillar-1',
        type: 'image' as MediaType,
        src: '', // Replace with 16:10 or 3:2 landscape image
        aspectRatio: '16/10' as AspectRatioToken,
        altEn: 'Respectful coverage of family elders and sacred Vedic vows',
        altOr: 'ବଡ଼ମାନଙ୍କୁ ସମ୍ମାନ ଦେଇ ବେଦୀ ରୀତିନୀତିର ଚିତ୍ରାୟନ',
      },
      {
        id: 'philosophy-pillar-2',
        type: 'video' as MediaType,
        src: '', // Replace with 16:10 landscape 4K cinema clip
        aspectRatio: '16/10' as AspectRatioToken,
        altEn: 'True-to-life 35mm film tones and 4K wedding cinematography',
        altOr: 'ଅସଲି ରଙ୍ଗ ଓ 4K ସିନେମା ଭିଡିଓ କ୍ୱାଲିଟି',
      },
      {
        id: 'philosophy-pillar-3',
        type: 'image' as MediaType,
        src: '', // Replace with 16:10 landscape image of heirloom album
        aspectRatio: '16/10' as AspectRatioToken,
        altEn: 'Handcrafted flushmount leather wedding album in wooden vault box',
        altOr: 'କାଠ ବକ୍ସ ସହ ହାତତିଆରି ଲେଦର୍ ବାହାଘର ଆଲବମ୍',
      },
    ],
  },

  /**
   * Section 4: Packages & Transparent Rates (#investment)
   * Media overrides for each signature package + album showcase video/image.
   */
  rates: {
    packageMedia: {
      'complete-both-sides-wedding': {
        id: 'rate-complete-both-sides',
        type: 'video' as MediaType,
        src: '', // Replace with 16:9 landscape video or image
        aspectRatio: '16/9' as AspectRatioToken,
        altEn: 'Complete Both Sides Odia Wedding Photography & 4K Cinema',
        altOr: 'ବର ଓ କନ୍ୟା ଉଭୟ ପକ୍ଷ ସମ୍ପୂର୍ଣ୍ଣ ବାହାଘର ଫଟୋଗ୍ରାଫି ଓ 4K ସିନେମା',
      },
      'groom-side-wedding': {
        id: 'rate-groom-side',
        type: 'video' as MediaType,
        src: '', // Replace with 16:9 landscape Baraat video or image
        aspectRatio: '16/9' as AspectRatioToken,
        altEn: 'Groom Side Baraat Procession & Reception Cinema in Odisha',
        altOr: 'ବର ପକ୍ଷ ବରଯାତ୍ରୀ ଓ ରିସେପ୍ସନ୍ ସିନେମା କଭରେଜ୍',
      },
      'bride-side-wedding': {
        id: 'rate-bride-side',
        type: 'image' as MediaType,
        src: '', // Replace with 16:9 bridal image or video
        aspectRatio: '16/9' as AspectRatioToken,
        altEn: 'Bride Side Haldi, Khandua Silk Styling & Emotional Vidaai',
        altOr: 'କନ୍ୟା ପକ୍ଷ ହଳଦୀ, ଖଣ୍ଡୁଆ ପାଟ ଶୃଙ୍ଗାର ଓ ବିଦାୟ ମୁହୂର୍ତ୍ତ',
      },
      'pre-wedding-shoot': {
        id: 'rate-pre-wedding',
        type: 'video' as MediaType,
        src: '', // Replace with 16:9 pre-wedding couple video or image
        aspectRatio: '16/9' as AspectRatioToken,
        altEn: 'Pre-Wedding Couple Shoot along Puri & Konark Marine Drive',
        altOr: 'ପୁରୀ ଓ କୋଣାର୍କ ସମୁଦ୍ର କୂଳରେ ପ୍ରି-ୱେଡିଂ କପଲ୍ ସୁଟ୍',
      },
    } as Record<string, MediaConfigSlot>,
    albumShowcase: {
      id: 'rates-album-showcase',
      type: 'video' as MediaType,
      src: '', // Replace with 16:9 video/photo of flipping through printed album
      aspectRatio: '16/9' as AspectRatioToken,
      altEn: '250 GSM Fuji Archival Wedding Album & Pan-Odisha Doorstep Delivery',
      altOr: '୨୫୦ GSM ଫୁଜି ପେପର୍ ବାହାଘର ଆଲବମ୍ ଓ ସାରା ଓଡ଼ିଶାରେ ହୋମ୍ ଡେଲିଭରି',
    },
  },

  /**
   * Section 5: The 4-Step Process
   * Includes a 21:9 cinematic widescreen banner + optional step frames.
   */
  process: {
    cinematicBanner: {
      id: 'process-cinematic-banner',
      type: 'video' as MediaType,
      src: '', // Replace with 21:9 or 16:9 widescreen behind-the-scenes / editing film
      aspectRatio: '21/9' as AspectRatioToken,
      altEn: 'From capturing sacred vows in Odisha to handcrafting your wedding film and album',
      altOr: 'ବେଦୀ ସୁଟ୍ ଠାରୁ ଆରମ୍ଭ କରି ଆପଣଙ୍କ ଘରେ ଆଲବମ୍ ପହଞ୍ଚିବା ପର୍ଯ୍ୟନ୍ତ ଆମ କାମ',
    },
  },

  /**
   * Section 6: Couple & Family Testimonials
   * Portrait media slots paired alongside each review.
   */
  testimonials: {
    portraits: [
      {
        id: 'testimonial-portrait-1',
        type: 'image' as MediaType,
        src: '', // Replace with 4:5 couple portrait
        aspectRatio: '4/5' as AspectRatioToken,
        altEn: 'Ananya & Siddharth — Puri Wedding Portrait',
        altOr: 'ଅନନ୍ୟା ଓ ସିଦ୍ଧାର୍ଥ — ପୁରୀ ବାହାଘର ଫଟୋ',
      },
      {
        id: 'testimonial-portrait-2',
        type: 'image' as MediaType,
        src: '', // Replace with 4:5 couple portrait
        aspectRatio: '4/5' as AspectRatioToken,
        altEn: 'Priyanka & Rahul — Bhubaneswar Mandap Portrait',
        altOr: 'ପ୍ରିୟଙ୍କା ଓ ରାହୁଲ — ଭୁବନେଶ୍ୱର ବେଦୀ ଫଟୋ',
      },
      {
        id: 'testimonial-portrait-3',
        type: 'image' as MediaType,
        src: '', // Replace with 4:5 couple portrait
        aspectRatio: '4/5' as AspectRatioToken,
        altEn: 'Sneha & Aditya — Cuttack Wedding Portrait',
        altOr: 'ସ୍ନେହା ଓ ଆଦିତ୍ୟ — କଟକ ବାହାଘର ଫଟୋ',
      },
    ],
  },

  /**
   * Section 7: Date Inquiry (#inquire)
   * Calm portrait frame accompanying the booking form.
   */
  inquiry: {
    portrait: {
      id: 'inquiry-portrait',
      type: 'image' as MediaType,
      src: '', // Replace with 4:5 portrait photo or video
      aspectRatio: '4/5' as AspectRatioToken,
      altEn: 'Book Deepak Photo Films for your upcoming wedding in Odisha',
      altOr: 'ଆପଣଙ୍କ ବାହାଘର ପାଇଁ ଦୀପକ ଫଟୋ ଫିଲ୍ମସ୍ ବୁକ୍ କରନ୍ତୁ',
    },
  },

  /**
   * Section 8: Frequently Asked Questions (#faq)
   * Vertical 9:16 portrait video/image anchoring the left column.
   */
  faq: {
    portrait: {
      id: 'faq-portrait',
      type: 'video' as MediaType,
      src: '', // Replace with 9:16 vertical reel or 4:5 portrait image
      aspectRatio: '9/16' as AspectRatioToken,
      altEn: 'Candid Odia wedding moments by Deepak Photo Films Cuttack',
      altOr: 'ଦୀପକ ଫଟୋ ଫିଲ୍ମସ୍ କଟକ ଦ୍ୱାରା ସୁଟ୍ ହୋଇଥିବା ବାହାଘର ମୁହୂର୍ତ୍ତ',
    },
  },
};

export interface RawPortfolioConfigItem {
  id: string;
  titleEn: string;
  titleOr: string;
  category: 'mandap_rituals' | 'candid_portraiture' | 'twilight_celebration' | 'cinematic_reels' | 'analog_stills';
  aspect: 'portrait' | 'landscape' | 'square';
  src: string;
  filmStock: string;
  locationEn: string;
  locationOr: string;
  isFeatured: boolean;
  sortOrder: number;
}

export const staticPortfolioArchive: RawPortfolioConfigItem[] = [
  {
    id: 'work-mandap-1',
    titleEn: 'Sacred Vedic Mandap & Sindoor Daan in Puri',
    titleOr: 'ପୁରୀର ପବିତ୍ର ବେଦୀ ଓ ସିନ୍ଦୂର ଦାନ ମୁହୂର୍ତ୍ତ',
    category: 'mandap_rituals',
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed.jpg',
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
    aspect: 'landscape',
    src: '/assets/images/Landing.png',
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
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed5.jpg',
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
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed2.jpg',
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
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed3.jpg',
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
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed9.jpg',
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
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed8.jpg',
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
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed4.jpg',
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
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed6.jpg',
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
    aspect: 'portrait',
    src: '/assets/images/Deepu_compressed7.jpg',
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
    aspect: 'landscape',
    src: '/assets/images/Deepu_compressed8.jpg',
    filmStock: 'Ilford HP5 Plus Monochrome',
    locationEn: 'Rourkela, Odisha',
    locationOr: 'ରାଉରକେଲା, ଓଡ଼ିଶା',
    isFeatured: false,
    sortOrder: 15,
  },
];

/**
 * Fallback & Static Portfolio Items (Compiled statically from configuration)
 */
export function getFallbackPortfolioItems(locale: string = 'en'): LocalizedPortfolioItem[] {
  const isOr = locale === 'or';
  return staticPortfolioArchive.map((item) => {
    const aspect = item.aspect || 'portrait';
    const title = isOr ? item.titleOr : item.titleEn;
    const location = isOr ? item.locationOr : item.locationEn;
    const aspectRatio = aspect === 'landscape' ? '16/9' : aspect === 'square' ? '1/1' : '4/5';

    return {
      id: item.id,
      title,
      category: item.category,
      aspect,
      aspectRatio,
      src: item.src,
      filmStock: item.filmStock,
      location,
      descriptor: `${item.filmStock} • ${location}`,
      isFeatured: item.isFeatured,
      sortOrder: item.sortOrder,
    };
  });
}
