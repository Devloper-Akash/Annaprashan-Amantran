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
      'আমি হলাম ছোট্ট অংশিকা, খাব আমি ভাত;',
      'সবাই কিন্তু আসবে সেদিন, দিতে আশীর্বাদ।',
      'আড্ডা হবে, মজা হবে, হবে ফটোশুট;',
      'না আসলে মিস হবে, আমার নতুন লুক।',
      'বাবা যতন, মা লক্ষ্মী, খুশিতে আত্মহারা;',
      'দাদা অংশু বলছে আমায়, “তুই যে সবার সেরা।”',
      'নতুন জামা, নতুন শাড়ি, শপিং হলো ভারী;',
      'তাইতো বলি, এসো সবাই, কোরো না যে দেরি।',
      'আশীর্বাদ আর আদর নিয়ে, এসো আমার বাড়ি;',
      'না আসলে তোমরা সবাই, সবার সাথে আড়ি।',
    ],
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
        relation: 'দিদি',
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
        id: 'annaprashan',
        title: 'শুভ অন্নপ্রাশন',
        englishDate: '১০ই জানুয়ারী ২০২৭',
        bengaliDate: '২৫শে পৌষ ১৪৩৩',
        day: 'রবিবার',
        // সময় নির্ধারিত হলে এখানে পরিবর্তন করুন (উদাহরণ: "সকাল ১১:০০ টা")
        timing: 'সময় শীঘ্রই জানানো হবে',
        badgeText: 'প্রথম পর্ব • অন্নপ্রাশন',
        highlightNote: 'ছোট্ট অংশিকার জীবনের প্রথম অন্নগ্রহণ ও আশীর্বাদ',
      },
      {
        id: 'pritibhoj',
        title: 'প্রীতিভোজ',
        englishDate: '১৭ই জানুয়ারী ২০২৭',
        bengaliDate: '২রা মাঘ ১৪৩৩',
        day: 'রবিবার',
        // সময় নির্ধারিত হলে এখানে পরিবর্তন করুন (উদাহরণ: "দুপুর ১:০০ টা ও সন্ধ্যা ৭:০০ টা")
        timing: 'সময় শীঘ্রই জানানো হবে',
        badgeText: 'দ্বিতীয় পর্ব • প্রীতিভোজ',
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
