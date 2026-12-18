/**
 * ============================================================================
 * অংশিকার অন্নপ্রাশন — সম্পাদনাযোগ্য তথ্য ও কনফিগারেশন
 * (EDITABLE INVITATION DATA — Update menu items, event timings, and audio here)
 * ============================================================================
 */

export interface FamilyMember {
  id: string;
  relation: string;
  name: string;
  iconType:
  | 'father'
  | 'mother'
  | 'brother'
  | 'grandfather_paternal'
  | 'grandmother_paternal'
  | 'grandfather_maternal'
  | 'grandmother_maternal'
  | 'uncle';
  column: 'left' | 'right';
  side: 'paternal' | 'maternal';
  blessingNote: string;
}

export interface EventItem {
  id: string;
  title: string;
  englishDate: string;
  bengaliDate: string;
  day: string;
  /** সময় পরে যোগ করতে চাইলে নিচের ফিল্ডে লিখুন (যেমন: "সকাল ১১:০০ ঘটিকা" বা "সন্ধ্যা ৬:৩০ ঘটিকা") */
  timing: string;
  badgeText: string;
  highlightNote: string;
}

export interface FoodCategory {
  id: string;
  title: string;
  subtitle: string;
  plateVariant: 'rice' | 'fish' | 'veg' | 'sweet' | 'drink';
  /** নিচের items তালিকায় আপনার পছন্দের পদগুলো যোগ বা পরিবর্তন করুন */
  items: string[];
}

export interface ContactPerson {
  id: string;
  label: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
}

export interface MonthlyMemoryPhoto {
  id: string;
  monthLabelBn: string;
  monthLabelEn: string;
  title: string;
  caption: string;
  photoSrc: string;
  photoAlt: string;
}

export const INVITATION_DATA = {
  hero: {
    heading: 'শুভ অন্নপ্রাশন',
    subGreeting:
      'আমাদের ছোট্ট রাজকন্যা অংশিকার অন্নপ্রাশন অনুষ্ঠানে আপনাকে জানাই সাদর আমন্ত্রণ।',
    ctaLabel: 'আমন্ত্রণ দেখতে এগিয়ে চলুন',
    scrollHint: 'নিচে স্ক্রল করুন',
  },

  baby: {
    sectionHeading: 'আমাদের ছোট্ট রাজকন্যা',
    name: 'অংশিকা',
    photoSrc: './images/anshika-portrait.jpg',
    photoAlt: 'ছোট্ট রাজকন্যা অংশিকার আসল ছবি',
    poemLines: [
      'আমি তোমাদের ছোট্ট অংশিকা, খাব আমি ভাত;',
      'তোমরা সবাই  আসবে সেদিন, দিতে আশীর্বাদ।',
      'আড্ডা হবে, মজা হবে, হবে ফটোশুট;',
      'না আসলে মিস হবে, আমার নতুন লুক।',
      'বাবা যতন, মা লক্ষ্মী, খুশিতে আত্মহারা;',
      'অংশু দাদা বলছে আমায়, “তুই যে সবার সেরা।”',
      'নতুন জামা, নতুন শাড়ি, শপিং হলো ভারী ভারী;',
      'তাইতো বলি, এসো সবাই, কোরো না যে দেরি।',
      'আশীর্বাদ আর আদর নিয়ে, এসো আমার বাড়ি;',
      'না আসলে তোমরা, সবাই তোমাদের সবার সাথে আড়ি।',
    ],
  },

  memories: {
    badge: '৬ মাসের মধুর স্মৃতি',
    heading: 'ছোট্ট অংশিকার বেড়ে ওঠা',
    subtitle: 'মাস পেরিয়ে মাসের গল্পে—আমাদের আদরের রাজকন্যার মিষ্টি কিছু মুহূর্ত।',
    photos: [
      {
        id: 'july-1',
        monthLabelBn: 'জুলাই ২০২৬',
        monthLabelEn: 'July',
        title: 'পৃথিবীতে প্রথম আগমন',
        caption:
          '৩রা জুলাই ২০২৬—প্রথমবার কোলে তুলে নেওয়া আমাদের ছোট্ট রাজকন্যা, মায়ের আদরের উষ্ণ কাঁথায় শান্তির ঘুম।',
        photoSrc: './images/anshika-july-1.jpg',
        photoAlt: 'জুলাই মাসে সদ্যোজাত অংশিকার ঘুমন্ত মুহূর্ত',
      },
      {
        id: 'july-2',
        monthLabelBn: 'জুলাই ২০২৬',
        monthLabelEn: 'July',
        title: 'প্রথম দিনের মিষ্টি স্বপ্ন',
        caption:
          'আলোয় ভরা প্রথম দিন—নরম গোলাপি-কমলা চাদরে মোড়া এক মুঠো স্বর্গীয় আনন্দ আমাদের জীবনে এসে পৌঁছাল।',
        photoSrc: './images/anshika-july-2.jpg',
        photoAlt: '৩রা জুলাই ২০২৬ তারিখে সদ্যোজাত অংশিকা',
      },
      {
        id: 'july-3',
        monthLabelBn: 'জুলাই ২০২৬',
        monthLabelEn: 'July',
        title: 'নিষ্পাপ ঘুমের পুতুল',
        caption:
          'গোলাপি তুলতুলে গাল আর কোঁকড়া কালো চুল—আদরের হাতে নিশ্চিন্তে ঘুমিয়ে থাকা আমাদের ছোট্ট পরী।',
        photoSrc: './images/anshika-july-3.jpg',
        photoAlt: 'জুলাই মাসে প্রিয়জনের কোলে ঘুমন্ত অংশিকা',
      },
      {
        id: 'july-4',
        monthLabelBn: 'জুলাই ২০২৬',
        monthLabelEn: 'July',
        title: 'নতুন পৃথিবী দেখার প্রথম চোখ',
        caption:
          'ধীরে ধীরে চোখ মেলে চারপাশের নতুন পৃথিবীটাকে চেনার চেষ্টা—বাড়ির নতুন অতিথি আর সবার নয়নের মণি।',
        photoSrc: './images/anshika-july-4.jpg',
        photoAlt: 'জুলাই মাসে বিছানায় শুয়ে তাকিয়ে থাকা ছোট্ট অংশিকা',
      },
      {
        id: 'august',
        monthLabelBn: 'আগস্ট ২০২৬',
        monthLabelEn: 'August',
        title: 'দাদার কোলে ছোট্ট পরী',
        caption:
          'দাদা অংশুর আদরভরা কোলে নিশ্চিন্তে শুয়ে থাকা মিষ্টি অংশিকা—ভাই-বোনের এই অটুট ভালোবাসাই আমাদের সবচেয়ে বড় আনন্দ।',
        photoSrc: './images/anshika-august.jpg',
        photoAlt: 'আগস্ট মাসে দাদা অংশুর কোলে ছোট্ট অংশিকা',
      },
      {
        id: 'september',
        monthLabelBn: 'সেপ্টেম্বর ২০২৬',
        monthLabelEn: 'September',
        title: 'বড় চশমায় দুষ্টু-মিষ্টি চাহনি',
        caption:
          'কপালে ছোট্ট কাজলের টিপ আর মাথায় বড় চশমা—বিস্ময়ভরা ওই দুটি চোখে যেন সারা পৃথিবীর কৌতূহল আর মিষ্টি দুষ্টুমি লুকিয়ে আছে।',
        photoSrc: './images/anshika-september.jpg',
        photoAlt: 'সেপ্টেম্বর মাসে বড় চশমা মাথায় ছোট্ট অংশিকা',
      },
      {
        id: 'october',
        monthLabelBn: 'অক্টোবর ২০২৬',
        monthLabelEn: 'October',
        title: 'ছোট্ট পায়ে বড় হওয়ার গল্প',
        caption:
          'হালকা গোলাপি পোশাকে, প্রিয়জনদের হাত ধরে একটু একটু করে দাঁড়িয়ে ওঠার চেষ্টা—প্রতিটি দিনেই আমাদের রাজকন্যা আরও একটু বড় হয়ে উঠছে।',
        photoSrc: './images/anshika-october.jpg',
        photoAlt: 'অক্টোবর মাসে গোলাপি পোশাকে দাঁড়িয়ে থাকা ছোট্ট অংশিকা',
      },
      {
        id: 'november-1',
        monthLabelBn: 'নভেম্বর ২০২৬',
        monthLabelEn: 'November',
        title: 'কালো চশমায় ছোট্ট তারকা',
        caption:
          'কমলা রঙের ছোট্ট জামা আর চোখে বড় কালো রোদচশমা—নভেম্বরের মিষ্টি দিনে আমাদের রাজকন্যার দারুণ স্টাইলিশ লুক!',
        photoSrc: './images/anshika-november-1.jpeg',
        photoAlt: 'নভেম্বর মাসে কালো সানগ্লাস পরা ছোট্ট অংশিকা',
      },
      {
        id: 'november-2',
        monthLabelBn: 'নভেম্বর ২০২৬',
        monthLabelEn: 'November',
        title: 'প্রিয়জন ও দাদাদের স্নেহের ঘের',
        caption:
          'লাল-সাদা শীতের পোশাকে প্রিয়জনের কোলে ছোট্ট অংশিকা, আর পাশে দাদাদের প্রাণখোলা হাসি—ভালোবাসায় ভরা এক অমূল্য পারিবারিক মুহূর্ত।',
        photoSrc: './images/anshika-november-2.jpeg',
        photoAlt: 'নভেম্বর মাসে পরিবার ও দাদাদের সঙ্গে ছোট্ট অংশিকা',
      },
      {
        id: 'november-3',
        monthLabelBn: 'নভেম্বর ২০২৬',
        monthLabelEn: 'November',
        title: 'দুষ্টু-মিষ্টি সানগ্লাস পোজ',
        caption:
          'কালো চশমার আড়াল থেকেও উঁকি দিচ্ছে নিষ্পাপ দুটি চোখ—ক্যামেরার সামনে আমাদের ছোট্ট মহারানীর আরেকটি মিষ্টি পোজ!',
        photoSrc: './images/anshika-november-3.jpeg',
        photoAlt: 'নভেম্বর মাসে সানগ্লাস পরে অংশিকার মিষ্টি পোজ',
      },
      {
        id: 'november-4',
        monthLabelBn: 'নভেম্বর ২০২৬',
        monthLabelEn: 'November',
        title: 'স্নানের ফেনায় মিষ্টি চুল',
        caption:
          'সকালের মিষ্টি রোদে স্নানের সময় শ্যাম্পুর ফেনায় তৈরি ছোট্ট দুটি চুলের ঝুঁটি—অংশিকার নির্মল চাহনি সবার মন ভরিয়ে দেয়।',
        photoSrc: './images/anshika-november-4.jpeg',
        photoAlt: 'নভেম্বর মাসে স্নানের সময় মিষ্টি অংশিকা',
      },
      {
        id: 'november-5',
        monthLabelBn: 'নভেম্বর ২০২৬',
        monthLabelEn: 'November',
        title: 'দাদার সঙ্গে মিষ্টি সেলফি',
        caption:
          'দাদার কাঁধে মাথা রেখে মিষ্টি সেলফি—লাল হুডিতে ছোট্ট অংশিকার আদুরে মুখ আর দাদার স্নেহভরা হাসি।',
        photoSrc: './images/anshika-november-5.jpeg',
        photoAlt: 'নভেম্বর মাসে দাদা অংশুর সঙ্গে ছোট্ট অংশিকার সেলফি',
      },
      {
        id: 'november-6',
        monthLabelBn: 'নভেম্বর ২০২৬',
        monthLabelEn: 'November',
        title: 'মিষ্টি রোদে সকালের স্নান',
        caption:
          'শীতের নরম রোদে বসে যত্নে সকালের স্নান—আদর আর ভালোবাসায় কাটছে আমাদের রাজকন্যার প্রতিটি সকাল।',
        photoSrc: './images/anshika-november-6.jpeg',
        photoAlt: 'নভেম্বর মাসে রোদে বসে সকালের স্নানের মুহূর্তে অংশিকা',
      },
      {
        id: 'november-7',
        monthLabelBn: 'নভেম্বর ২০২৬',
        monthLabelEn: 'November',
        title: 'স্নান শেষে কৌতূহলী চাহনি',
        caption:
          'হাতে কালো বালা আর ভেজা চুলে চারপাশ ঘুরে দেখার বিস্ময়—প্রতিটি দিন যেন নতুন কিছু আবিষ্কারের আনন্দ নিয়ে আসে।',
        photoSrc: './images/anshika-november-7.jpeg',
        photoAlt: 'নভেম্বর মাসে স্নানের সময় চারপাশ দেখা ছোট্ট অংশিকা',
      },
      {
        id: 'december-1',
        monthLabelBn: 'ডিসেম্বর ২০২৬',
        monthLabelEn: 'December',
        title: 'মায়ের কোলে ভুবনভোলানো হাসি',
        caption:
          'গোলাপি চেক ফ্রকে মায়ের কোলে উঠে খিলখিলিয়ে হাসি—মা-মেয়ের এই নির্মল ভালোবাসার মুহূর্তটি যেন পুরো পৃথিবী আলোকিত করে তোলে।',
        photoSrc: './images/anshika-december-1.jpeg',
        photoAlt: 'ডিসেম্বর মাসে মায়ের কোলে হাস্যোজ্জ্বল অংশিকা',
      },
      {
        id: 'december-2',
        monthLabelBn: 'ডিসেম্বর ২০২৬',
        monthLabelEn: 'December',
        title: 'শীতের হুডিতে আদুরে রাজকন্যা',
        caption:
          'সবুজ ও তারা-ছাপা শীতের পোশাক পরে বিছানায় শুয়ে উজ্জ্বল চোখে তাকিয়ে থাকা—ডিসেম্বরের মিষ্টি শীতে একদম আদুরে রাজকন্যা।',
        photoSrc: './images/anshika-december-2.jpeg',
        photoAlt: 'ডিসেম্বর মাসে সবুজ শীতের পোশাকে ছোট্ট অংশিকা',
      },
      {
        id: 'december-3',
        monthLabelBn: 'ডিসেম্বর ২০২৬',
        monthLabelEn: 'December',
        title: 'ছোট্ট হাতে সবাইকে হ্যালো!',
        caption:
          'মায়ের কোলে বসে ছোট্ট হাত নেড়ে যেন সবাইকে কাছে ডাকছে অংশিকা—অন্নপ্রাশনের উৎসবে সবার আশীর্বাদের অপেক্ষায় আছে সে।',
        photoSrc: './images/anshika-december-3.jpeg',
        photoAlt: 'ডিসেম্বর মাসে মায়ের কোলে হাত নেড়ে ডাকা অংশিকা',
      },
      {
        id: 'december-4',
        monthLabelBn: 'ডিসেম্বর ২০২৬',
        monthLabelEn: 'December',
        title: 'পুজোর প্রাঙ্গণে আশীর্বাদের মুহূর্ত',
        caption:
          'হলুদ শীতের পোশাকে দেবীর পবিত্র প্রতিমার সামনে প্রিয়জনের কোলে ছোট্ট অংশিকা—আশীর্বাদে সুন্দর ও মঙ্গলময় হোক তার আগামী দিন।',
        photoSrc: './images/anshika-december-4.jpeg',
        photoAlt: 'ডিসেম্বর মাসে প্রতিমার সামনে হলুদ পোশাকে ছোট্ট অংশিকা',
      },
      {
        id: 'december-5',
        monthLabelBn: 'ডিসেম্বর ২০২৬',
        monthLabelEn: 'December',
        title: 'উজ্জ্বল চোখের মিষ্টি গল্প',
        caption:
          'কপালে কাজলের টিপ আর গোল গোল উজ্জ্বল চোখ—ছয় মাসের পথে পা রেখে প্রতিদিন নতুন হাসি আর আনন্দে ভরিয়ে দিচ্ছে আমাদের ঘর।',
        photoSrc: './images/anshika-december-5.jpeg',
        photoAlt: 'ডিসেম্বর মাসে উজ্জ্বল চোখে তাকানো ছোট্ট অংশিকা',
      },
    ] as MonthlyMemoryPhoto[],
  },

  family: {
    heading: 'আমার পরিচয়',
    members: [
      {
        id: 'father',
        relation: 'বাবা',
        name: 'যতন হালদার',
        iconType: 'father',
        column: 'left',
        side: 'paternal',
        blessingNote: 'আদরের রাজকন্যার প্রথম অন্নগ্রহণে বাবার মন আজ অফুরান আনন্দ ও আশীর্বাদে ভরে উঠেছে।',
      },
      {
        id: 'mother',
        relation: 'মা',
        name: 'লক্ষ্মী হালদার',
        iconType: 'mother',
        column: 'left',
        side: 'paternal',
        blessingNote: 'মায়ের কোল আলো করে বেড়ে উঠছে আমাদের ছোট্ট রাজকন্যা অংশিকা।',
      },
      {
        id: 'brother',
        relation: 'দাদা',
        name: 'অংশু হালদার',
        iconType: 'brother',
        column: 'left',
        side: 'paternal',
        blessingNote: 'দাদার আদর, খুনসুটি আর অফুরান ভালোবাসায় রঙিন হয়ে উঠুক ছোট্ট বোনের শৈশব।',
      },
      {
        id: 'paternal-grandfather',
        relation: 'ঠাকুরদা',
        name: 'স্বর্গীয় নারায়ণ চন্দ্র হালদার',
        iconType: 'grandfather_paternal',
        column: 'left',
        side: 'paternal',
        blessingNote: 'স্বর্গীয় ঠাকুরদার পবিত্র স্মৃতি ও চিরন্তন আশীর্বাদ অংশিকার পথ আলোকিত করুক।',
      },
      {
        id: 'paternal-grandmother',
        relation: 'ঠাকুরমা',
        name: 'যমুনা হালদার',
        iconType: 'grandmother_paternal',
        column: 'left',
        side: 'paternal',
        blessingNote: 'ঠাকুরমার স্নেহ, গল্প আর আশীর্বাদে ভরে থাকুক অংশিকার শৈশব।',
      },
      {
        id: 'maternal-grandfather',
        relation: 'দাদু',
        name: 'অভিরাম হালদার',
        iconType: 'grandfather_maternal',
        column: 'right',
        side: 'maternal',
        blessingNote: 'দাদুর আদর আর স্নেহভরা আশীর্বাদ রইল ছোট্ট অংশিকার জন্য।',
      },
      {
        id: 'maternal-grandmother',
        relation: 'দিদা',
        name: 'চপলা হালদার',
        iconType: 'grandmother_maternal',
        column: 'right',
        side: 'maternal',
        blessingNote: 'দিদিমণির স্নেহ ও মিষ্টি আদরে ঘেরা অংশিকার অন্নপ্রাশনের শুভ দিন।',
      },
      {
        id: 'uncle',
        relation: 'মামা',
        name: 'গোপাল হালদার',
        iconType: 'uncle',
        column: 'right',
        side: 'maternal',
        blessingNote: 'অন্নপ্রাশনের পুণ্য লগ্নে মামার হাতে ভাত ও অফুরান ভালোবাসা।',
      },
    ] as FamilyMember[],
  },

  schedule: {
    heading: 'অনুষ্ঠান সূচি',
    events: [
      {
        id: 'pritibhoj',
        title: 'প্রীতিভোজ',
        englishDate: '১৭ই জানুয়ারী ২০২৭',
        bengaliDate: '২রা মাঘ ১৪৩৩',
        day: 'রবিবার',
        // সময় নির্ধারিত হলে এখানে পরিবর্তন করুন (উদাহরণ: "দুপুর ১:০০ টা ও সন্ধ্যা ৭:০০ টা")
        timing: 'সময় শীঘ্রই জানানো হবে',
        badgeText: 'শুভ আমন্ত্রণ • প্রীতিভোজ',
        highlightNote: 'প্রিয়জনদের সঙ্গে আনন্দ, আশীর্বাদ ও আপ্যায়ন',
      },
    ] as EventItem[],
  },

  venue: {
    heading: 'অনুষ্ঠানের ঠিকানা',
    bengaliAddressLines: ['নিসিন্দা কলোনি, ফারাক্কা,', 'মুর্শিদাবাদ, পশ্চিমবঙ্গ।'],
    englishAddress: 'Nisinda Colony, Farraka, Murshidabad, West Bengal, India.',
    directionsCta: 'রাস্তা দেখে নিন',
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Nisinda+Colony,+Farraka,+Murshidabad,+West+Bengal,+India',
  },

  food: {
    heading: 'খাওয়া-দাওয়ার আয়োজন',
    notice:
      'অতিথি আপ্যায়নের সম্পূর্ণ মেনু শীঘ্রই চূড়ান্ত করে এখানে যুক্ত করা হবে।',
    categories: [
      {
        id: 'rice-breads',
        title: 'ভাত ও অন্যান্য পদ',
        subtitle: 'মূল আহার ও সাথের পদ',
        plateVariant: 'rice',
        items: [
          'পদ ১ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ২ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ৩ — মেনু শীঘ্রই যুক্ত করা হবে',
        ],
      },
      {
        id: 'fish-meat',
        title: 'মাছ ও মাংস',
        subtitle: 'ঐতিহ্যবাহী আমিষ আয়োজন',
        plateVariant: 'fish',
        items: [
          'পদ ১ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ২ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ৩ — মেনু শীঘ্রই যুক্ত করা হবে',
        ],
      },
      {
        id: 'veg',
        title: 'নিরামিষ পদ',
        subtitle: 'বাঙালি সাবেকি নিরামিষ পদ',
        plateVariant: 'veg',
        items: [
          'পদ ১ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ২ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ৩ — মেনু শীঘ্রই যুক্ত করা হবে',
        ],
      },
      {
        id: 'sweets',
        title: 'মিষ্টি ও ডেজার্ট',
        subtitle: 'মিষ্টিমুখ ও শেষপাতের আয়োজন',
        plateVariant: 'sweet',
        items: [
          'পদ ১ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ২ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পদ ৩ — মেনু শীঘ্রই যুক্ত করা হবে',
        ],
      },
      {
        id: 'drinks',
        title: 'পানীয় ও শরবত',
        subtitle: 'স্বাগত পানীয় ও সতেজ শরবত',
        plateVariant: 'drink',
        items: [
          'পানীয় ১ — মেনু শীঘ্রই যুক্ত করা হবে',
          'পানীয় ২ — মেনু শীঘ্রই যুক্ত করা হবে',
        ],
      },
    ] as FoodCategory[],
  },

  music: {
    /**
     * আপনার নিজের অডিও ফাইল ব্যবহার করতে:
     * ১. ফাইলটি `public/audio/invitation-music.mp3` হিসেবে রাখুন।
     * ২. নিচে `customAudioUrl: './audio/invitation-music.mp3'` লিখুন।
     * ফাঁকা (`''`) থাকলে একটি মধুর ঐতিহ্যবাহী যন্ত্রসংগীত প্লেসহোল্ডার বাজবে।
     */
    customAudioUrl: './audio/invitation-music.mp3',
    placeholderTitle: 'মঙ্গল ধ্বনি (প্লেসহোল্ডার যন্ত্রসংগীত)',
    customTitle: 'অংশিকার অন্নপ্রাশনের সুর',
  },

  contact: {
    heading: 'যোগাযোগ',
    phones: [
      {
        id: 'phone-1',
        label: 'ফোন / হোয়াটসঅ্যাপ ১',
        phoneDisplay: '9434337234',
        phoneHref: 'tel:+919434337234',
        whatsappHref:
          'https://wa.me/919434337234?text=' +
          encodeURIComponent(
            'নমস্কার! অংশিকার অন্নপ্রাশন অনুষ্ঠানের আমন্ত্রণপত্র পেয়েছি। আমাদের শুভেচ্ছা রইল।'
          ),
      },
      {
        id: 'phone-2',
        label: 'ফোন / হোয়াটসঅ্যাপ ২',
        phoneDisplay: '7908433717',
        phoneHref: 'tel:+917908433717',
        whatsappHref:
          'https://wa.me/917908433717?text=' +
          encodeURIComponent(
            'নমস্কার! অংশিকার অন্নপ্রাশন অনুষ্ঠানের আমন্ত্রণপত্র পেয়েছি। আমাদের শুভেচ্ছা রইল।'
          ),
      },
    ] as ContactPerson[],
    closingInvitation: 'আপনার উপস্থিতি আমাদের আনন্দকে বহুগুণ বাড়িয়ে দেবে।',
    closingBlessing: 'অংশিকার জন্য অনেক ভালোবাসা ও আশীর্বাদ কামনা করি।',
  },
} as const;
