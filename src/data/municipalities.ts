import { MunicipalityProfile } from '../types/tourism';
import { MUNICIPALITIES_PART_1 } from './municipalitiesPart1';
import { MUNICIPALITIES_PART_2 } from './municipalitiesPart2';
import { MUNICIPALITIES_PART_3 } from './municipalitiesPart3';

const combined: MunicipalityProfile[] = [
  ...MUNICIPALITIES_PART_1,
  ...MUNICIPALITIES_PART_2,
  ...MUNICIPALITIES_PART_3,
];

// Garante unicidade por slug e ordenação alfabética consistente
const uniqueBySlug = new Map<string, MunicipalityProfile>();
for (const item of combined) {
  if (!uniqueBySlug.has(item.slug)) {
    uniqueBySlug.set(item.slug, item);
  }
}

export const ALL_MUNICIPALITIES: MunicipalityProfile[] = Array.from(
  uniqueBySlug.values()
).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

export function findMunicipalityBySlug(
  slug: string,
  list: MunicipalityProfile[] = ALL_MUNICIPALITIES
): MunicipalityProfile | undefined {
  return list.find((m) => m.slug === slug);
}
