/** Main navigation. Each entry scrolls to a section of the home page (its id). */
export const NAV_LINKS = [
  { key: 'nav.about', fragment: 'about' },
  { key: 'nav.sectors', fragment: 'sectors' },
  { key: 'nav.projects', fragment: 'projects' },
  { key: 'nav.clients', fragment: 'clients' },
  { key: 'nav.leadership', fragment: 'leadership' },
] as const;
