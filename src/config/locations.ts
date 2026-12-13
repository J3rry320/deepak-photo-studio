export interface CityFaqItem {
  questionEn: string;
  questionOr: string;
  answerEn: string;
  answerOr: string;
}

export interface CityLocationConfig {
  slug: string;
  cityNameEn: string;
  cityNameOr: string;
  regionEn: string;
  regionOr: string;
  taglineEn: string;
  taglineOr: string;
  introEn: string;
  introOr: string;
  travelNoteEn: string;
  travelNoteOr: string;
  ritualFocusEn: string;
  ritualFocusOr: string;
  popularVenues: string[];
  preWeddingSpots: string[];
  featuredWorkIds: [string, string];
  storyKeywords: string[];
  seoKeywords: string[];
  faqs: CityFaqItem[];
}

export const cityLocationsConfig: CityLocationConfig[] = [
  {
    slug: 'cuttack',
    cityNameEn: 'Cuttack',
    cityNameOr: 'କଟକ',
    regionEn: 'Studio Headquarters • Coastal Odisha',
    regionOr: 'ଷ୍ଟୁଡିଓ ମୁଖ୍ୟାଳୟ • ଉପକୂଳ ଓଡ଼ିଶା',
    taglineEn: 'Our home base in the Silver City—documenting lively Cuttack Baraats, Tarakasi bridal details, and Mahanadi riverfront mandaps.',
    taglineOr: 'କଟକ ଆମର ମୁଖ୍ୟ ଷ୍ଟୁଡିଓ ସହର—ତାରାକସି କନ୍ୟା ଶୃଙ୍ଗାର, ଉତ୍ସାହଭରା ବରଯାତ୍ରୀ ଓ ମହାନଦୀ କୂଳର ବେଦୀ କଭରେଜ୍।',
    introEn:
      'Headquartered near Chandi Mandir in Cuttack since 2014, our 3-artist core crew knows every courtyard, heritage mandap, and riverfront lawn across the Millennium City. With zero travel surcharge inside Cuttack, you get full-day devotion, silent candid coverage around elders, and hand-bound Fuji albums delivered straight to your doorstep.',
    introOr:
      '୨୦୧୪ ମସିହାରୁ କଟକ ଚଣ୍ଡୀ ମନ୍ଦିର ନିକଟରେ ପ୍ରତିଷ୍ଠିତ ଆମ ଷ୍ଟୁଡିଓ ସହରର ପ୍ରତିଟି କଲ୍ୟାଣ ମଣ୍ଡପ ଓ ମହାନଦୀ କୂଳର ବାହାଘର ପରିବେଶ ସହ ପରିଚିତ। କଟକ ଭିତରେ କୌଣସି ଅତିରିକ୍ତ ଯାତ୍ରା ଖର୍ଚ୍ଚ ନଥାଏ।',
    travelNoteEn: 'Zero travel fee across Cuttack city, Choudwar, and Barang.',
    travelNoteOr: 'କଟକ ସହର, ଚୌଦ୍ୱାର ଓ ବାରଙ୍ଗ ଅଞ୍ଚଳରେ ଶୂନ୍ୟ ଯାତ୍ରା ଖର୍ଚ୍ଚ।',
    ritualFocusEn: 'Silver filigree (Chandi Tarakasi) bridal styling, high-energy Baraat processions, and dawn Bidai portraits.',
    ritualFocusOr: 'କଟକୀ ରୂପା ତାରାକସି ଗହଣା, ବାଜା-ରୋଶଣୀ ବରଯାତ୍ରୀ ଏବଂ ଭାବପୂର୍ଣ୍ଣ ବିଦାୟ ମୁହୂର୍ତ୍ତ।',
    popularVenues: [
      'Mahanadi Riverfront Lawns',
      'Hotel Grand Residency Cuttack',
      'Pramod Convention & Club',
      'Barabati Heritage Grounds',
    ],
    preWeddingSpots: [
      'Mahanadi Naraj Barrage Sunset Point',
      'Dhabaleswar River Island Bridge',
      'Cuttack Heritage Stone Ghat',
    ],
    featuredWorkIds: ['work-celebration-1', 'work-portrait-1'],
    storyKeywords: ['cuttack', 'mahanadi'],
    seoKeywords: [
      'Wedding Photographer in Cuttack',
      'Candid Wedding Photography Cuttack',
      '4K Wedding Film Cuttack Odisha',
      'Odia Wedding Photographer Cuttack',
    ],
    faqs: [
      {
        questionEn: 'Can we meet Deepak in person at the Cuttack studio before booking?',
        questionOr: 'ବୁକିଂ ପୂର୍ବରୁ ଆମେ କଟକ ଷ୍ଟୁଡିଓରେ ଦୀପକଙ୍କୁ ଭେଟିପାରିବୁ କି?',
        answerEn: 'Yes! Visit our Chandi Road studio by appointment to flip through physical 250 GSM Fuji leather albums and watch full 4K wedding films.',
        answerOr: 'ହଁ, ଆଗୁଆ ସମୟ ନେଇ କଟକ ଚଣ୍ଡୀ ରୋଡ୍ ଷ୍ଟୁଡିଓରେ ପ୍ରିଣ୍ଟ୍ ଆଲବମ୍ ଓ 4K ଫିଲ୍ମ ଦେଖିପାରିବେ।',
      },
      {
        questionEn: 'Is there any travel fee for weddings inside Cuttack?',
        questionOr: 'କଟକ ଭିତରେ ବାହାଘର ପାଇଁ କୌଣସି ଯାତ୍ରା ଖର୍ଚ୍ଚ ଲାଗେ କି?',
        answerEn: 'No. All Cuttack venues have zero travel or stay surcharge.',
        answerOr: 'ନା, କଟକ ସହର ଭିତରେ କୌଣସି ଯାତ୍ରା ବା ରହିବା ଖର୍ଚ୍ଚ ଲାଗେନାହିଁ।',
      },
    ],
  },
  {
    slug: 'bhubaneswar',
    cityNameEn: 'Bhubaneswar',
    cityNameOr: 'ଭୁବନେଶ୍ୱର',
    regionEn: 'Consultation Desk • Temple City',
    regionOr: 'ପରାମର୍ଶ କେନ୍ଦ୍ର • ମନ୍ଦିର ମାଳିନୀ ସହର',
    taglineEn: 'Candid wedding photography and 4K cinema across Bhubaneswar luxury resorts, temple mandaps, and heritage lawns.',
    taglineOr: 'ଭୁବନେଶ୍ୱରର ରିସର୍ଟ, କଲ୍ୟାଣ ମଣ୍ଡପ ଓ ଐତିହ୍ୟ ସ୍ଥଳୀରେ କ୍ୟାଣ୍ଡିଡ୍ ବାହାଘର ଫଟୋଗ୍ରାଫି ଓ 4K ସିନେମା।',
    introEn:
      'With a dedicated consultation desk at Saheed Nagar and just 30 minutes from our Cuttack headquarters, our team shoots extensively across Bhubaneswar. From grand multi-day weddings at Mayfair Lagoon and Trident to intimate Vedic ceremonies in Old Town, we capture warm natural skin tones and crystal-clear mandap mantras.',
    introOr:
      'ଭୁବନେଶ୍ୱର ସହିଦ ନଗରରେ ଆମର ପରାମର୍ଶ କେନ୍ଦ୍ର ଅଛି। ମେଫେୟାର ଲାଗୁନ୍‌ରୁ ଆରମ୍ଭ କରି ଏକାମ୍ର କ୍ଷେତ୍ରର ପାରମ୍ପରିକ ମଣ୍ଡପ ପର୍ଯ୍ୟନ୍ତ ସବୁଠି ଆମେ ବିନା ନକଲି ପୋଜ୍‌ରେ ଅସଲି ସ୍ମୃତି ସାଇତି ରଖୁ।',
    travelNoteEn: 'Zero travel fee across Bhubaneswar, Jatni, and Khordha.',
    travelNoteOr: 'ଭୁବନେଶ୍ୱର, ଜଟଣୀ ଓ ଖୋର୍ଦ୍ଧା ଅଞ୍ଚଳରେ ଶୂନ୍ୟ ଯାତ୍ରା ଖର୍ଚ୍ଚ।',
    ritualFocusEn: 'Multi-camera Vedic Saptapadi audio, luxury reception lighting, and temple-backdrop bridal portraiture.',
    ritualFocusOr: 'ବେଦୀ ସପ୍ତପଦୀର ସ୍ପଷ୍ଟ ଅଡିଓ, ଗ୍ରାଣ୍ଡ୍ ରିସେପ୍ସନ୍ ଲାଇଟିଂ ଓ ମନ୍ଦିର ପୃଷ୍ଠଭୂମିରେ ପୋଟ୍ରେଟ୍।',
    popularVenues: [
      'Mayfair Lagoon Bhubaneswar',
      'Trident Hotel Bhubaneswar',
      'Swosti Premium & Swosti Chilika',
      'Hotel Sandy’s Tower & Vivanta',
    ],
    preWeddingSpots: [
      'Dhauli Shanti Stupa Hills',
      'Khandagiri & Udayagiri Heritage Stone',
      'Ekamra Kanan Botanical Gardens',
    ],
    featuredWorkIds: ['work-mandap-3', 'work-reels-3'],
    storyKeywords: ['bhubaneswar', 'odisha'],
    seoKeywords: [
      'Wedding Photographer in Bhubaneswar',
      'Candid Wedding Photographer Bhubaneswar',
      'Mayfair Lagoon Wedding Photography',
      '4K Wedding Cinematography Bhubaneswar',
    ],
    faqs: [
      {
        questionEn: 'Do you cover both bride and groom sides simultaneously in Bhubaneswar?',
        questionOr: 'ଭୁବନେଶ୍ୱରରେ ବର ଓ କନ୍ୟା ଉଭୟ ପକ୍ଷର ସୁଟ୍ ଏକାସାଙ୍ଗରେ କରନ୍ତି କି?',
        answerEn: 'Yes! Our Complete Both-Sides package assigns two coordinated teams so simultaneous Haldi and Baraat processions are covered seamlessly.',
        answerOr: 'ହଁ, ଆମ ସମ୍ପୂର୍ଣ୍ଣ ବିବାହ ପ୍ୟାକେଜ୍‌ରେ ଦୁଇଟି ସ୍ୱତନ୍ତ୍ର ଟିମ୍ ଉଭୟ ଘରର କାର୍ଯ୍ୟକ୍ରମ ଏକାସାଙ୍ଗରେ ସୁଟ୍ କରନ୍ତି।',
      },
      {
        questionEn: 'Do you charge extra for travel between Cuttack and Bhubaneswar?',
        questionOr: 'କଟକରୁ ଭୁବନେଶ୍ୱର ଆସିବା ପାଇଁ ଅତିରିକ୍ତ ଯାତ୍ରା ଖର୍ଚ୍ଚ ପଡ଼େ କି?',
        answerEn: 'Zero extra travel charge across the Cuttack–Bhubaneswar twin cities.',
        answerOr: 'ନା, କଟକ-ଭୁବନେଶ୍ୱର ଟ୍ୱିନ୍ ସିଟି ଭିତରେ କୌଣସି ଅତିରିକ୍ତ ଯାତ୍ରା ଖର୍ଚ୍ଚ ନାହିଁ।',
      },
    ],
  },
  {
    slug: 'puri',
    cityNameEn: 'Puri',
    cityNameOr: 'ପୁରୀ',
    regionEn: 'Coastal Heritage • Sacred Dham',
    regionOr: 'ଶ୍ରୀକ୍ଷେତ୍ର • ଉପକୂଳ ଐତିହ୍ୟ',
    taglineEn: 'Sea-breeze coastal weddings, Khandua Pata silk portraiture, and golden-hour beach pre-weddings in Puri.',
    taglineOr: 'ପୁରୀ ସମୁଦ୍ର କୂଳର ବାହାଘର, ଖଣ୍ଡୁଆ ପାଟ କନ୍ୟା ପୋଟ୍ରେଟ୍ ଓ ଗୋଲ୍ଡେନ୍ ଆୱାର୍ ପ୍ରି-ୱେଡିଂ ସୁଟ୍।',
    introEn:
      'Puri blends sacred temple devotion with tranquil Bay of Bengal coastlines. Whether you are planning a two-day destination wedding at Mayfair Waves or a soulful family wedding near the sacred town, our crew captures natural sea light, traditional Khandua silk textures, and unscripted family blessings.',
    introOr:
      'ଶ୍ରୀକ୍ଷେତ୍ର ପୁରୀର ପବିତ୍ର ପରିବେଶ ଓ ସମୁଦ୍ର କୂଳର ସୂର୍ଯ୍ୟାସ୍ତ ଆଲୋକରେ ଆମେ ଅନେକ ଐତିହ୍ୟ ବାହାଘର ଓ ପ୍ରି-ୱେଡିଂ ସୁଟ୍ କରିଛୁ।',
    travelNoteEn: '1-hour transit from Cuttack HQ; simple transparent stay for multi-day coastal weddings.',
    travelNoteOr: 'କଟକରୁ ମାତ୍ର ୧ ଘଣ୍ଟାର ରାସ୍ତା; ବହୁଦିନିଆ ବାହାଘର ପାଇଁ ସରଳ ଓ ସ୍ୱଚ୍ଛ ରହିବା ବ୍ୟବସ୍ଥା।',
    ritualFocusEn: 'Khandua Pata & Alta styling, coastal sunset couple portraits, and beachfront mandap audio clarity against ocean breeze.',
    ritualFocusOr: 'ଖଣ୍ଡୁଆ ପାଟ ଓ ଅଳତା ଶୃଙ୍ଗାର, ସମୁଦ୍ର କୂଳର କପଲ୍ ପୋଟ୍ରେଟ୍ ଓ ସ୍ପଷ୍ଟ ବେଦୀ ଅଡିଓ।',
    popularVenues: [
      'Mayfair Waves Puri',
      'Sterling Puri Resort',
      'Toshali Sands Resort',
      'Chanakya BNR Heritage Hotel',
    ],
    preWeddingSpots: [
      'Blue Flag Golden Beach Dawn',
      'Puri–Konark Marine Drive Coastline',
      'Chilika Satapada Lagoon',
    ],
    featuredWorkIds: ['work-mandap-1', 'work-reels-2'],
    storyKeywords: ['puri'],
    seoKeywords: [
      'Wedding Photographer in Puri',
      'Mayfair Waves Puri Wedding Photography',
      'Puri Beach Pre Wedding Photoshoot',
      'Destination Wedding Photographer Puri Odisha',
    ],
    faqs: [
      {
        questionEn: 'How do you handle wind noise during Puri beachside Mandap ceremonies?',
        questionOr: 'ପୁରୀ ସମୁଦ୍ର ପବନ ଭିତରେ ବେଦୀ ମନ୍ତ୍ରର ସାଉଣ୍ଡ୍ କିପରି ସ୍ପଷ୍ଟ ରହେ?',
        answerEn: 'We place windscreen-equipped wireless lavalier recorders directly on the mandap and priest feed so vows remain crisp.',
        answerOr: 'ଆମେ ୱିଣ୍ଡ-ପ୍ରୋଟେକ୍ଟେଡ୍ ୱେୟାରଲେସ୍ ମାଇକ୍ରୋଫୋନ୍ ବ୍ୟବହାର କରୁ, ଯାହାଦ୍ୱାରା ସମୁଦ୍ର ପବନ ଭିତରେ ବି ମନ୍ତ୍ର ସ୍ପଷ୍ଟ ରେକର୍ଡ ହୁଏ।',
      },
      {
        questionEn: 'Can we combine a Puri pre-wedding shoot with wedding coverage?',
        questionOr: 'ପୁରୀରେ ପ୍ରି-ୱେଡିଂ ସୁଟ୍ ଓ ବାହାଘର ପ୍ୟାକେଜ୍ ଏକାଠି ବୁକ୍ କରିପାରିବୁ କି?',
        answerEn: 'Yes, bundled pre-wedding + wedding collections receive priority scheduling and reduced outdoor logistics.',
        answerOr: 'ହଁ, ଉଭୟ ଏକାଠି ବୁକ୍ କଲେ ସୁବିଧାଜନକ ମୂଲ୍ୟ ଓ ପ୍ରାଥମିକ ତାରିଖ ମିଳିଥାଏ।',
      },
    ],
  },
  {
    slug: 'konark',
    cityNameEn: 'Konark',
    cityNameOr: 'କୋଣାର୍କ',
    regionEn: 'Marine Drive • Golden Coast',
    regionOr: 'ମେରାଇନ୍ ଡ୍ରାଇଭ୍ • ସୁନେଲୀ ବେଳାଭୂମି',
    taglineEn: 'Editorial pre-wedding films and intimate coastal celebrations along Konark Marine Drive, Ramachandi, and Chandrabhaga.',
    taglineOr: 'କୋଣାର୍କ ମେରାଇନ୍ ଡ୍ରାଇଭ୍, ରାମଚଣ୍ଡୀ ଓ ଚନ୍ଦ୍ରଭାଗା ବେଳାଭୂମିରେ ସିନେମାଟିକ୍ ପ୍ରି-ୱେଡିଂ ସୁଟ୍।',
    introEn:
      'Konark Marine Drive is Odisha’s most cinematic outdoor canvas for couples. Our two-artist outdoor unit pairs natural 35mm film tones with 4K gimbal and drone cinematography across Ramachandi’s casuarina groves and Chandrabhaga’s golden sunrise sands.',
    introOr:
      'କୋଣାର୍କ ମେରାଇନ୍ ଡ୍ରାଇଭ୍‌ର ଝାଉଁ ବଣ ଓ ଚନ୍ଦ୍ରଭାଗାର ସୂର୍ଯ୍ୟୋଦୟ ସମୟରେ ଆମେ ସ୍ୱାଭାବିକ ୩୫mm ଫିଲ୍ମ ଓ 4K ସିନେମା ରିଲ୍ ସୁଟ୍ କରିଥାଉ।',
    travelNoteEn: 'Day-trip pre-wedding shoots covered directly from Cuttack & Bhubaneswar.',
    travelNoteOr: 'କଟକ ଓ ଭୁବନେଶ୍ୱରରୁ ଦିନିକିଆ ପ୍ରି-ୱେଡିଂ ସୁଟ୍ ପାଇଁ ସହଜ ଯାତ୍ରା।',
    ritualFocusEn: 'Sunrise beach silhouettes, 4K drone coastal reveals, and relaxed unposed couple storytelling.',
    ritualFocusOr: 'ସୂର୍ଯ୍ୟୋଦୟ ସିଲୁଏଟ୍, 4K ଡ୍ରୋନ୍ ସଟ୍ ଓ ବିନା କୃତ୍ରିମ ପୋଜ୍‌ରେ ରୋମାଣ୍ଟିକ୍ କପଲ୍ ରିଲ୍।',
    popularVenues: [
      'Lotus Eco Beach Resort Konark',
      'Toshali Sands Marine Drive',
      'Ramachandi River Confluence Lawns',
    ],
    preWeddingSpots: [
      'Chandrabhaga Sunrise Beach',
      'Ramachandi Casuarina Forest & Lagoon',
      'Puri–Konark Marine Drive Canopy',
    ],
    featuredWorkIds: ['work-reels-1', 'work-reels-2'],
    storyKeywords: ['konark', 'marine drive'],
    seoKeywords: [
      'Pre Wedding Shoot Konark Marine Drive',
      'Konark Couple Photoshoot Odisha',
      'Chandrabhaga Beach Pre Wedding Film',
      'Odisha Coastal Pre Wedding Photographer',
    ],
    faqs: [
      {
        questionEn: 'What is the best time of day for a Konark Marine Drive pre-wedding shoot?',
        questionOr: 'କୋଣାର୍କ ମେରାଇନ୍ ଡ୍ରାଇଭ୍‌ରେ ପ୍ରି-ୱେଡିଂ ସୁଟ୍ ପାଇଁ ସବୁଠୁ ଭଲ ସମୟ କେବେ?',
        answerEn: 'We recommend starting at sunrise (5:30 AM) at Chandrabhaga before crowds arrive, and finishing at golden hour in Ramachandi.',
        answerOr: 'ଭୋର ୫:୩୦ ସୂର୍ଯ୍ୟୋଦୟ ବେଳେ ଚନ୍ଦ୍ରଭାଗାରୁ ଆରମ୍ଭ କରି ସନ୍ଧ୍ୟା ଗୋଲ୍ଡେନ୍ ଆୱାରରେ ରାମଚଣ୍ଡୀରେ ଶେଷ କରିବା ସବୁଠୁ ଉତ୍ତମ।',
      },
    ],
  },
  {
    slug: 'sambalpur',
    cityNameEn: 'Sambalpur',
    cityNameOr: 'ସମ୍ବଲପୁର',
    regionEn: 'Western Odisha • Handloom Heartland',
    regionOr: 'ପଶ୍ଚିମ ଓଡ଼ିଶା • ସମ୍ବଲପୁରୀ କଳା ଓ ପରମ୍ପରା',
    taglineEn: 'Celebrating Western Odisha weddings, vibrant Sambalpuri Ikat bridal silks, and Hirakud lakeside pre-weddings.',
    taglineOr: 'ସମ୍ବଲପୁରୀ ପାଟ ଶାଢ଼ି, ପଶ୍ଚିମ ଓଡ଼ିଶାର ଲୋକନୃତ୍ୟ ଓ ହୀରାକୁଦ କୂଳର ଅଭୁଲା ବାହାଘର ସ୍ମୃତି।',
    introEn:
      'From rich Sambalpuri Bomkai & Ikat bridal drapes to high-energy family folk celebrations and serene Hirakud reservoir sunsets, our team travels seamlessly to Sambalpur to document multi-day Western Odisha weddings with authentic color fidelity.',
    introOr:
      'ସମ୍ବଲପୁରୀ ବୋମକାଇ ଓ ଇକତ୍ ପାଟ ଶାଢ଼ିର ରଙ୍ଗ, ପରିବାରର ଆନନ୍ଦ ଉଲ୍ଲାସ ଓ ହୀରାକୁଦ ବନ୍ଧର ମନୋରମ ଦୃଶ୍ୟକୁ ଆମେ ଅସଲି ରଙ୍ଗରେ କ୍ୟାମେରାରେ ସାଇତି ରଖୁ।',
    travelNoteEn: 'Direct overnight rail/highway transit from Cuttack; travel & hotel billed transparently at actuals.',
    travelNoteOr: 'କଟକରୁ ସିଧାସଳଖ ଟ୍ରେନ୍ ଓ ସଡ଼କ ପଥରେ ଯାତ୍ରା; ସ୍ୱଚ୍ଛ ଓ ପ୍ରକୃତ ଯାତ୍ରା ଖର୍ଚ୍ଚ।',
    ritualFocusEn: 'True-to-life color calibration for Sambalpuri Ikat weaves, lively Sangeet & Barat dances, and traditional elders’ portraits.',
    ritualFocusOr: 'ସମ୍ବଲପୁରୀ ପାଟର ଅସଲି ରଙ୍ଗ, ସଙ୍ଗୀତ ଓ ବରଯାତ୍ରୀର ନାଚ ଏବଂ ବଡ଼ମାନଙ୍କ ପୋଟ୍ରେଟ୍।',
    popularVenues: [
      'Hotel Sheela Towers Sambalpur',
      'Panthanivas & Mahanadi Lawns',
      'Burla Heritage Grounds',
    ],
    preWeddingSpots: [
      'Hirakud Dam Dykes & Gandhi Minar',
      'Debrigarh Foothills Sunset Trail',
      'Samaleswari Riverfront',
    ],
    featuredWorkIds: ['work-mandap-2', 'work-portrait-3'],
    storyKeywords: ['sambalpur'],
    seoKeywords: [
      'Wedding Photographer in Sambalpur',
      'Candid Wedding Photography Sambalpur Odisha',
      'Hirakud Pre Wedding Photoshoot',
      'Sambalpuri Wedding Cinema',
    ],
    faqs: [
      {
        questionEn: 'Do you travel to Sambalpur and Bargarh for full 2-day weddings?',
        questionOr: 'ସମ୍ବଲପୁର ଓ ବରଗଡ଼ରେ ୨ ଦିନିଆ ବାହାଘର ପାଇଁ ଆପଣଙ୍କ ଟିମ୍ ଯାଆନ୍ତି କି?',
        answerEn: 'Yes, we regularly travel across Sambalpur, Burla, and Bargarh with our complete 3-to-6 artist camera & audio rig.',
        answerOr: 'ହଁ, ଆମେ ନିୟମିତ ଭାବରେ ସମ୍ବଲପୁର, ବୁର୍ଲା ଓ ବରଗଡ଼କୁ ଆମ ସମ୍ପୂର୍ଣ୍ଣ ଟିମ୍ ଓ କ୍ୟାମେରା ସେଟଅପ୍ ସହ ଯାଉ।',
      },
    ],
  },
  {
    slug: 'rourkela',
    cityNameEn: 'Rourkela',
    cityNameOr: 'ରାଉରକେଲା',
    regionEn: 'Steel City • Sundargarh',
    regionOr: 'ଇସ୍ପାତ ନଗରୀ • ସୁନ୍ଦରଗଡ଼',
    taglineEn: 'Documentary wedding films and candid photography for Rourkela’s cosmopolitan, Odia, and multi-day destination celebrations.',
    taglineOr: 'ରାଉରକେଲାର ଭବ୍ୟ ବାହାଘର, ସଙ୍ଗୀତ ରାତ୍ରି ଓ ବହୁ-ସାଂସ୍କୃତିକ ଉତ୍ସବର ସିନେମାଟିକ୍ ଚିତ୍ରାୟନ।',
    introEn:
      'Rourkela weddings bring together grand hospitality, lively Sangeet nights, and diverse cultural rituals. Our senior crew travels with dual 4K cinema rigs, prime low-light lenses, and full album doorstep delivery across Sundargarh district.',
    introOr:
      'ରାଉରକେଲାର ବଡ଼ ବଡ଼ ସଙ୍ଗୀତ ଓ ରିସେପ୍ସନ୍ ସମାରୋହ ପାଇଁ ଆମ ଟିମ୍ ଉଚ୍ଚ-ମାନର ଲୋ-ଲାଇଟ୍ 4K କ୍ୟାମେରା ଓ ଡ୍ରୋନ୍ ସହ ସେବା ଯୋଗାଇଥାଉ।',
    travelNoteEn: 'Seamless overnight rail/flight connectivity from Cuttack; insured courier album delivery to Rourkela.',
    travelNoteOr: 'ରାଉରକେଲାରେ ସୁରକ୍ଷିତ ହୋମ୍ ଆଲବମ୍ ଡେଲିଭରି ସହ ସମ୍ପୂର୍ଣ୍ଣ କଭରେଜ୍।',
    ritualFocusEn: 'Low-light Sangeet choreography, multi-cultural ceremonies, and heartfelt father-daughter Vidaai moments.',
    ritualFocusOr: 'ସଙ୍ଗୀତ ଡ୍ୟାନ୍ସ, ବିଭିନ୍ନ ପରମ୍ପରାର ବିବାହ ବିଧି ଓ ଭାବପୂର୍ଣ୍ଣ ବିଦାୟ ମୁହୂର୍ତ୍ତ।',
    popularVenues: [
      'Mayfair Rourkela',
      'Hotel Radhika Regency',
      'Rourkela Club Heritage Lawns',
    ],
    preWeddingSpots: [
      'Vedvyas Triveni Sangam Riverbank',
      'Pitampahal Dam Reservoir',
      'Indira Gandhi Park Greens',
    ],
    featuredWorkIds: ['work-analog-3', 'work-celebration-2'],
    storyKeywords: ['rourkela'],
    seoKeywords: [
      'Wedding Photographer in Rourkela',
      'Mayfair Rourkela Wedding Photography',
      '4K Wedding Film Rourkela Odisha',
      'Candid Photographer Sundargarh',
    ],
    faqs: [
      {
        questionEn: 'How are printed wedding albums delivered to Rourkela?',
        questionOr: 'ରାଉରକେଲାରେ ପ୍ରିଣ୍ଟ୍ ହୋଇଥିବା ଆଲବମ୍ କିପରି ପହଞ୍ଚେ?',
        answerEn: 'Every handcrafted Fuji album is packed in a solid wooden vault and delivered to your Rourkela address via insured doorstep courier.',
        answerOr: 'କାଠ ବକ୍ସରେ ସୁରକ୍ଷିତ ଆଲବମ୍ ସିଧାସଳଖ ରାଉରକେଲା ସ୍ଥିତ ଆପଣଙ୍କ ଘରେ କୋରିଅର୍ ଯୋଗେ ପହଞ୍ଚିଥାଏ।',
      },
    ],
  },
  {
    slug: 'berhampur',
    cityNameEn: 'Berhampur',
    cityNameOr: 'ବ୍ରହ୍ମପୁର',
    regionEn: 'Silk City • Southern Odisha',
    regionOr: 'ରେଶମ ସହର • ଦକ୍ଷିଣ ଓଡ଼ିଶା',
    taglineEn: 'Timeless photography for Berhampuri Patta weddings, Southern Odisha traditions, and Gopalpur-on-Sea couple sessions.',
    taglineOr: 'ବ୍ରହ୍ମପୁରୀ ପାଟ ଶାଢ଼ିର ବାହାଘର, ଦକ୍ଷିଣ ଓଡ଼ିଶାର ପରମ୍ପରା ଓ ଗୋପାଳପୁର ସମୁଦ୍ର କୂଳର ପ୍ରି-ୱେଡିଂ ସୁଟ୍।',
    introEn:
      'Rooted in Silk City hospitality and vibrant South Odisha customs, Berhampur weddings radiate warmth and music. We pair our documentary coverage with morning Gopalpur-on-Sea couple portraits and rich Berhampuri silk color accuracy.',
    introOr:
      'ବ୍ରହ୍ମପୁରର ପ୍ରସିଦ୍ଧ ପାଟ ଶାଢ଼ି, ଦକ୍ଷିଣ ଓଡ଼ିଶାର ସ୍ୱତନ୍ତ୍ର ରୀତିନୀତି ଓ ଗୋପାଳପୁର ବେଳାଭୂମିର ସୁନ୍ଦର ସକାଳକୁ ଆମେ ଅତ୍ୟନ୍ତ ଯତ୍ନର ସହ ସାଇତି ରଖୁ।',
    travelNoteEn: 'Direct NH-16 corridor travel from Cuttack & Bhubaneswar (~3 hours).',
    travelNoteOr: 'NH-16 ଦେଇ କଟକ ଓ ଭୁବନେଶ୍ୱରରୁ ମାତ୍ର ୩ ଘଣ୍ଟାର ସିଧାସଳଖ ଯାତ୍ରା।',
    ritualFocusEn: 'Berhampuri Patta weave textures, morning coastal pre-weddings at Gopalpur, and full family reception coverage.',
    ritualFocusOr: 'ବ୍ରହ୍ମପୁରୀ ପାଟର ସୌନ୍ଦର୍ଯ୍ୟ, ଗୋପାଳପୁର ସମୁଦ୍ର କୂଳ ସୁଟ୍ ଓ ପାରିବାରିକ ରିସେପ୍ସନ୍।',
    popularVenues: [
      'Mayfair Palm Beach Resort Gopalpur',
      'Hotel Nandan International Berhampur',
      'Shankar Bhawan & Heritage Mandaps',
    ],
    preWeddingSpots: [
      'Gopalpur-on-Sea Lighthouse Coast',
      'Tampara Lake Calm Waters',
      'Dhabaleswar Sea View Point',
    ],
    featuredWorkIds: ['work-portrait-1', 'work-reels-2'],
    storyKeywords: ['berhampur', 'gopalpur'],
    seoKeywords: [
      'Wedding Photographer in Berhampur',
      'Gopalpur Palm Beach Wedding Photography',
      'Berhampur Candid Photographer Ganjam',
      'Pre Wedding Shoot Gopalpur Odisha',
    ],
    faqs: [
      {
        questionEn: 'Do you shoot destination weddings at Mayfair Palm Beach Gopalpur?',
        questionOr: 'ଗୋପାଳପୁର ମେଫେୟାର ପାମ୍ ବିଚ୍‌ରେ ଆପଣ ଡେଷ୍ଟିନେସନ୍ ବାହାଘର ସୁଟ୍ କରନ୍ତି କି?',
        answerEn: 'Yes! Gopalpur is one of our favorite coastal venues in South Odisha—ideal for both multi-day destination weddings and sunrise couple shoots.',
        answerOr: 'ହଁ, ଗୋପାଳପୁର ମେଫେୟାରରେ ଡେଷ୍ଟିନେସନ୍ ବାହାଘର ଓ ସୂର୍ଯ୍ୟୋଦୟ ପ୍ରି-ୱେଡିଂ ସୁଟ୍ ପାଇଁ ଆମେ ନିୟମିତ ଯାଉ।',
      },
    ],
  },
  {
    slug: 'balasore',
    cityNameEn: 'Balasore',
    cityNameOr: 'ବାଲେଶ୍ୱର',
    regionEn: 'Northern Coastal Belt',
    regionOr: 'ଉତ୍ତର ଉପକୂଳ ଓଡ଼ିଶା',
    taglineEn: 'Heartfelt Odia weddings and serene Chandipur coastal pre-wedding stories across Balasore.',
    taglineOr: 'ବାଲେଶ୍ୱରର ପାରମ୍ପରିକ ବାହାଘର ଏବଂ ଚାନ୍ଦିପୁର ବେଳାଭୂମିର ସୁନ୍ଦର ପ୍ରି-ୱେଡିଂ କାହାଣୀ।',
    introEn:
      'From joyous twilight sparkler celebrations in Balasore town to surreal low-tide walks on Chandipur beach, our crew brings 12+ years of unobtrusive documentary storytelling to North Odisha families.',
    introOr:
      'ବାଲେଶ୍ୱରର ଉତ୍ସାହଭରା ବାହାଘର ଓ ଚାନ୍ଦିପୁର ସମୁଦ୍ର କୂଳର ବିରଳ ପ୍ରାକୃତିକ ଦୃଶ୍ୟରେ ଆମେ ଅଭୁଲା ସ୍ମୃତି ସୃଷ୍ଟି କରୁ।',
    travelNoteEn: 'Easy 3-hour highway/train connection from Cuttack HQ.',
    travelNoteOr: 'କଟକରୁ ୩ ଘଣ୍ଟାର ସହଜ ସଡ଼କ ଓ ରେଳ ଯୋଗାଯୋଗ।',
    ritualFocusEn: 'North Odisha family customs, twilight reception storytelling, and Chandipur vanishing-sea pre-wedding portraits.',
    ritualFocusOr: 'ଉତ୍ତର ଓଡ଼ିଶା ବିବାହ ରୀତିନୀତି, ସନ୍ଧ୍ୟା ରିସେପ୍ସନ୍ ଓ ଚାନ୍ଦିପୁର ପ୍ରି-ୱେଡିଂ।',
    popularVenues: [
      'Arpita Beach Resort Chandipur',
      'Hotel Kalinga & Nocci Residency',
      'Balasore Heritage Town Lawns',
    ],
    preWeddingSpots: [
      'Chandipur Vanishing Sea Low Tide',
      'Panchalingeswar Hill Stream',
      'Balaramgadi River Estuary',
    ],
    featuredWorkIds: ['work-celebration-3', 'work-portrait-2'],
    storyKeywords: ['balasore', 'chandipur'],
    seoKeywords: [
      'Wedding Photographer in Balasore',
      'Chandipur Beach Pre Wedding Shoot',
      'Balasore Wedding Cinema Odisha',
    ],
    faqs: [
      {
        questionEn: 'Do you cover weddings across both Balasore and Remuna?',
        questionOr: 'ବାଲେଶ୍ୱର ସହର ଓ ରେମୁଣା ଅଞ୍ଚଳରେ ବାହାଘର କଭରେଜ୍ ମିଳେ କି?',
        answerEn: 'Yes, our crew covers Balasore, Remuna, Soro, and Chandipur venues seamlessly.',
        answerOr: 'ହଁ, ବାଲେଶ୍ୱର, ରେମୁଣା, ସୋର ଓ ଚାନ୍ଦିପୁରର ସବୁ ସ୍ଥାନରେ ଆମେ ସେବା ଦେଉ।',
      },
    ],
  },
  {
    slug: 'jajpur',
    cityNameEn: 'Jajpur',
    cityNameOr: 'ଯାଜପୁର',
    regionEn: 'Biraja Kshetra • Central-Coastal',
    regionOr: 'ବିରଜା କ୍ଷେତ୍ର • ଉପକୂଳ ଓଡ଼ିଶା',
    taglineEn: 'Preserving intimate ancestral courtyard weddings, maternal blessings, and timeless 35mm portraits in Jajpur.',
    taglineOr: 'ଯାଜପୁରର ପାରମ୍ପରିକ ଅଗଣା ବାହାଘର, ମାଆଙ୍କ ଆଶୀର୍ବାଦ ଓ ୩୫mm ଫିଲ୍ମ ପୋଟ୍ରେଟ୍।',
    introEn:
      'Just 90 minutes north of Cuttack, Jajpur weddings carry deep spiritual roots around Biraja Kshetra and warm ancestral home gatherings. We capture quiet family moments and sacred rituals with complete respect.',
    introOr:
      'କଟକରୁ ମାତ୍ର ଦେଢ଼ ଘଣ୍ଟାର ଦୂରତାରେ ଥିବା ଯାଜପୁରର ପାରମ୍ପରିକ ଘରୋଇ ବାହାଘର ଓ ବିରଜା କ୍ଷେତ୍ରର ଭାବପୂର୍ଣ୍ଣ ମୁହୂର୍ତ୍ତକୁ ଆମେ ସମ୍ମାନର ସହ ସାଇତି ରଖୁ।',
    travelNoteEn: '90-minute drive from Cuttack Studio HQ.',
    travelNoteOr: 'କଟକ ଷ୍ଟୁଡିଓରୁ ମାତ୍ର ଦେଢ଼ ଘଣ୍ଟାର ଡ୍ରାଇଭ୍।',
    ritualFocusEn: 'Ancestral courtyard Mangala Krutya, 35mm black-and-white Bidai portraits, and Baitarani riverside shoots.',
    ritualFocusOr: 'ଅଗଣାରେ ମଙ୍ଗଳକୃତ୍ୟ, ୩୫mm କନ୍ୟା ବିଦାୟ ଫଟୋ ଓ ବୈତରଣୀ ନଦୀ କୂଳ ସୁଟ୍।',
    popularVenues: [
      'Jajpur Road Heritage Lawns',
      'Vyasanagar Grand Mandaps',
      'Jajpur Town Ancestral Courtyards',
    ],
    preWeddingSpots: [
      'Ratnagiri & Udayagiri Buddhist Heritage',
      'Baitarani Riverbanks',
      'Baruni Ghat Dawn Mist',
    ],
    featuredWorkIds: ['work-analog-1', 'work-portrait-1'],
    storyKeywords: ['jajpur'],
    seoKeywords: [
      'Wedding Photographer in Jajpur',
      'Jajpur Road Wedding Photography Odisha',
      'Candid Photographer Jajpur Town',
    ],
    faqs: [
      {
        questionEn: 'Do you cover both Jajpur Town and Jajpur Road (Vyasanagar)?',
        questionOr: 'ଯାଜପୁର ଟାଉନ୍ ଓ ଯାଜପୁର ରୋଡ୍ ଉଭୟ ସ୍ଥାନରେ କଭରେଜ୍ ମିଳେ କି?',
        answerEn: 'Yes, we regularly cover weddings across Jajpur Town, Vyasanagar, Chandikhole, and Panikoili.',
        answerOr: 'ହଁ, ଯାଜପୁର ଟାଉନ୍, ବ୍ୟାସନଗର, ଚଣ୍ଡିଖୋଲ ଓ ପାଣିକୋଇଲିରେ ଆମେ ନିୟମିତ ସୁଟ୍ କରୁ।',
      },
    ],
  },
  {
    slug: 'angul',
    cityNameEn: 'Angul',
    cityNameOr: 'ଅନୁଗୁଳ',
    regionEn: 'Central Odisha • Satkosia Belt',
    regionOr: 'ମଧ୍ୟ ଓଡ଼ିଶା • ସାତକୋଶିଆ ଅଞ୍ଚଳ',
    taglineEn: 'Warm family wedding documentaries across Angul & Talcher paired with Satkosia nature pre-weddings.',
    taglineOr: 'ଅନୁଗୁଳ ଓ ତାଳଚେରର ପାରିବାରିକ ବାହାଘର ଏବଂ ସାତକୋଶିଆ ଗଣ୍ଡ କୂଳର ପ୍ରି-ୱେଡିଂ ସୁଟ୍।',
    introEn:
      'From Nalco Nagar and Talcher township celebrations to scenic Mahanadi gorge portraits at Satkosia, our Cuttack team regularly travels to Angul with full photo, 4K cinema, and drone equipment.',
    introOr:
      'ଅନୁଗୁଳ, ନାଲକୋ ନଗର ଓ ତାଳଚେରର ବାହାଘର ସହ ସାତକୋଶିଆର ସବୁଜ ପରିବେଶରେ ଆମେ ସୁନ୍ଦର କପଲ୍ ସୁଟ୍ ଓ ବାହାଘର ଫିଲ୍ମ ତିଆରି କରୁ।',
    travelNoteEn: '2.5-hour highway drive from Cuttack HQ along NH-55.',
    travelNoteOr: 'NH-55 ଦେଇ କଟକରୁ ମାତ୍ର ୨.୫ ଘଣ୍ଟାର ଯାତ୍ରା।',
    ritualFocusEn: 'Intimate maternal blessings before the mandap, corporate-township reception coverage, and Satkosia riverside films.',
    ritualFocusOr: 'ବେଦୀ ପୂର୍ବରୁ ମାଆଙ୍କ ଆଶୀର୍ବାଦ, ରିସେପ୍ସନ୍ ଓ ସାତକୋଶିଆ ନଦୀ କୂଳ ସିନେମା।',
    popularVenues: [
      'Hotel Shakti Continental Angul',
      'Nalco Nagar & Talcher Club Grounds',
      'Angul Heritage Mandaps',
    ],
    preWeddingSpots: [
      'Satkosia Tiger Reserve Mahanadi Gorge',
      'Tikarpada Sandbank Sunset',
      'Derjang Reservoir Banks',
    ],
    featuredWorkIds: ['work-portrait-3', 'work-mandap-1'],
    storyKeywords: ['angul', 'talcher'],
    seoKeywords: [
      'Wedding Photographer in Angul',
      'Talcher Wedding Photography Odisha',
      'Satkosia Pre Wedding Photoshoot',
    ],
    faqs: [
      {
        questionEn: 'Can we book a Satkosia pre-wedding shoot with an Angul wedding?',
        questionOr: 'ଅନୁଗୁଳ ବାହାଘର ସହ ସାତକୋଶିଆରେ ପ୍ରି-ୱେଡିଂ ସୁଟ୍ ବୁକ୍ କରିହେବ କି?',
        answerEn: 'Yes, Satkosia’s Mahanadi gorge at sunrise is a quick morning drive from Angul and pairs beautifully with our wedding packages.',
        answerOr: 'ହଁ, ଅନୁଗୁଳରୁ ସକାଳୁ ସାତକୋଶିଆ ଯାଇ ସୂର୍ଯ୍ୟୋଦୟର ସୁନ୍ଦର କପଲ୍ ସୁଟ୍ ସହଜରେ କରିହେବ।',
      },
    ],
  },
  {
    slug: 'bhadrak',
    cityNameEn: 'Bhadrak',
    cityNameOr: 'ଭଦ୍ରକ',
    regionEn: 'Coastal North Odisha',
    regionOr: 'ଉତ୍ତର ଉପକୂଳ ଓଡ଼ିଶା',
    taglineEn: 'Traditional Odia mandap rituals, joyous family Baraats, and heirloom albums across Bhadrak district.',
    taglineOr: 'ଭଦ୍ରକ ଜିଲ୍ଲାର ପବିତ୍ର ବେଦୀ କର୍ମ, ବରଯାତ୍ରୀ ଓ ହାତତିଆରି ବାହାଘର ଆଲବମ୍ ସେବା।',
    introEn:
      'Located cleanly along the Cuttack–Balasore NH-16 corridor, Bhadrak celebrations blend warm rural hospitality with classic Odia Vedic weddings. Our crew documents every ceremony patiently and delivers albums right to your home.',
    introOr:
      'NH-16 ପାଖରେ ଥିବା ଭଦ୍ରକରେ ଆମେ ପାରମ୍ପରିକ ଓଡ଼ିଆ ବେଦୀ ବିଧି, ବରଯାତ୍ରୀ ଓ ପରିବାରର ଆନନ୍ଦକୁ ସମ୍ପୂର୍ଣ୍ଣ ଯତ୍ନର ସହ କ୍ୟାମେରାରେ ସାଇତି ରଖୁ।',
    travelNoteEn: '2-hour highway drive from Cuttack Studio HQ.',
    travelNoteOr: 'କଟକରୁ ମାତ୍ର ୨ ଘଣ୍ଟାର ସିଧାସଳଖ ରାଜପଥ ଯାତ୍ରା।',
    ritualFocusEn: 'Vedic Hastaganthi & Sindoor Daan, family elder portraits, and clean multi-camera ceremony audio.',
    ritualFocusOr: 'ହସ୍ତଗଣ୍ଠି ଓ ସିନ୍ଦୂର ଦାନ, ବଡ଼ମାନଙ୍କ ପୋଟ୍ରେଟ୍ ଓ ସ୍ପଷ୍ଟ ଅଡିଓ ରେକର୍ଡିଂ।',
    popularVenues: [
      'Bhadrak Town Heritage Mandaps',
      'Charampa & Basudevpur Lawns',
      'Dhamra Coastal Grounds',
    ],
    preWeddingSpots: [
      'Dhamra Estuary Sunrise',
      'Salandi Riverbanks',
      'Aradi Heritage Temple Precincts',
    ],
    featuredWorkIds: ['work-mandap-2', 'work-analog-2'],
    storyKeywords: ['bhadrak'],
    seoKeywords: [
      'Wedding Photographer in Bhadrak',
      'Candid Wedding Photography Bhadrak Odisha',
      'Odia Wedding Video Bhadrak',
    ],
    faqs: [
      {
        questionEn: 'Do you cover outstation home weddings in rural Bhadrak blocks?',
        questionOr: 'ଭଦ୍ରକର ଗ୍ରାମାଞ୍ଚଳ ବା ଘରୋଇ ଅଗଣାରେ ହେଉଥିବା ବାହାଘର ସୁଟ୍ କରନ୍ତି କି?',
        answerEn: 'Yes! We shoot both town banquet halls and traditional home courtyard pandals across Bhadrak, Basudevpur, and Chandbali.',
        answerOr: 'ହଁ, ସହରର କଲ୍ୟାଣ ମଣ୍ଡପ ସହିତ ଭଦ୍ରକ, ବାସୁଦେବପୁର ଓ ଚାନ୍ଦବାଲିର ଘରୋଇ ଅଗଣାରେ ମଧ୍ୟ ଆମେ ସୁଟ୍ କରୁ।',
      },
    ],
  },
  {
    slug: 'baripada',
    cityNameEn: 'Baripada',
    cityNameOr: 'ବାରିପଦା',
    regionEn: 'Mayurbhanj Heritage',
    regionOr: 'ମୟୂରଭଞ୍ଜ ଐତିହ୍ୟ',
    taglineEn: 'Documenting royal Mayurbhanj wedding traditions, heritage palace backdrops, and Similipal mist pre-weddings.',
    taglineOr: 'ମୟୂରଭଞ୍ଜ ବାରିପଦାର ରାଜକୀୟ ଐତିହ୍ୟ ବାହାଘର ଓ ଶିମିଳିପାଳ ପାଦଦେଶର ପ୍ରି-ୱେଡିଂ ସୁଟ୍।',
    introEn:
      'Baripada carries a distinct royal heritage in Mayurbhanj, framed by historic palaces and the lush foothills of Similipal. Our 3-artist crew captures your celebrations with 35mm analog warmth and 4K cinema precision.',
    introOr:
      'ମୟୂରଭଞ୍ଜ ବାରିପଦାର ଐତିହାସିକ ରାଜବାଟୀ ଓ ଶିମିଳିପାଳ ପାଦଦେଶର ପ୍ରାକୃତିକ ସୌନ୍ଦର୍ଯ୍ୟ ଭିତରେ ଆମେ ୩୫mm ଫିଲ୍ମ ଓ 4K ସିନେମା କଭରେଜ୍ ଦେଉ।',
    travelNoteEn: 'Direct rail and NH-18 access from Cuttack; insured home album delivery to Baripada.',
    travelNoteOr: 'କଟକରୁ ସିଧାସଳଖ ରେଳ ଓ NH-18 ଯୋଗାଯୋଗ ଏବଂ ବାରିପଦାରେ ଘରେ ଆଲବମ୍ ଡେଲିଭରି।',
    ritualFocusEn: 'Heritage palace couple portraiture, Mayurbhanj family rituals, and lush misty forest pre-wedding reels.',
    ritualFocusOr: 'ରାଜବାଟୀ ପୃଷ୍ଠଭୂମିରେ କପଲ୍ ପୋଟ୍ରେଟ୍, ମୟୂରଭଞ୍ଜ ବିବାହ ରୀତିନୀତି ଓ ଜଙ୍ଗଲୀ ଝରଣା ସୁଟ୍।',
    popularVenues: [
      'Mayurbhanj Heritage Grounds',
      'Baripada Club & Banquet Halls',
      'Belgadia Palace Precincts',
    ],
    preWeddingSpots: [
      'Similipal Foothills & Lulung Stream',
      'Budhabalanga Riverbank Dawn',
      'Deokund Waterfall Trail',
    ],
    featuredWorkIds: ['work-portrait-2', 'work-celebration-1'],
    storyKeywords: ['baripada', 'mayurbhanj'],
    seoKeywords: [
      'Wedding Photographer in Baripada',
      'Mayurbhanj Wedding Photography Odisha',
      'Belgadia Palace Pre Wedding Shoot',
    ],
    faqs: [
      {
        questionEn: 'Can our crew shoot a pre-wedding near Lulung or Similipal foothills?',
        questionOr: 'ବାରିପଦା ପାଖ ଲୁଲୁଙ୍ଗ ବା ଶିମିଳିପାଳ ପାଦଦେଶରେ ପ୍ରି-ୱେଡିଂ ସୁଟ୍ କରିହେବ କି?',
        answerEn: 'Yes, Lulung stream and the Similipal foothills offer gorgeous morning mist for relaxed 1-day pre-wedding sessions.',
        answerOr: 'ହଁ, ଲୁଲୁଙ୍ଗ ଝରଣା ଓ ଶିମିଳିପାଳ ପାଦଦେଶର ସକାଳ କୁହୁଡ଼ି ପ୍ରି-ୱେଡିଂ ସୁଟ୍ ପାଇଁ ଅତ୍ୟନ୍ତ ମନୋରମ।',
      },
    ],
  },
];

export function getCityLocationBySlug(slug: string): CityLocationConfig | undefined {
  return cityLocationsConfig.find((c) => c.slug === slug);
}
