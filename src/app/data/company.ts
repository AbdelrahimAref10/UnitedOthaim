import { Figure, Leader, LocalizedText } from '../core/models/content.model';

/** Company facts shown in the header, footer and contact section. */
export const COMPANY = {
  founded: 1994,
  /** Shown on the page. */
  phone: '011 245 5555',
  /** Used in tel: links (international format, works from any phone). */
  phoneLink: 'tel:+966112455555',
  fax: '011 208 1199',
  email: 'info@unitedothaim.com',
  address: {
    en: 'Eastern Ring Road, Exit 12, Riyadh, Kingdom of Saudi Arabia',
    ar: 'الطريق الدائري الشرقي، مخرج 12، الرياض، المملكة العربية السعودية',
  } satisfies LocalizedText,
  mapUrl: 'https://maps.google.com/?q=Al+Othaim+United+Company+Riyadh+Eastern+Ring+Road+Exit+12',
  /** Short national address code, from the company profile. */
  nationalAddress: 'RFRB6813',
  /** Company profile PDF. The site offers the one matching the open language. */
  profilePdf: {
    en: 'assets/profile/united-othaim-profile-en.pdf',
    ar: 'assets/profile/united-othaim-profile-ar.pdf',
  } satisfies LocalizedText,
  /** Name the profile is saved under. */
  profileFileName: {
    en: 'United-Othaim-Company-Profile.pdf',
    ar: 'الملف-التعريفي-العثيم-المتحدة.pdf',
  } satisfies LocalizedText,
};

/** Headline numbers. All come from the company profile (elevator figures from the elevator sector page). */
export const FIGURES: Figure[] = [
  { icon: 'clock', value: new Date().getFullYear() - COMPANY.founded, suffix: '+', label: { en: 'Years since 1994', ar: 'عامًا منذ 1994' } },
  { icon: 'building', value: 4, suffix: '', label: { en: 'Business sectors', ar: 'قطاعات أعمال' } },
  { icon: 'crane', value: 3500, suffix: '+', label: { en: 'Elevators installed', ar: 'مصعد تم تركيبه' } },
  { icon: 'gear', value: 5000, suffix: '+', label: { en: 'Elevators under maintenance', ar: 'مصعد تحت الصيانة' } },
];

export const LEADERS: Leader[] = [
  {
    name: { en: 'Dr. Abdullah bin Abdulkarim Al-Othaim', ar: 'د. عبد الله بن عبد الكريم العثيم' },
    role: { en: 'Chairman of the Board of Directors', ar: 'رئيس مجلس الإدارة' },
    photo: 'assets/images/team/leader-3.webp',
  },
  {
    name: { en: 'A. Muhammad bin Ahmed Al-Othaim', ar: 'أ. محمد بن أحمد العثيم' },
    role: { en: 'Chief Executive Officer', ar: 'الرئيس التنفيذي' },
    photo: 'assets/images/team/leader-2.webp',
  },
];

/** Client logos live in assets/images/clients/client-1.avif … client-<CLIENT_LOGO_COUNT>.avif */
export const CLIENT_LOGO_COUNT = 39;
export const clientLogo = (n: number) => `assets/images/clients/client-${n}.avif`;
