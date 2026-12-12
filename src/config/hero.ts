/**
 * Hero Section Imagery Configuration
 * ======================================================
 * Add or replace paths here as you provide high-resolution wedding photographs
 * in either portrait (`aspect: "portrait"`, e.g. 2:3, 3:4, 4:5, 9:16)
 * or landscape (`aspect: "landscape"`, e.g. 3:2, 16:9, 4:3) orientation.
 *
 * Supported formats: local public assets (e.g. '/assets/images/filename.jpg')
 * or external URLs configured in next.config.ts.
 *
 * The 5-frame Hero Bento automatically pairs landscape images with landscape
 * frames and portrait images with portrait frames, cycling smoothly without
 * ever repeating an active image across frames.
 */

export type HeroImageAspect = "portrait" | "landscape";

export interface HeroImage {
  src: string;
  aspect?: HeroImageAspect;
  alt?: string;
  altOr?: string;
  objectPosition?: string;
}

export const heroImages: HeroImage[] = [
  {
    src: "/assets/images/Deepu_compressed.jpg",
    aspect: "landscape",
    alt: "Odia bride in crimson silk saree and groom in ivory sherwani seated together beside calm palace reflections at dusk",
    altOr: "ସନ୍ଧ୍ୟା ସମୟରେ ଐତିହ୍ୟ ହ୍ରଦ କୂଳରେ ଲାଲ୍ ପାଟ ଶାଢ଼ିରେ ଓଡ଼ିଆ କନ୍ୟା ଓ ଶେରୱାନୀରେ ବରଙ୍କ ସୁନ୍ଦର ପୋଟ୍ରେଟ୍",
    objectPosition: "object-center",
  },
  {
    src: "/assets/images/Deepu_compressed2.jpg",
    aspect: "portrait",
    alt: "Intimate riverside portrait of a newlywed Odia couple in traditional pink-gold bridal silk and embroidered ivory sherwani",
    altOr: "ନଦୀ କୂଳରେ ପାରମ୍ପରିକ ପାଟ ଶାଢ଼ି ଓ ଏମ୍ବ୍ରଏଡରୀ ଶେରୱାନୀରେ ନବବିବାହିତ ଓଡ଼ିଆ ଦମ୍ପତିଙ୍କ ସ୍ନେହଭରା ପୋଟ୍ରେଟ୍",
    objectPosition: "object-[50%_20%]",
  },
  {
    src: "/assets/images/Deepu_compressed3.jpg",
    aspect: "portrait",
    alt: "Candid close-up of a bride in a pastel pink sequinned lehenga and diamond-toned necklace gazing fondly at the groom",
    altOr: "ପାଷ୍ଟେଲ୍ ଗୋଲାପୀ ଲେହେଙ୍ଗା ଓ ହୀରା-ଜଡ଼ିତ ହାରରେ କନ୍ୟାଙ୍କ କ୍ୟାଣ୍ଡିଡ୍ କ୍ଲୋଜ୍-ଅପ୍ ପୋଟ୍ରେଟ୍",
    objectPosition: "object-top",
  },
  {
    src: "/assets/images/Deepu_compressed4.jpg",
    aspect: "portrait",
    alt: "Moody twilight wedding portrait of bride and groom forehead-to-forehead holding hands in embroidered pastel attire",
    altOr: "ସନ୍ଧ୍ୟା ଆଲୋକରେ ବର ଓ କନ୍ୟାଙ୍କ ନିବନ୍ଧ ମୁଦି ପିନ୍ଧା ଓ ହାତଧରା ରୋମାଣ୍ଟିକ୍ ମୁହୂର୍ତ୍ତ",
    objectPosition: "object-[50%_20%]",
  },
  {
    src: "/assets/images/Landing.png",
    aspect: "landscape",
    alt: "Radiant Odia bride in deep sindoor-crimson bridal silk and heritage gold jewelry lit by warm mandap glow",
    altOr: "ବେଦୀର ଉଷ୍ମ ଆଲୋକରେ ଗାଢ଼ ସିନ୍ଦୂର-ଲାଲ୍ ପୋଷାକ ଓ ପାରମ୍ପରିକ ଗହଣାରେ ଓଡ଼ିଆ କନ୍ୟା",
    objectPosition: "object-[50%_20%]",
  },
  {
    src: "/assets/images/Deepu_compressed5.jpg",
    aspect: "portrait",
    alt: "Newlywed couple in crimson bridal saree and ivory sherwani seated peacefully on ancient Odisha temple stone steps",
    altOr: "ଓଡ଼ିଶାର ପ୍ରାଚୀନ ମନ୍ଦିର ପଥର ପାହାଚରେ ଲାଲ୍ ପାଟ ଶାଢ଼ିରେ ନବଦମ୍ପତିଙ୍କ ଐତିହ୍ୟ ଫଟୋ",
    objectPosition: "object-[50%_85%]",
  },
  {
    src: "/assets/images/Deepu_compressed6.jpg",
    aspect: "portrait",
    alt: "Golden-hour pre-wedding beach silhouette of a groom lifting his bride along the Odisha coast at sunset",
    altOr: "ଓଡ଼ିଶା ସମୁଦ୍ର କୂଳରେ ସୂର୍ଯ୍ୟାସ୍ତ ବେଳାର ପ୍ରି-ୱେଡିଂ କପଲ୍ ସିଲୁଏଟ୍ ପୋଟ୍ରେଟ୍",
    objectPosition: "object-[50%_62%]",
  },
  {
    src: "/assets/images/Deepu_compressed7.jpg",
    aspect: "portrait",
    alt: "Close-up of bridal mehendi hands featuring a doli palanquin motif, engagement ring, and traditional crimson glass bangles",
    altOr: "ଡୋଲି ଚିତ୍ରିତ ମେହେନ୍ଦୀ ହାତ, ନିବନ୍ଧ ମୁଦି ଓ ପାରମ୍ପରିକ ଲାଲ୍ କାଚ ଚୁଡ଼ିର ସୂକ୍ଷ୍ମ ଫଟୋ",
    objectPosition: "object-[50%_60%]",
  },
  {
    src: "/assets/images/Deepu_compressed8.jpg",
    aspect: "landscape",
    alt: "Dramatic bridal detail portrait cradling a fresh red rose between intricate mehendi hands and pink chooda bangles",
    altOr: "ମେହେନ୍ଦୀ ହାତ ଓ ଚୁଡ଼ି ଭିତରେ ସତେଜ ଲାଲ୍ ଗୋଲାପ ଧରିଥିବା କନ୍ୟାଙ୍କ କଳାତ୍ମକ ପୋଟ୍ରେଟ୍",
    objectPosition: "object-[50%_40%]",
  },
  {
    src: "/assets/images/Deepu_compressed9.jpg",
    aspect: "landscape",
    alt: "Bride adorned in lavender-and-pearl floral Haldi jewelry and fresh henna against pastel mint embroidered attire",
    altOr: "ହଳଦୀ ଉତ୍ସବରେ ଫୁଲ ଓ ମୋତି ଗହଣା ସହ ମେହେନ୍ଦୀ ହାତରେ କନ୍ୟାଙ୍କ ସୁନ୍ଦର ଫଟୋ",
    objectPosition: "object-[50%_38%]",
  },
];
