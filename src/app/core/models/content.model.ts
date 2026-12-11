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
}
