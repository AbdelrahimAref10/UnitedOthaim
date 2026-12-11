import { Figure, Leader, LocalizedText } from '../core/models/content.model';

/** Company facts shown in the header, footer and contact section. */
export const COMPANY = {
  founded: 1994,
  phone: '0112455555',
  fax: '0112081199',
  email: 'info@unitedothaim.com',
  address: {
    en: 'Eastern Ring Road, Exit 12, Riyadh, Kingdom of Saudi Arabia',
    ar: 'الطريق الدائري الشرقي، مخرج 12، الرياض، المملكة العربية السعودية',
  } satisfies LocalizedText,
  mapUrl: 'https://maps.google.com/?q=Al+Othaim+United+Company+Riyadh+Eastern+Ring+Road+Exit+12',
  profilePdf: 'assets/englishprofile.pdf',
};

export const FIGURES: Figure[] = [
  { icon: 'clock', value: new Date().getFullYear() - COMPANY.founded, suffix: '', label: { en: 'Years in the Saudi market', ar: 'عامًا في السوق السعودي' } },
  { icon: 'building', value: 9, suffix: '', label: { en: 'Business sectors', ar: 'قطاعات أعمال' } },
  { icon: 'crane', value: 500, suffix: '+', label: { en: 'Projects delivered', ar: 'مشروع منفّذ' } },
  { icon: 'handshake', value: 1000, suffix: '+', label: { en: 'Clients served', ar: 'عميل خدمناه' } },
];

export const LEADERS: Leader[] = [
  {
    name: { en: 'Dr. Abdullah bin Abdulkarim Al-Othaim', ar: 'د. عبد الله بن عبد الكريم العثيم' },
    role: { en: 'Chief Executive Officer', ar: 'الرئيس التنفيذي' },
    photo: 'assets/images/team/3.avif',
  },
  {
    name: { en: 'A. Muhammad bin Abdullah Al-Othaim', ar: 'أ. محمد بن عبد الله العثيم' },
    role: { en: 'General Director', ar: 'المدير العام' },
    photo: 'assets/images/team/2.avif',
  },
];

/** Client logos live in assets/images/clients/client-1.avif … client-<CLIENT_LOGO_COUNT>.avif */
export const CLIENT_LOGO_COUNT = 39;
export const clientLogo = (n: number) => `assets/images/clients/client-${n}.avif`;
