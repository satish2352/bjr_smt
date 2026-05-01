// Centralized content extracted from https://www.apmcnandgaon.com/ and its subpages:
//   /welcome /formation /sabhapati /upsabhapati /sanchalakmandal /karmachari
//   /contact /gallery /files
// Marathi text preserved verbatim with English helper translations.

export const site = {
  nameMr: 'कृषी उत्पन्न बाजार समिती, नांदगाव',
  nameEn: 'Agricultural Produce Market Committee, Nandgaon',
  district: 'नाशिक',
  shortName: 'APMC Nandgaon',
  tagline: {
    mr: 'शेतकऱ्यांच्या हितासाठी, १९४८ पासून',
    en: 'Serving farmers since 1948',
  },
  copyright: 'कृषी उत्पन्न बाजार समिती, नांदगाव, नाशिक',
};

export const navigation = [
  { id: 'home', mr: 'होम', en: 'Home', to: '/' },
  {
    id: 'about',
    mr: 'संस्था',
    en: 'Organization',
    to: '/about',
    children: [
      { mr: 'स्थापना', en: 'Formation', to: '/about' },
      { mr: 'ठळक वैशिष्ट्ये', en: 'Facilities', to: '/about#facilities' },
      { mr: 'सभापती कार्यकाळ', en: 'Chairman Tenure', to: '/organization#tenure' },
      { mr: 'उप सभापती कार्यकाळ', en: 'Vice-Chairman Tenure', to: '/organization#tenure' },
      { mr: 'विद्यमान संचालक मंडळ', en: 'Current Board', to: '/organization#board' },
      { mr: 'कर्मचारी वृंद', en: 'Staff', to: '/organization#staff' },
    ],
  },
  {
    id: 'schemes',
    mr: 'योजना',
    en: 'Schemes',
    to: '/schemes',
    children: [
      { mr: 'राष्ट्रीय कृषी बाजार', en: 'National Agriculture Market (NAM)', to: '/schemes' },
      { mr: 'शेतमाल तारण योजना', en: 'Pledge Finance Scheme', to: '/schemes' },
      { mr: 'कृषि पणन योजना पुस्तिका', en: 'Marketing Scheme Booklet', to: '/schemes' },
      { mr: 'समुद्रमार्गे वाहतुक अनुदान', en: 'Sea Transport Subsidy', to: '/schemes' },
      { mr: 'कर्मचारी सेवानिवृत्ती वेतन', en: 'Employee Pension', to: '/schemes' },
    ],
  },
  { id: 'rates', mr: 'दर', en: 'Live Rates', to: '/rates' },
  { id: 'gallery', mr: 'गॅलरी', en: 'Gallery', to: '/gallery' },
  {
    id: 'tokens',
    mr: 'लिलाव टोकन',
    en: 'Auction Tokens',
    to: '/tokens',
    children: [
      { mr: 'नांदगाव', en: 'Nandgaon', to: '/tokens' },
      { mr: 'बोलठाण', en: 'Bolthan', to: '/tokens' },
      { mr: 'मोबाईल अ‍ॅप', en: 'Mobile App APK', to: '/tokens' },
    ],
  },
  { id: 'contact', mr: 'संपर्क', en: 'Contact', to: '/contact' },
];

export const heroStats = [
  { value: '1948', label: { mr: 'स्थापना वर्ष', en: 'Established' } },
  { value: '67', label: { mr: 'गावे कार्यक्षेत्र', en: 'Villages served' } },
  { value: '37', label: { mr: 'सभापती परंपरा', en: 'Chairmen since 1949' } },
  { value: '16+', label: { mr: 'शेतमाल प्रकार', en: 'Commodities traded' } },
];

export const about = {
  eyebrow: { mr: 'आमच्या विषयी', en: 'About the committee' },
  heading: {
    mr: 'कृषी उत्पन्न बाजार समिती नांदगाव',
    en: 'A trusted institution for farmers since Independence',
  },
  body: [
    'कृषी उत्पन्न बाजार समिती नांदगांव जि. नाशिक या बाजार समितीची स्थापना महाराष्ट्र राज्य राजपत्र दिनांक 2-9-1948 भाग ब मध्ये 773 या पानावर नोटीफिकेशन नंबर 7467-45 अ मध्ये प्रसिद्ध झाले आहे. प्रत्यक्ष कामास सुरुवात दिनांक 1/11/1948 पासून झाले आहे.',
    'नांदगांव बाजार समितीचे दिनांक 18/7/1985 रोजी विभाजन होवून मनमाड बाजार समिती अस्तित्वात आली. विभाजनानंतर मूळ ९३ पैकी ६७ गावे नांदगांव बाजार समितीच्या कार्यक्षेत्रात आहेत. मुख्य बाजार आवारासह बोलठाण व न्यायडोंगरी हे उपबाजार आवार अस्तित्वात आहेत.',
    'विद्यमान कारभार सभापती श्री. एकनाथ कारभारी सदगीर व उपसभापती श्री. यज्ञेश रामनिवास कलंत्री यांच्या मार्गदर्शनाखाली सुरू आहे. कांदा व मका शेतमालाची आवक वाढली असून नांदगांव बाजार समिती सह बोलठाण उपबाजार कांदा व मका मालाची बाजारपेठ म्हणून ओळखली जात आहे. सन २०१५ पासून लिलाव कामकाज सुरू केलेले आहे. समितीने २०१०/११ मध्ये ३ कोटी रुपये कर्ज घेतले होते, गेल्या दोन वर्षात २.९० कोटी रुपयांची परतफेड केलेली आहे.',
  ],
  bodyEn: [
    'The Agricultural Produce Market Committee, Nandgaon, Dist. Nashik was established under Notification No. 7467-45A published in the Maharashtra State Gazette dated 2 September 1948, Part B, Page 773. Actual operations commenced on 1 November 1948.',
    'On 18 July 1985, the Nandgaon Market Committee was divided and the Manmad Market Committee came into existence. After the division, 67 of the original 93 villages remain within the jurisdiction of the Nandgaon Market Committee. In addition to the main market yard, the Bolthan and Nyaydongri sub-yards are also operational.',
    'The committee currently operates under the guidance of Chairman Shri Eknath Karbhari Sadgir and Vice-Chairman Shri Yajnesh Ramniwas Kalantri. Arrivals of onion and maize have increased, and together with the Bolthan sub-yard, the committee has become a recognised marketplace for onion and maize. Auction operations were launched in 2015. The committee had borrowed ₹3 crore in 2010–11, of which ₹2.90 crore has been repaid in the past two years.',
  ],
  highlights: [
    {
      title: { mr: 'राजपत्रित अधिसूचना', en: 'Gazette Notification' },
      value: '02-09-1948',
      note: { mr: 'भाग ब, पान ७७३, क्र. ७४६७-४५अ', en: 'Part B, Page 773, No. 7467-45A' },
    },
    {
      title: { mr: 'कामकाज सुरू', en: 'Operations began' },
      value: '01-11-1948',
      note: { mr: 'अधिकृत प्रारंभ', en: 'Official commencement' },
    },
    {
      title: { mr: 'विभाजन', en: 'Division' },
      value: '18-07-1985',
      note: { mr: 'मनमाड बाजार समिती निर्मिती', en: 'Manmad APMC formed' },
    },
  ],
};

// "बाजार समितीचे ठळक वैशिष्ट्ये" — verbatim 10 highlights from /formation page
export const facilities = [
  {
    icon: 'CashPayment',
    mr: 'व्यापारी वर्गास रोख पेमेंट अदा',
    en: 'Cash payment to traders',
    note: { mr: 'त्वरित रोखीने पेमेंट', en: 'Immediate cash settlement' },
  },
  {
    icon: 'Scale',
    mr: 'स्वतंत्र इलेक्ट्रॉनिक भूईकाटा',
    en: 'Independent electronic weighbridge',
    note: { mr: 'शुल्क — रू. १०/-', en: 'Fee · ₹10/-' },
  },
  {
    icon: 'Droplet',
    mr: 'वॉटर एटीएम',
    en: 'Water ATM',
    note: { mr: '१ रुपयात १ लिटर शुद्ध पाणी', en: '₹1 for 1 litre purified water' },
  },
  {
    icon: 'Sparkles',
    mr: 'स्वच्छ शौचालयाची व्यवस्था',
    en: 'Clean sanitation facilities',
    note: { mr: 'स्त्री-पुरुष स्वतंत्र', en: 'Separate for men & women' },
  },
  {
    icon: 'MessageCircle',
    mr: '२९ व्हॉट्सअ‍ॅप ग्रुप',
    en: '29 WhatsApp groups',
    note: { mr: 'थेट बाजारभाव माहिती', en: 'Live price broadcasting' },
  },
  {
    icon: 'Cpu',
    mr: 'संगणकीकृत प्रशासकीय कामकाज',
    en: 'Computerised administration',
    note: { mr: 'पारदर्शक नोंदी', en: 'Transparent records' },
  },
  {
    icon: 'FileSpreadsheet',
    mr: 'सौदा पट्टी व काटापट्टी संगणकीकरण',
    en: 'Computerised auction & weighing slips',
    note: { mr: 'चूकमुक्त बिलिंग', en: 'Error-free billing' },
  },
  {
    icon: 'Smartphone',
    mr: 'मोबाईल APP सुविधा',
    en: 'Mobile app for staff & traders',
    note: { mr: 'कर्मचारी व व्यापारी यांसाठी', en: 'Available on Android' },
  },
  {
    icon: 'Construction',
    mr: 'बोलठाण यार्ड विकास',
    en: 'Bolthan yard development',
    note: { mr: 'डबर सोलिंग व मुरूम टाकणे', en: 'Surfacing & gravel work done' },
  },
  {
    icon: 'BadgeCheck',
    mr: 'शेतकरी वाहन प्रवेश निशुल्क',
    en: 'Free entry for farmer vehicles',
    note: { mr: 'कोणतेही प्रवेश शुल्क नाही', en: 'No entry fee charged' },
  },
];

export const subMarkets = [
  {
    id: 'nandgaon',
    mr: 'नांदगाव मुख्य बाजार',
    en: 'Nandgaon Main Yard',
    role: { mr: 'मुख्य बाजार', en: 'Headquarters' },
    notification: '—',
    addressMr: 'येवला रोड, मार्केट यार्ड, नांदगाव, ता. नांदगाव, जि. नाशिक',
    addressEn: 'Yeola Road, Market Yard, Nandgaon, Tal. Nandgaon, Dist. Nashik',
    phone: '02552-242242',
    primaryCommodities: ['कांदा', 'मका', 'गहू', 'बाजरी', 'तूर', 'हरभरा'],
    note: {
      mr: 'समितीचे मुख्यालय व प्राथमिक लिलाव केंद्र.',
      en: 'Committee headquarters and primary auction centre.',
    },
  },
  {
    id: 'bolthan',
    mr: 'बोलठाण उपबाजार',
    en: 'Bolthan Sub-Market',
    role: { mr: 'उपबाजार', en: 'Sub-yard' },
    notification: '16-06-1960',
    landMr: 'स्वमालिकीची 2.00 हेक्टर जमिन',
    landEn: 'Self-owned 2.00 hectare land',
    addressMr: 'मु.पो. बोलठाण, ता. नांदगाव, जि. नाशिक',
    addressEn: 'Mou.Po. Bolthan, Tal. Nandgaon, Dist. Nashik',
    phone: '02552-245588',
    primaryCommodities: ['कांदा', 'मका', 'धान्य', 'कडधान्य'],
    note: {
      mr: 'कांदा, मका, धान्य व कडधान्य यांच्या लिलावासाठी सुसज्ज. आठवडी बाजार भरतो.',
      en: 'Equipped for onion, maize, grains and pulses auctions. Hosts a weekly bazaar.',
    },
  },
  {
    id: 'nyaydongri',
    mr: 'न्यायडोंगरी उपबाजार',
    en: 'Nyaydongri Sub-Market',
    role: { mr: 'उपबाजार', en: 'Sub-yard' },
    notification: '03-12-1980',
    landMr: 'स्वमालिकीची 1 हेक्टर 30 आर. जमिन',
    landEn: 'Self-owned 1.30 hectare land',
    addressMr: 'मु.पो. न्यायडोंगरी, ता. नांदगाव, जि. नाशिक',
    addressEn: 'Mou.Po. Nyaydongri, Tal. Nandgaon, Dist. Nashik',
    phone: '02552-242242',
    primaryCommodities: ['मका'],
    note: {
      mr: 'विशेषतः मका लिलावासाठी कार्यरत. आठवडी बाजार भरतो.',
      en: 'Dedicated yard for maize auctions. Hosts a weekly bazaar.',
    },
  },
  {
    id: 'vehelgaon',
    mr: 'वेहेळगांव शाखा',
    en: 'Vehelgaon Branch',
    role: { mr: 'शाखा कार्यालय', en: 'Branch office' },
    notification: '—',
    addressMr: 'मु.पो. वेहेळगांव, ता. नांदगाव, जि. नाशिक',
    addressEn: 'Mou.Po. Vehelgaon, Tal. Nandgaon, Dist. Nashik',
    phone: '02552-242242',
    primaryCommodities: ['स्थानिक शेतमाल'],
    note: {
      mr: 'स्थानिक शेतकऱ्यांसाठी संपर्क केंद्र.',
      en: 'Local liaison office for farmers in the surrounding villages.',
    },
  },
];

export const marketRates = [
  { mr: 'कांदा (उन्हाळ)', en: 'Summer Onion', icon: '🧅', max: 899, modal: 800 },
  { mr: 'कांदा (लाल)', en: 'Red Onion', icon: '🧅', max: 661, modal: 600 },
  { mr: 'कांदा (पांढरा)', en: 'White Onion', icon: '🧅', max: 750, modal: 700 },
  { mr: 'मका', en: 'Maize', icon: '🌽', max: 1999, modal: 1900 },
  { mr: 'गहू', en: 'Wheat', icon: '🌾', max: 2395, modal: 2300 },
  { mr: 'बाजरी', en: 'Pearl Millet', icon: '🌾', max: 2237, modal: 2200 },
  { mr: 'ज्वारी', en: 'Sorghum', icon: '🌾', max: 2061, modal: 2000 },
  { mr: 'मठ', en: 'Moth Bean', icon: '🫘', max: 7801, modal: 7800 },
  { mr: 'हरभरा', en: 'Bengal Gram', icon: '🫘', max: 4681, modal: 4600 },
  { mr: 'तूर', en: 'Pigeon Pea', icon: '🫘', max: 6899, modal: 6800 },
  { mr: 'भूईमुंग शेंगा', en: 'Groundnut', icon: '🥜', max: 4600, modal: 4600 },
  { mr: 'चिंच', en: 'Tamarind', icon: '🌰', max: 9191, modal: 9100 },
  { mr: 'चिंचोका', en: 'Tamarind Seed', icon: '🌰', max: 2632, modal: 2600 },
  { mr: 'एरंडी', en: 'Castor', icon: '🌱', max: 4950, modal: 4900 },
  { mr: 'चिंच - चिंचोका', en: 'Tamarind Mix', icon: '🌰', max: 2190, modal: 2100 },
  { mr: 'खोंडं', en: 'Khond', icon: '🌾', max: 4800, modal: 4800 },
];

export const schemes = [
  {
    id: 'nam',
    mr: 'राष्ट्रीय कृषी बाजार (NAM)',
    en: 'National Agriculture Market',
    summary: {
      mr: 'देशव्यापी इलेक्ट्रॉनिक व्यापार मंच — पारदर्शक भाव व व्यापक बाजारपेठ.',
      en: 'Pan-India electronic trading platform offering transparent prices and a wider market.',
    },
    benefits: [
      { mr: 'थेट बोली', en: 'Direct e-bidding' },
      { mr: 'पारदर्शक दर', en: 'Transparent rates' },
      { mr: 'व्यापक बाजारपेठ', en: 'Wider buyer base' },
    ],
  },
  {
    id: 'pledge',
    mr: 'शेतमाल तारण योजना',
    en: 'Pledge Finance Scheme',
    summary: {
      mr: 'शेतमाल तारण ठेवून अल्पकालीन वित्तसाहाय्य — दर पडल्यावर विक्री टाळण्यासाठी.',
      en: 'Short-term credit against pledged produce so farmers need not distress-sell.',
    },
    benefits: [
      { mr: 'व्याज सवलत', en: 'Interest subsidy' },
      { mr: 'सुरक्षित साठवण', en: 'Secure storage' },
      { mr: 'योग्य भावाची वाट', en: 'Wait for fair price' },
    ],
  },
  {
    id: 'booklet',
    mr: 'कृषि पणन योजना पुस्तिका',
    en: 'Agricultural Marketing Booklet',
    summary: {
      mr: 'सर्व पणन योजना, सुविधा व कार्यपद्धती यांची एकत्रित माहितीपुस्तिका.',
      en: 'Consolidated handbook of marketing schemes, facilities and procedures.',
    },
    benefits: [
      { mr: 'सर्व योजना एका ठिकाणी', en: 'All schemes at a glance' },
      { mr: 'अर्ज प्रक्रिया', en: 'Application steps' },
      { mr: 'पात्रता निकष', en: 'Eligibility criteria' },
    ],
  },
  {
    id: 'sea',
    mr: 'समुद्रमार्गे वाहतुक अनुदान',
    en: 'Sea Transport Subsidy',
    summary: {
      mr: 'निर्यातक्षम शेतमालाच्या समुद्रमार्गे वाहतुकीसाठी अनुदान.',
      en: 'Freight subsidy for agricultural exports moved by sea.',
    },
    benefits: [
      { mr: 'निर्यात प्रोत्साहन', en: 'Export incentive' },
      { mr: 'वाहतुक खर्च कमी', en: 'Reduced freight cost' },
      { mr: 'जागतिक बाजारपेठ', en: 'Global markets' },
    ],
  },
  {
    id: 'pension',
    mr: 'कर्मचारी सेवानिवृत्ती वेतन',
    en: 'Employee Pension Scheme',
    summary: {
      mr: 'महाराष्ट्र राज्य बाजार समिती कर्मचारी सेवानिवृत्ती वेतन योजना.',
      en: 'Retirement pension scheme for Maharashtra State Market Committee staff.',
    },
    benefits: [
      { mr: 'मासिक वेतन', en: 'Monthly pension' },
      { mr: 'कुटुंब लाभ', en: 'Family benefits' },
      { mr: 'सेवा सुरक्षा', en: 'Service security' },
    ],
  },
];

// State + administrative hierarchy referenced in homepage list
export const officials = [
  {
    name: 'मा.ना.श्री. देवेंद्र फडणवीस',
    nameEn: 'Devendra Fadnavis',
    role: { mr: 'मुख्यमंत्री', en: 'Chief Minister' },
    tier: 'state',
    photo: 'https://www.apmcnandgaon.com/images/front/देवेंद्र_फडणवीस.jpeg',
  },
  {
    name: 'मा.ना. श्री. एकनाथ शिंदे',
    nameEn: 'Eknath Shinde',
    role: { mr: 'उपमुख्यमंत्री', en: 'Deputy Chief Minister' },
    tier: 'state',
    photo: 'https://www.apmcnandgaon.com/images/front/Eknath-shinde1.jpg',
  },
  {
    name: 'मा.ना.श्रीमती सुनेत्रा पवार',
    nameEn: 'Sunetra Pawar',
    role: { mr: 'उपमुंख्यमंत्री', en: 'Deputy Chief Minister' },
    tier: 'state',
    photo: 'https://www.apmcnandgaon.com/images/front/सुनेत्रा_पवार.jfif',
  },
  {
    name: 'मा. ना. श्री. जयकुमार रावल',
    nameEn: 'Jaykumar Rawal',
    role: { mr: 'पणन मंत्री , महाराष्ट्र राज्य', en: 'Marketing Minister, Maharashtra' },
    tier: 'state',
    photo: 'https://www.apmcnandgaon.com/images/front/IMG-20250517-WA0047.jpg',
  },
  {
    name: 'मा. श्री. शरद जरे',
    nameEn: 'Sharad Jare',
    role: { mr: 'पणन संचालक , महाराष्ट्र राज्य पुणे', en: 'Marketing Director, Maharashtra (Pune)' },
    tier: 'admin',
    photo: 'https://www.apmcnandgaon.com/images/front/BLANK_PHOTO_IMAGE1.jpeg',
  },
  {
    name: 'मा.श्री. संजय कदम',
    nameEn: 'Sanjay Kadam',
    role: { mr: 'कार्यकारी संचालक , महाराष्ट्र राज्य कृषी पणन मंडळ पुणे', en: 'Executive Director, Maharashtra State Agricultural Marketing Board (Pune)' },
    tier: 'admin',
    photo: 'https://www.apmcnandgaon.com/images/front/BLANK_PHOTO_IMAGE.jpeg',
  },
  {
    name: 'मा.श्री.फयाज मुलाणी',
    nameEn: 'Fayaz Mulani',
    role: { mr: 'जिल्हा उपनिबंधक , सह.संस्था , नाशिक', en: 'District Deputy Registrar, Cooperative Societies, Nashik' },
    tier: 'admin',
    photo: 'https://www.apmcnandgaon.com/images/front/ddr.jpeg',
  },
  {
    name: 'मा.श्री.एकनाथ कारभारी सदगीर',
    nameEn: 'Eknath Karbhari Sadgir',
    role: { mr: 'सभापती, कृषी उत्पन्न बाजार समिती, नांदगाव', en: 'Chairman, APMC Nandgaon' },
    tier: 'committee',
    photo: 'https://www.apmcnandgaon.com/images/front/EKNATH_SADGIR.jfif',
  },
  {
    name: 'मा.श्री. यज्ञेश रामनिवास कलंत्री',
    nameEn: 'Yajnesh Ramniwas Kalantri',
    role: { mr: 'उपसभापती, कृषी उत्पन्न बाजार समिती नांदगांव', en: 'Vice-Chairman, APMC Nandgaon' },
    tier: 'committee',
    photo: 'https://www.apmcnandgaon.com/images/front/KANHA_SHETH_PHOTO.jpeg',
  },
];

// विद्यमान संचालक मंडळ — current Board of Directors (verbatim from /sanchalakmandal)
export const board = [
  { name: 'श्री. एकनाथ कारभारी सदगीर', village: 'टाकळी खु', role: { mr: 'सभापती', en: 'Chairman' } },
  { name: 'श्री. यज्ञेश रामनिवास कलंत्री', village: 'नांदगाव', role: { mr: 'उपसभापती', en: 'Vice-Chairman' } },
  { name: 'श्री. तेज प्रकाश कवडे', village: 'बाणगांव बु', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. दर्शन अनिलकुमार आहेर', village: 'न्यायडोंगरी', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. साहेबराव वालजी पगार', village: 'आमोदे', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. अर्जुन यशवंत पाटील', village: 'जातेगांव', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. सतिष विनायक बोरसे', village: 'साकोरा', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. समाधान आनंदराव पाटील', village: 'मोरझर', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. अनिल आप्पासाहेब वाघ', village: 'पिंपरी हवेली', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. जिवन साहेबराव गरूड', village: 'पिंपरखेड', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. पोपट मांगु सानप', village: 'वेहेळगांव', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. अनिल साहेबराव सोनवणे', village: 'बोलठाण', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. दिपक सुर्यभान मोरे', village: 'बिरोळे', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'अमित उमेदसिंग बोरसे', village: 'साकोरा', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. गोकुळ बाबुलाल कोठारी', village: 'बोलठाण', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. निलेश बाबुराव इपर', village: 'नांदगाव', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'सौ. अलकाताई विश्वासराव कवडे', village: 'नांदगाव', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'सौ. मंगला भाऊसाहेब काकळीज', village: 'मल्हारवाडी', role: { mr: 'संचालक', en: 'Director' } },
  { name: 'श्री. अमोल पंडीत खैरनार', village: 'नांदगाव', role: { mr: 'सदस्य सचिव', en: 'Member Secretary' } },
];

// कर्मचारी वृंद — staff (verbatim from /karmachari)
export const staff = [
  { name: 'अमोल पी. खैरनार', post: { mr: 'सचिव', en: 'Secretary' } },
  { name: 'जितेंद्र व्ही. गरूड', post: { mr: 'सहा. सचिव', en: 'Asst. Secretary' } },
  { name: 'भाऊसाहेब के. आगवण', post: { mr: 'लेखापाल', en: 'Accountant' } },
  { name: 'आनंदा एन. मोरे', post: { mr: 'निरीक्षक', en: 'Inspector' } },
  { name: 'विलास बी. सानप', post: { mr: 'सांख्यिकी', en: 'Statistician' } },
  { name: 'बाबासाहेब डी. साठे', post: { mr: 'मुख्य लिपीक', en: 'Head Clerk' } },
  { name: 'सुरेश व्ही. खैरनार', post: { mr: 'वरिष्ठ लिपीक', en: 'Senior Clerk' } },
  { name: 'रिक्त', post: { mr: 'सुपरवायझर', en: 'Supervisor (vacant)' }, vacant: true },
  { name: 'शरद एस. आहेर', post: { mr: 'कोषाध्यक्ष', en: 'Treasurer' } },
  { name: 'सचिन बी. इपर', post: { mr: 'प्रतवारीकार', en: 'Grader' } },
  { name: 'संजयकुमार आर. बोरसे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'मिनाक्षी पी. गरूड', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'पंकज सी. भिलोरे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'मच्छिंद्र एच. सुर्यवंशी', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'बन्सीलाल आर. नगे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'गणेश जी. चौधरी', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'अभिजित ए. शेवरे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'राजेंद्र एम. चव्हाण', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'सतिष सी. औशीकर', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'मनोज आर. बोरसे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'रोहित पी. बहिरम', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'मिलींद बी. देवरे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'योगेश पी. आहेर', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'तुषार एन. बोरसे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'लहू एस. बोरसे', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'सुनिल एस. पवार', post: { mr: 'लिपीक', en: 'Clerk' } },
  { name: 'संजय एल. शिंदे', post: { mr: 'मुख्य शिपाई', en: 'Head Peon' } },
  { name: 'विजय आर. नरोटे', post: { mr: 'शिपाई कम् वॉचमन', en: 'Peon-cum-Watchman' } },
  { name: 'रिक्त', post: { mr: 'शिपाई कम् वॉचमन', en: 'Peon-cum-Watchman (vacant)' }, vacant: true },
  { name: 'गणेश आर. खांदेशी', post: { mr: 'शिपाई', en: 'Peon' } },
  { name: 'मनोज एन. सोनवणे', post: { mr: 'शिपाई', en: 'Peon' } },
  { name: 'योगेश व्ही. फोडसे', post: { mr: 'शिपाई', en: 'Peon' } },
  { name: 'हरिष एस. बोगीर', post: { mr: 'वॉचमन', en: 'Watchman' } },
  { name: 'श्रीमती वैशाली एस. पाटील', post: { mr: 'शिपाई', en: 'Peon' } },
];

// सभापती कार्यकाळ — Chairman tenure (verbatim from /sabhapati)
export const chairmanTenure = [
  { sn: 1, name: 'वामनराव गोविंदराव पाटील', village: 'साकोरा', from: '17/01/1949', to: '17/02/1952' },
  { sn: 2, name: 'बन्सीलाल गुलाब शेठ', village: 'न्यायडोंगरी', from: '18/02/1952', to: '18/03/1953' },
  { sn: 3, name: 'काशीनाथ नाना पाटील', village: 'जातेगांव', from: '19/03/1953', to: '21/03/1954' },
  { sn: 4, name: 'गंगाधर शिवराम आहेर', village: 'न्यायडोंगरी', from: '22/03/1954', to: '21/03/1955' },
  { sn: 5, name: 'सर्जेराव रामचंद्र इनामदार', village: 'जामदरी', from: '12/08/1955', to: '24/10/1956' },
  { sn: 6, name: 'गंगाधर शिवराम आहेर', village: 'न्यायडोंगरी', from: '25/10/1956', to: '09/11/1957' },
  { sn: 7, name: 'रामचंद्र धोंडू बुरकुल', village: 'वेहेळगांव', from: '10/11/1957', to: '02/08/1960' },
  { sn: 8, name: 'हिरूभाऊ माणिकजी गवळी', village: 'मनमाड', from: '03/08/1960', to: '07/09/1962' },
  { sn: 9, name: 'विश्वनाथ बाबुराव दराडे', village: 'मनमाड', from: '08/09/1962', to: '19/06/1963' },
  { sn: 10, name: 'मुरलीधर भाऊशेठ तेली', village: 'नांदगाव', from: '20/06/1963', to: '09/04/1965' },
  { sn: 11, name: 'जगन्नाथ राजाराम नाईक', village: 'वेहेळगांव', from: '10/04/1965', to: '27/04/1966' },
  { sn: 12, name: 'मुरलीधर भाऊशेठ तेली', village: 'नांदगाव', from: '28/04/1966', to: '28/04/1967' },
  { sn: 13, name: 'पांडूरंग बळवंत आंबेकर', village: 'मांडवड', from: '29/04/1967', to: '14/07/1971' },
  { sn: 14, name: 'यादवराव आंबुजी चव्हाण', village: 'जातेगांव', from: '15/07/1971', to: '17/09/1971' },
  { sn: 15, name: 'बी. एम. देशपांडे', village: 'नांदगाव', from: '18/09/1973', to: '29/09/1975', admin: true },
  { sn: 16, name: 'एन. के. पाटील', village: 'नांदगाव', from: '29/09/1975', to: '05/11/1976', admin: true },
  { sn: 17, name: 'आर. जी. होळकर', village: 'नांदगाव', from: '05/11/1976', to: '09/02/1979', admin: true },
  { sn: 18, name: 'एम. एम. चौधरी', village: 'नांदगाव', from: '09/02/1979', to: '02/04/1979', admin: true },
  { sn: 19, name: 'विजय शिवराम आहेर', village: 'न्यायडोंगरी', from: '02/04/1979', to: '01/04/1984' },
  { sn: 20, name: 'ए. जी. शेख', village: 'नांदगाव', from: '02/04/1984', to: '30/10/1984', admin: true },
  { sn: 21, name: 'बी. एस. गांगुर्डे', village: 'नांदगाव', from: '01/11/1984', to: '01/04/1985', admin: true },
  { sn: 22, name: 'के. डी. पाटील', village: 'नांदगाव', from: '01/04/1985', to: '12/07/1985', admin: true },
  { sn: 23, name: 'एम. बी. नांदोडे', village: 'नांदगाव', from: '12/07/1985', to: '19/07/1985', admin: true },
  { sn: 24, name: 'कारभारी द्वारकू भिलोरे', village: 'भौरी', from: '19/07/1985', to: '22/12/1991' },
  { sn: 25, name: 'प्रकाश भानुदास कवडे', village: 'बाणगांव बु', from: '23/12/1991', to: '23/06/1997' },
  { sn: 26, name: 'विलास विजय आहेर', village: 'न्यायडोंगरी', from: '24/06/1997', to: '05/03/2003' },
  { sn: 27, name: 'यशवंत परसराम जाधव', village: 'गंगाधरी', from: '06/03/2003', to: '03/02/2005' },
  { sn: 28, name: 'अनंतराव सर्जेराव इनामदार', village: 'जामदरी', from: '04/02/2005', to: '20/06/2006' },
  { sn: 29, name: 'राजेंद्र कन्हैय्यालाल नहार', village: 'बोलठाण', from: '21/06/2006', to: '29/11/2007' },
  { sn: 30, name: 'विजय शंकरराव इपर', village: 'कासारी', from: '30/11/2007', to: '21/08/2008' },
  { sn: 31, name: 'तेज प्रकाश कवडे', village: 'बाणगांव बु', from: '22/08/2008', to: '19/08/2015' },
  { sn: 32, name: 'तेज प्रकाश कवडे', village: 'बाणगांव बु', from: '20/08/2015', to: '26/04/2022' },
  { sn: 33, name: 'चंद्रकांत विघ्ने', village: 'नांदगाव', from: '27/04/2022', to: '18/05/2022', admin: true },
  { sn: 34, name: 'अर्जुन यशवंत पाटील', village: 'जातेगांव', from: '19/05/2023', to: '19/07/2024' },
  { sn: 35, name: 'सतिष विनायक बोरसे', village: 'साकोरा', from: '20/07/2024', to: '06/02/2025' },
  { sn: 36, name: 'दर्शन अनिलकुमार आहेर', village: 'न्यायडोंगरी', from: '07/02/2025', to: '29/03/2026' },
  { sn: 37, name: 'एकनाथ कारभारी सदगीर', village: 'टाकळी खु', from: '30/03/2026', to: 'Present', current: true },
];

// उप सभापती कार्यकाळ — Vice-Chairman tenure (verbatim from /upsabhapati)
export const viceChairmanTenure = [
  { sn: 1, name: 'मुरलीधर भाऊशेठ तेली', village: 'नांदगाव', from: '14/10/1962', to: '16/04/1965' },
  { sn: 2, name: 'पांडूरंग बळवंत आंबेकर', village: 'मांडवड', from: '17/04/1965', to: '07/08/1967' },
  { sn: 3, name: 'रामराव तान्हा पाटील', village: 'साकोरा', from: '08/08/1967', to: '14/07/1971' },
  { sn: 4, name: 'वसंतराव हरिभाऊ सुरसे', village: 'साकोरा', from: '15/07/1971', to: '17/09/1973' },
  { sn: 5, name: 'भागाजी केरू घुगे', village: 'खादगांव', from: '02/04/1979', to: '18/07/1985' },
  { sn: 6, name: 'राजेंद्र कन्हैय्यालाल नहार', village: 'बोलठाण', from: '19/07/1985', to: '22/12/1991' },
  { sn: 7, name: 'एकनाथ कारभारी सदगीर', village: 'टाकळी खु', from: '23/12/1991', to: '23/06/1997' },
  { sn: 8, name: 'राजेंद्र कन्हैय्यालाल नहार', village: 'बोलठाण', from: '24/06/1997', to: '05/03/2003' },
  { sn: 9, name: 'रामचंद्र उमा चव्हाण', village: 'कासारी', from: '06/03/2003', to: '09/06/2005' },
  { sn: 10, name: 'लताबाई शिवाजी सरोदे', village: 'जळगाव खुर्द', from: '10/06/2005', to: '03/09/2006' },
  { sn: 11, name: 'वाल्मिक नामदेव पाटील', village: 'नांदगाव', from: '04/09/2006', to: '28/02/2008' },
  { sn: 12, name: 'देविदास केदा बनसोडे', village: 'बोराळे', from: '01/03/2008', to: '21/08/2008' },
  { sn: 13, name: 'उदय वसंतराव पवार', village: 'परधाडी', from: '22/08/2008', to: '05/12/2013' },
  { sn: 14, name: 'प्रमोद सुदामराव भाबड', village: 'वेहेळगांव', from: '06/12/2013', to: '29/07/2014' },
  { sn: 15, name: 'आण्णासाहेब वामन पगार', village: 'आमोदे', from: '30/07/2014', to: '19/08/2015' },
  { sn: 16, name: 'दत्तात्रय भानुदास निकम', village: 'लोढरे', from: '20/08/2015', to: '24/10/2016' },
  { sn: 17, name: 'भाऊसाहेब सुकदेव सदगीर', village: 'सोयगांव', from: '25/10/2016', to: '01/05/2017' },
  { sn: 18, name: 'भरत सुभाष शेलार', village: 'बिरोळे', from: '02/05/2017', to: '15/11/2017' },
  { sn: 19, name: 'पुंजाराम फकिरा जाधव', village: 'दहेगांव', from: '16/11/2017', to: '24/06/2018' },
  { sn: 20, name: 'गोरख फकिरा सरोदे', village: 'जळगाव खुर्द', from: '25/06/2018', to: '28/12/2018' },
  { sn: 21, name: 'अलकाताई विश्वासराव कवडे', village: 'नांदगांव', from: '29/12/2018', to: '04/06/2019' },
  { sn: 22, name: 'यशोदाबाई भागवत हेंबाडे', village: 'लोहशिंगवे', from: '05/06/2019', to: '04/12/2019' },
  { sn: 23, name: 'मनिषा भिमराज काटकर', village: 'लोढरे', from: '05/12/2019', to: '01/07/2020' },
  { sn: 24, name: 'एकनाथ कारभारी सदगीर', village: 'टाकळी खु', from: '02/07/2020', to: '20/01/2021' },
  { sn: 25, name: 'राजेंद्र सुदामराव देशमुख', village: 'हिसवळ बु', from: '21/01/2021', to: '06/03/2022' },
  { sn: 26, name: 'दिलीप गोविंद पगार', village: 'कळमदरी', from: '07/03/2022', to: '09/03/2022' },
  { sn: 27, name: 'पोपट मांगु सानप', village: 'वेहेळगांव', from: '19/05/2023', to: '14/03/2024' },
  { sn: 28, name: 'दिपक सुर्यभान मोरे', village: 'बिरोळे', from: '15/03/2024', to: '10/02/2025' },
  { sn: 29, name: 'अनिल साहेबराव सोनवणे', village: 'बोलठाण', from: '11/02/2025', to: '29/03/2026' },
  { sn: 30, name: 'यज्ञेश रामनिवास कलंत्री', village: 'नांदगाव', from: '30/03/2026', to: 'Present', current: true },
];

// Notices / news pulled from gallery categories that imply event coverage on the source site
export const notices = [
  {
    date: '2025-04-01',
    tag: { mr: 'विक्रमी उलाढाल', en: 'Milestone' },
    titleMr: 'सन २०२४-२५ ची विक्रमी उलाढाल',
    titleEn: 'Record turnover for FY 2024-25 across yards',
  },
  {
    date: '2026-03-30',
    tag: { mr: 'नियुक्ती', en: 'Appointment' },
    titleMr: 'श्री. एकनाथ कारभारी सदगीर — नवीन सभापती',
    titleEn: 'Eknath Karbhari Sadgir takes charge as the new Chairman',
  },
  {
    date: '2025-02-07',
    tag: { mr: 'सभापती निवड', en: 'Election' },
    titleMr: 'दर्शनभाऊ आहेर सभापती निवड',
    titleEn: 'Darshan Aher elected Chairman',
  },
  {
    date: '2024-07-20',
    tag: { mr: 'सभापती निवड', en: 'Election' },
    titleMr: 'श्री. सतिष बोरसे सभापती निवड',
    titleEn: 'Satish Borse elected Chairman',
  },
  {
    date: '2023-09-16',
    tag: { mr: 'सभा', en: 'Meeting' },
    titleMr: 'वार्षिक सर्वसाधारण सभा क्र. १८',
    titleEn: '18th Annual General Meeting held',
  },
  {
    date: '2023-05-19',
    tag: { mr: 'निवड', en: 'Selection' },
    titleMr: 'सभापती-उपसभापती निवड',
    titleEn: 'Chairman & Vice-Chairman selection ceremony',
  },
  {
    date: '2022-09-01',
    tag: { mr: 'प्रमाणपत्र', en: 'Certification' },
    titleMr: 'बाजार समितीचे आय.एस.ओ. प्रमाणपत्र अनावरण',
    titleEn: 'ISO certification unveiled for the committee',
  },
  {
    date: '2022-03-15',
    tag: { mr: 'विकासकामे', en: 'Development' },
    titleMr: 'बोलठाण यार्ड विकासकामे उद्घाटन',
    titleEn: 'Bolthan yard development works inaugurated',
  },
];

// Gallery categories surfaced from /gallery (imageCount preserved)
export const gallery = [
  { caption: { mr: 'सन २०२४-२५ ची विक्रमी उलाढाल', en: 'Record turnover · FY 2024-25' }, count: 2, color: 'from-harvest-400 to-harvest-700' },
  { caption: { mr: 'दर्शनभाऊ आहेर सभापती निवड', en: 'Darshan Aher · Chairman selection' }, count: 10, color: 'from-forest-700 to-forest-900' },
  { caption: { mr: 'सतिष बोरसे सभापती निवड', en: 'Satish Borse · Chairman 20 Jul 2024' }, count: 9, color: 'from-forest-600 to-ink-800' },
  { caption: { mr: 'वार्षिक मिटींग १६.०९.२०२३', en: 'Annual meeting · 16 Sep 2023' }, count: 10, color: 'from-harvest-500 to-forest-700' },
  { caption: { mr: 'वार्षिक सर्वसाधारण सभा क्र. १८', en: '18th Annual General Meeting' }, count: 2, color: 'from-forest-800 to-harvest-700' },
  { caption: { mr: 'बोलठाण यार्ड विकासकामे उद्घाटन', en: 'Bolthan yard inauguration' }, count: 1, color: 'from-harvest-600 to-forest-800' },
  { caption: { mr: 'आय.एस.ओ. प्रमाणपत्र अनावरण', en: 'ISO certification unveiled' }, count: 1, color: 'from-forest-700 to-harvest-600' },
  { caption: { mr: 'कोविड कार्य', en: 'COVID response' }, count: 4, color: 'from-ink-700 to-forest-900' },
  { caption: { mr: 'कर्मचारी समूह छायाचित्र', en: 'Employee group photo' }, count: 1, color: 'from-forest-600 to-forest-900' },
  { caption: { mr: 'मार्केट कार्यालय', en: 'Market office' }, count: 2, color: 'from-harvest-500 to-harvest-800' },
  { caption: { mr: 'दैनिक सकाळ — वृत्त संग्रह', en: 'Daily Sakal · press clippings' }, count: 8, color: 'from-forest-800 to-ink-900' },
  { caption: { mr: 'दैनिक पुढारी — वृत्त संग्रह', en: 'Daily Pudhari · press clippings' }, count: 5, color: 'from-harvest-600 to-forest-700' },
];

export const downloads = [
  {
    title: { mr: 'मोबाईल अ‍ॅप — Android', en: 'Mobile App · Android APK' },
    file: 'BsoftAgriNandgaonNewUpBajar10092025.apk',
    note: { mr: 'कर्मचारी व व्यापारी यांसाठी', en: 'For staff & traders' },
  },
];

export const contact = {
  primaryAddressMr: 'येवला रोड, मार्केट यार्ड, नांदगाव, ता. नांदगाव, जि. नाशिक',
  primaryAddressEn: 'Yeola Road, Market Yard, Nandgaon, Tal. Nandgaon, Dist. Nashik',
  phone: '02552-242242',
  emails: ['am_nandgaon@msamb.com'],
  hoursMr: 'सोम — शनि · सकाळी १० ते सायंकाळी ५',
  hoursEn: 'Mon — Sat · 10:00 AM to 5:00 PM',
  branches: [
    { mr: 'नांदगाव मुख्य कार्यालय', en: 'Nandgaon main office', addr: 'येवला रोड, मार्केट यार्ड, नांदगाव', phone: '02552-242242' },
    { mr: 'बोलठाण उपबाजार', en: 'Bolthan sub-market', addr: 'मु.पो. बोलठाण, ता. नांदगाव', phone: '02552-245588' },
    { mr: 'न्यायडोंगरी उपबाजार', en: 'Nyaydongri sub-market', addr: 'मु.पो. न्यायडोंगरी, ता. नांदगाव', phone: '02552-242242' },
    { mr: 'वेहेळगांव शाखा', en: 'Vehelgaon branch', addr: 'मु.पो. वेहेळगांव, ता. नांदगाव', phone: '02552-242242' },
  ],
};

export const footerLinks = {
  org: [
    { mr: 'स्थापना', en: 'Formation', to: '/about' },
    { mr: 'ठळक वैशिष्ट्ये', en: 'Facilities', to: '/about#facilities' },
    { mr: 'सभापती कार्यकाळ', en: 'Chairman Tenure', to: '/organization#tenure' },
    { mr: 'संचालक मंडळ', en: 'Board of Directors', to: '/organization#board' },
    { mr: 'कर्मचारी वृंद', en: 'Staff', to: '/organization#staff' },
  ],
  schemes: [
    { mr: 'राष्ट्रीय कृषी बाजार', en: 'NAM', to: '/schemes' },
    { mr: 'शेतमाल तारण योजना', en: 'Pledge Finance', to: '/schemes' },
    { mr: 'पणन पुस्तिका', en: 'Marketing Booklet', to: '/schemes' },
    { mr: 'समुद्रमार्ग अनुदान', en: 'Sea Subsidy', to: '/schemes' },
    { mr: 'सेवानिवृत्ती योजना', en: 'Pension', to: '/schemes' },
  ],
  resources: [
    { mr: 'लिलाव टोकन — नांदगाव', en: 'Tokens — Nandgaon', to: '/tokens' },
    { mr: 'लिलाव टोकन — बोलठाण', en: 'Tokens — Bolthan', to: '/tokens' },
    { mr: 'मोबाईल अ‍ॅप', en: 'Mobile App APK', to: '/tokens' },
    { mr: 'गॅलरी', en: 'Gallery', to: '/gallery' },
    { mr: 'लॉगिन', en: 'Login', to: '/tokens' },
  ],
};
