import { Sector } from '../../core/models/content.model';

const NCS = 'assets/images/next-consulting';

/** Content for the "Next Consulting Solutions" page. Everything here comes from the company profile. */
export const nextConsulting: Sector = {
  id: 'next-consulting',
  name: {
    en: 'Next Consulting Solutions',
    ar: 'الحلول الاستشارية التالية',
  },
  summary: {
    en: 'Microsoft Dynamics 365 partner for government and private sector',
    ar: 'شريك Microsoft Dynamics 365 للجهات الحكومية والقطاع الخاص',
  },
  intro: {
    en: 'A distinguished team of programmers and business developers to provide technical software to government agencies and the private sector, specializing in Microsoft applications and other professional applications and programs.',
    ar: 'فريق مميز من المبرمجين ومطوري الأعمال لتقديم البرامج التقنية للجهات الحكومية والقطاع الخاص، متخصصون في تطبيقات مايكروسوفت والتطبيقات والبرامج الاحترافية الأخرى.',
  },
  cover: 'assets/images/services/consulting2.webp',
  servicesIntro: {
    en: 'We chose to be a Microsoft Dynamics 365 partner due to its excellence and its inclusion of integrated professional applications in all fields.',
    ar: 'اخترنا أن نكون شركاء Microsoft Dynamics 365 بسبب تميزها واشتمالها على تطبيقات متكاملة احترافية في كافة المجالات.',
  },
  services: [
    { title: { en: 'Sales', ar: 'المبيعات' }, description: { en: 'Dynamics 365 applications for managing sales.', ar: 'تطبيقات Dynamics 365 لإدارة المبيعات.' } },
    { title: { en: 'Service', ar: 'الخدمة' }, description: { en: 'Dynamics 365 applications for customer service.', ar: 'تطبيقات Dynamics 365 لخدمة العملاء.' } },
    { title: { en: 'Marketing', ar: 'التسويق' }, description: { en: 'Dynamics 365 applications for marketing.', ar: 'تطبيقات Dynamics 365 للتسويق.' } },
    { title: { en: 'Finance', ar: 'المالية' }, description: { en: 'Dynamics 365 Finance and Business Central for financial management.', ar: 'Dynamics 365 Finance وBusiness Central للإدارة المالية.' } },
    { title: { en: 'Human resources', ar: 'الموارد البشرية' }, description: { en: 'Dynamics 365 applications for human resources.', ar: 'تطبيقات Dynamics 365 للموارد البشرية.' } },
    { title: { en: 'Operations', ar: 'العمليات' }, description: { en: 'Dynamics 365 Finance and Operations for operations and supply chain.', ar: 'Dynamics 365 Finance and Operations للعمليات وسلاسل الإمداد.' } },
    { title: { en: 'Commerce', ar: 'التجارة' }, description: { en: 'Dynamics 365 applications for commerce.', ar: 'تطبيقات Dynamics 365 للتجارة.' } },
  ],
  gallery: [],
  projects: [],
  strengths: [
    { icon: 'award', title: { en: 'Microsoft Solutions Partner', ar: 'شريك حلول مايكروسوفت' }, description: { en: 'A Microsoft Dynamics 365 partner.', ar: 'شريك معتمد لـ Microsoft Dynamics 365.' } },
    { icon: 'users', title: { en: 'Programmers and business developers', ar: 'مبرمجون ومطورو أعمال' }, description: { en: 'A distinguished team that understands both the software and the business.', ar: 'فريق مميز يجمع بين البرمجة وفهم الأعمال.' } },
    { icon: 'building', title: { en: 'Government and private sector', ar: 'القطاع الحكومي والخاص' }, description: { en: 'Technical software for government agencies and private companies.', ar: 'برامج تقنية للجهات الحكومية والقطاع الخاص.' } },
    { icon: 'layers', title: { en: 'Integrated applications', ar: 'تطبيقات متكاملة' }, description: { en: 'Professional applications that cover every field of the business.', ar: 'تطبيقات احترافية تغطي كافة مجالات الأعمال.' } },
  ],
  products: [
    { name: 'Microsoft Dynamics 365 Finance and Operations', logo: `${NCS}/dynamics-365-finance-operations.png` },
    { name: 'Microsoft Dynamics 365 Business Central', logo: `${NCS}/dynamics-365-business-central.png` },
  ],
  website: 'https://www.next-cs.net',
  highlights: [
    { icon: 'award', title: { en: 'Microsoft partner', ar: 'شريك مايكروسوفت' }, description: { en: 'Microsoft Dynamics 365 Solutions Partner.', ar: 'شريك حلول Microsoft Dynamics 365.' } },
    { icon: 'layers', title: { en: 'Integrated applications', ar: 'تطبيقات متكاملة' }, description: { en: 'Sales, finance, human resources and operations.', ar: 'المبيعات والمالية والموارد البشرية والعمليات.' } },
    { icon: 'building', title: { en: 'Government and private sector', ar: 'القطاع الحكومي والخاص' }, description: { en: 'Universities, holding companies and public programs.', ar: 'جامعات وشركات قابضة وبرامج حكومية.' } },
  ],
  clients: [],
  clientImages: [
    { name: 'Kingdom Holding', logo: `${NCS}/client-kingdom-holding.png` },
    { name: 'Majmaah University', logo: `${NCS}/client-majmaah-university.png` },
    { name: 'Strategic Management Office', logo: `${NCS}/client-strategic-management-office.png` },
    { name: 'Qassim University', logo: `${NCS}/client-qassim-university.png` },
    { name: 'Al Daajan Holding', logo: `${NCS}/client-al-daajan-holding.png` },
    { name: 'Saudi Re', logo: `${NCS}/client-saudi-re.png` },
    { name: 'HungerStation', logo: `${NCS}/client-hungerstation.png` },
    { name: 'Al-Falah', logo: `${NCS}/client-al-falah.png` },
    { name: 'House of Donuts', logo: `${NCS}/client-house-of-donuts.png` },
    { name: 'Human Capability Development Program', logo: `${NCS}/client-hcdp.png` },
    { name: 'The Financial Academy', logo: `${NCS}/client-financial-academy.png` },
    { name: 'Al Othaim United', logo: `${NCS}/client-united-othaim.png` },
  ],
};
