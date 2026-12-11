/**
 * The home page reads like a building: each section is a floor.
 * `id` must match the section's id attribute; the floor rail and the header link to these ids.
 */
export const FLOORS = [
  { id: 'top', label: 'G', key: 'nav.home' },
  { id: 'about', label: '1', key: 'nav.about' },
  { id: 'figures', label: '2', key: 'nav.figures' },
  { id: 'sectors', label: '3', key: 'nav.sectors' },
  { id: 'projects', label: '4', key: 'nav.projects' },
  { id: 'process', label: '5', key: 'nav.process' },
  { id: 'why', label: '6', key: 'nav.why' },
  { id: 'clients', label: '7', key: 'nav.clients' },
  { id: 'leadership', label: '8', key: 'nav.leadership' },
  { id: 'contact', label: '9', key: 'nav.contact' },
] as const;
