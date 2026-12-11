/** Text in both site languages. Every piece of content in `src/app/data` uses this shape. */
export interface LocalizedText {
  en: string;
  ar: string;
}

export interface SectorService {
  title: LocalizedText;
  description: LocalizedText;
}

export interface SectorProject {
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  /** Id of one of the sector's projectGroups, if it has any. */
  group?: string;
}

/** A logo with a name, e.g. a manufacturer partner, a product or a client. */
export interface NamedLogo {
  name: string;
  logo: string;
}

/** A business unit inside a sector, e.g. Hospitality inside Investments. */
export interface SectorUnit {
  title: LocalizedText;
  text: LocalizedText;
  image?: string;
  /** A short motto shown as a quote. */
  quote?: LocalizedText;
  pointsTitle?: LocalizedText;
  points?: LocalizedText[];
  /** Extra paragraph at the end, e.g. "Why we are unique". */
  noteTitle?: LocalizedText;
  note?: LocalizedText;
}

export interface SectorStrength {
  /** One of the names in `shared/icon/icon.component.ts`. */
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface Sector {
  /** Used in the URL: /sectors/<id> */
  id: string;
  name: LocalizedText;
  summary: LocalizedText;
  intro: LocalizedText;
  cover: string;
  servicesIntro: LocalizedText;
  services: SectorService[];
  gallery: string[];
  projects: SectorProject[];
  strengths: SectorStrength[];
  /** 'contain' when project images are logos rather than photos. */
  projectImageFit?: 'cover' | 'contain';
  /** Numbers of logos in assets/images/clients/client-<n>.avif */
  clients: number[];
  /** Client logos given as files, used instead of `clients` when present. */
  clientImages?: NamedLogo[];
  /** Credentials shown in the page header. Facts from the company profile, never counts. */
  highlights?: SectorStrength[];
  /** Headline numbers for this sector. */
  stats?: Figure[];
  /** Manufacturer or technology partners. */
  partners?: NamedLogo[];
  /** Products the sector implements (shown with their logos). */
  products?: NamedLogo[];
  units?: SectorUnit[];
  /** Tabs over the projects list; each project names its group. */
  projectGroups?: { id: string; label: LocalizedText }[];
  /** External website of the sector, if it has one. */
  website?: string;
}

export interface Leader {
  name: LocalizedText;
  role: LocalizedText;
  photo: string;
}

export interface Figure {
  /** Name from shared/icon/icon.component.ts */
  icon: string;
  value: number;
  suffix: string;
  label: LocalizedText;
  /** Show as-is (no counting, no thousands separator), e.g. a year. */
  plain?: boolean;
}
