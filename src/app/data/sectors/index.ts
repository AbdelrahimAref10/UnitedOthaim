import { Sector } from '../../core/models/content.model';
import { contracting } from './contracting';
import { elevator } from './elevator';
import { investments } from './investments';
import { nextConsulting } from './next-consulting';

/** Order here is the order sectors appear across the site. Add a sector by creating a file and listing it. */
export const SECTORS: readonly Sector[] = [contracting, elevator, investments, nextConsulting];

export const findSector = (id: string | null): Sector | undefined => SECTORS.find(s => s.id === id);
