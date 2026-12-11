import { Sector } from '../../core/models/content.model';

/** Content for the "Investments Sector" page. Edit text, images and projects here. */
export const investments: Sector = {
  id: "investments",
  name: {
    en: "Investments Sector",
    ar: "قطاع الاستثمارات"
  },
  summary: {
    en: "Real estate development and hospitality",
    ar: "التطوير العقاري والضيافة"
  },
  intro: {
    en: "The investment sector works through two units: real estate development and marketing, qualified by the Ministry of Municipalities and Housing, and Al Othaim United Hospitality, active in hotels and hospitality for more than twenty years.",
    ar: "يعمل قطاع الاستثمار من خلال وحدتين: وحدة التطوير والتسويق العقاري المؤهلة من وزارة البلديات والإسكان، والعثيم المتحدة للضيافة العاملة في الفنادق والضيافة منذ أكثر من عشرين عامًا."
  },
  cover: "assets/images/services/investment2.webp",
  servicesIntro: {
    en: "Real estate development across the Kingdom, and hotel and hospitality services in Riyadh and Makkah.",
    ar: "تطوير عقاري على مستوى المملكة، وخدمات فندقية وضيافة في الرياض ومكة المكرمة."
  },
  services: [
    { title: { en: "Real estate development", ar: "التطوير العقاري" }, description: { en: "Developing land and existing properties, from master plans to villas, towers and markets.", ar: "تطوير الأراضي والعقارات القائمة، من المخططات إلى الفلل والأبراج والأسواق." } },
    { title: { en: "Tourist accommodation", ar: "الإيواء السياحي" }, description: { en: "Developing housing services and tourist accommodation facilities.", ar: "تطوير خدمات الإسكان ومرافق الإيواء السياحي." } },
    { title: { en: "Hotel management", ar: "إدارة الفنادق" }, description: { en: "Management and provision of hotel services.", ar: "إدارة وتقديم الخدمات الفندقية." } },
    { title: { en: "Food and beverage", ar: "الطعام والشراب" }, description: { en: "Food and beverage services for our hotels and guests.", ar: "خدمات الطعام والشراب لفنادقنا وضيوفنا." } },
    { title: { en: "Events and entertainment", ar: "الحفلات والترفيه" }, description: { en: "Entertainment services, and events and conferences services.", ar: "خدمات الترفيه وخدمات الحفلات والمؤتمرات." } },
    { title: { en: "Tourism logistics", ar: "اللوجستيات السياحية" }, description: { en: "Transportation and tourism logistics services.", ar: "خدمات النقل والخدمات اللوجستية السياحية." } }
  ],
  gallery: [
    "assets/images/investment/proj8.jpg",
    "assets/images/investment/proj14.png",
    "assets/images/investment/proj11.png"
  ],
  projects: [
    {
      title: {
        en: "Al-Nakheel Master Plan in Al-Jouf",
        ar: "المخطط الرئيسي للنخيل في الجوف"
      },
      description: {
        en: "Comprehensive master plan development project for residential and commercial development in Al-Jouf region.",
        ar: "مشروع تطوير مخطط رئيسي شامل للتطوير السكني والتجاري في منطقة الجوف."
      },
      image: "assets/images/investment/proj1.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "Al-Naseriyah Master Plan in Riyadh",
        ar: "المخطط الرئيسي للناصرية في الرياض"
      },
      description: {
        en: "Strategic master plan development for mixed-use community in Riyadh with residential, commercial, and recreational facilities.",
        ar: "تطوير مخطط رئيسي استراتيجي لمجتمع متعدد الاستخدامات في الرياض مع مرافق سكنية وتجارية وترفيهية."
      },
      image: "assets/images/investment/proj2.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "Al Falah Villas in Riyadh",
        ar: "فلل الفلاح في الرياض"
      },
      description: {
        en: "Premium residential villa development project offering luxury living spaces in prime Riyadh location.",
        ar: "مشروع تطوير فلل سكنية فاخرة يوفر مساحات معيشة فاخرة في موقع متميز في الرياض."
      },
      image: "assets/images/investment/proj3.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "Al-Qaswaa Villas in Al-Madinah Al-Munawwarah",
        ar: "فلل القصواء في المدينة المنورة"
      },
      description: {
        en: "Exclusive villa development project in the holy city of Medina, combining modern amenities with cultural heritage.",
        ar: "مشروع تطوير فلل حصري في المدينة المقدسة، يجمع بين المرافق الحديثة والتراث الثقافي."
      },
      image: "assets/images/investment/proj4.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "Mazarati Tower in Makkah (Mecca)",
        ar: "برج مازيراتي في مكة المكرمة"
      },
      description: {
        en: "Iconic high-rise tower development in the holy city of Mecca, featuring luxury residential and commercial spaces.",
        ar: "تطوير برج شاهق مميز في المدينة المقدسة مكة، يتميز بمساحات سكنية وتجارية فاخرة."
      },
      image: "assets/images/investment/proj5.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "The New Vegetable Market - Unaizah",
        ar: "سوق الخضار الجديد - عنيزة"
      },
      description: {
        en: "Modern vegetable market development project providing state-of-the-art trading facilities for agricultural products.",
        ar: "مشروع تطوير سوق خضار حديث يوفر مرافق تجارية متطورة للمنتجات الزراعية."
      },
      image: "assets/images/investment/proj6.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "Gold Market Project in Medina",
        ar: "مشروع سوق الذهب في المدينة"
      },
      description: {
        en: "Specialized gold market development featuring modern retail spaces and trading facilities in Medina.",
        ar: "تطوير سوق ذهب متخصص يتميز بمساحات بيع بالتجزئة الحديثة ومرافق تجارية في المدينة."
      },
      image: "assets/images/investment/proj7.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "King Khalid Street Project, Medina",
        ar: "مشروع شارع الملك خالد، المدينة"
      },
      description: {
        en: "Urban development project along King Khalid Street, enhancing commercial and residential infrastructure.",
        ar: "مشروع تطوير حضري على طول شارع الملك خالد، يعزز البنية التحتية التجارية والسكنية."
      },
      image: "assets/images/investment/proj8.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "Imam Bukhari Street Project, Medina",
        ar: "مشروع شارع الإمام البخاري، المدينة"
      },
      description: {
        en: "Comprehensive street development project improving urban infrastructure and commercial facilities in Medina.",
        ar: "مشروع تطوير شارع شامل يحسن البنية التحتية الحضرية والمرافق التجارية في المدينة."
      },
      image: "assets/images/investment/proj9.jpg",
      group: "realEstate"
    },
    {
      title: {
        en: "Centeria Hotel Riyadh",
        ar: "فندق سنتيريا الرياض"
      },
      description: {
        en: "Premium hotel development offering luxury accommodation and hospitality services in the heart of Riyadh.",
        ar: "تطوير فندق فاخر يوفر إقامة فاخرة وخدمات ضيافة في قلب الرياض."
      },
      image: "assets/images/investment/proj10.png",
      group: "hospitality"
    },
    {
      title: {
        en: "Best Western Ajyad Hotel - Makkah",
        ar: "فندق بيست ويسترن أجياد - مكة"
      },
      description: {
        en: "International standard hotel development in Mecca, providing exceptional hospitality services for pilgrims and visitors.",
        ar: "تطوير فندق بمعايير دولية في مكة، يوفر خدمات ضيافة استثنائية للحجاج والزوار."
      },
      image: "assets/images/investment/proj11.png",
      group: "hospitality"
    },
    {
      title: {
        en: "Al-Mu'takif Hotel - Makkah",
        ar: "فندق المعتكف - مكة"
      },
      description: {
        en: "Luxury hotel development in Mecca, designed to provide comfortable accommodation during religious seasons.",
        ar: "تطوير فندق فاخر في مكة، مصمم لتوفير إقامة مريحة خلال المواسم الدينية."
      },
      image: "assets/images/investment/proj12.png",
      group: "hospitality"
    },
    {
      title: {
        en: "Maserati Hotel - Makkah",
        ar: "فندق مازيراتي - مكة"
      },
      description: {
        en: "Premium hotel development in Mecca, offering world-class hospitality services and luxury amenities.",
        ar: "تطوير فندق فاخر في مكة، يقدم خدمات ضيافة عالمية المستوى ومرافق فاخرة."
      },
      image: "assets/images/investment/proj13.png",
      group: "hospitality"
    },
    {
      title: {
        en: "Best Western Premier Hotel Riyadh",
        ar: "فندق بيست ويسترن بريميير الرياض"
      },
      description: {
        en: "Five-star hotel development in Riyadh, featuring premium accommodation, dining, and conference facilities.",
        ar: "تطوير فندق خمس نجوم في الرياض، يتميز بإقامة فاخرة ومرافق طعام ومؤتمرات متميزة."
      },
      image: "assets/images/investment/proj14.png",
      group: "hospitality"
    }
  ],
  strengths: [
    { icon: "building", title: { en: "Qualified real estate developer", ar: "مطوّر عقاري مؤهل" }, description: { en: "Qualified as a real estate developer by the Ministry of Municipalities and Housing.", ar: "الشركة مؤهلة كمطوّر عقاري من وزارة البلديات والإسكان." } },
    { icon: "award", title: { en: "Proven track record", ar: "سجل حافل" }, description: { en: "Outstanding projects at the Kingdom level, in Riyadh, Makkah, Madinah, Al-Jouf and Unaizah.", ar: "مشاريع متميزة على مستوى المملكة في الرياض ومكة المكرمة والمدينة المنورة والجوف وعنيزة." } },
    { icon: "clock", title: { en: "Twenty years in hospitality", ar: "عشرون عامًا في الضيافة" }, description: { en: "More than twenty years in hotels, hospitality and entertainment.", ar: "أكثر من عشرين عامًا في الفنادق والضيافة والترفيه." } },
    { icon: "coin", title: { en: "Investment capabilities", ar: "إمكانيات استثمارية" }, description: { en: "Comprehensive experience and investment capabilities that enable success for the company, the sector and our partners.", ar: "خبرة متكاملة وإمكانيات استثمارية تحقق النجاح للشركة والقطاع ولجميع شركائنا." } }
  ],
  units: [
    {
      title: { en: 'Real Estate Development and Marketing Unit', ar: 'وحدة التطوير والتسويق العقاري' },
      text: {
        en: 'One of our most important investment activities is real estate development, whether in developing land or existing properties. We have a proven track record of outstanding projects at the Kingdom level, and the company is one of the companies qualified as a real estate developer by the Ministry of Municipalities and Housing.',
        ar: 'أحد أهم الأنشطة الاستثمارية، ونعمل على تطوير العقارات سواء في تطوير الأراضي أو العقارات القائمة، ولدينا سجل حافل بالمشاريع المتميزة على مستوى المملكة، كما أن الشركة هي إحدى الشركات المؤهلة كمطوّر عقاري من وزارة البلديات والإسكان.',
      },
      image: 'assets/images/investment/proj3.jpg',
    },
    {
      title: { en: 'Al Othaim United Hospitality', ar: 'العثيم المتحدة للضيافة' },
      text: {
        en: 'For more than twenty years, the company has continued in the field of hospitality and hotels, and has developed in various areas, especially those related to hotels, hospitality, and entertainment.',
        ar: 'منذ أكثر من عشرين عامًا استثمرت الشركة في مجال الضيافة والفندقة، وتطورت في مجالات مختلفة وبشكل خاص في المجالات المرتبطة بالفنادق والضيافة والترفيه.',
      },
      quote: { en: 'Trust... Credibility... Continued partnership with the client.', ar: 'الثقة... المصداقية... استمرار الشراكة مع العميل.' },
      image: 'assets/images/investment/hospitality/service-2.jpg',
      pointsTitle: {
        en: 'The Hospitality Sector works to provide the best services in the hospitality industry and development in the following areas:',
        ar: 'يعمل قطاع الضيافة على تقديم أفضل الخدمات في صناعة وتطوير الضيافة في المجالات التالية:',
      },
      points: [
        { en: 'Developing housing services and tourist accommodation facilities', ar: 'تطوير خدمات الإسكان ومرافق الإيواء السياحي' },
        { en: 'Management and provision of hotel services', ar: 'إدارة وتقديم الخدمات الفندقية' },
        { en: 'Food and beverage services', ar: 'خدمات الطعام والشراب' },
        { en: 'Entertainment services', ar: 'خدمات الترفيه' },
        { en: 'Events and conferences services', ar: 'خدمات الحفلات والمؤتمرات' },
        { en: 'Transportation and tourism logistics services', ar: 'خدمات النقل والخدمات اللوجستية السياحية' },
      ],
      noteTitle: { en: 'Why we are unique', ar: 'لماذا نتميز' },
      note: {
        en: 'Al Othaim Hospitality is distinguished by its comprehensive experience in providing its services, and the investment capabilities the company possesses, which enables success for the company, the sector, and all our partners.',
        ar: 'تتميز العثيم للضيافة بالخبرة المتكاملة في تقديم خدماتها، والإمكانيات الاستثمارية التي تمتلكها الشركة، مما يمكّن من تحقيق النجاح للشركة والقطاع ولجميع شركائنا.',
      },
    },
  ],
  projectGroups: [
    { id: 'realEstate', label: { en: 'Real estate', ar: 'التطوير العقاري' } },
    { id: 'hospitality', label: { en: 'Hospitality', ar: 'الضيافة' } },
  ],
  highlights: [
    { icon: 'award', title: { en: 'Qualified real estate developer', ar: 'مطوّر عقاري مؤهل' }, description: { en: 'By the Ministry of Municipalities and Housing.', ar: 'من وزارة البلديات والإسكان.' } },
    { icon: 'star', title: { en: 'Twenty years in hospitality', ar: 'عشرون عامًا في الضيافة' }, description: { en: 'Hotels in Riyadh and Makkah.', ar: 'فنادق في الرياض ومكة المكرمة.' } },
    { icon: 'building', title: { en: 'Projects across the Kingdom', ar: 'مشاريع على مستوى المملكة' }, description: { en: 'Riyadh, Makkah, Madinah, Al-Jouf and Unaizah.', ar: 'الرياض ومكة المكرمة والمدينة المنورة والجوف وعنيزة.' } },
  ],
  clients: [
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39
  ]
};
