import { CustomItinerary } from '../types/itinerary';
import { LocaleCode, MunicipalityProfile } from '../types/tourism';

const STORAGE_KEYS = {
  LOCALE: 'caminhos_do_oeste_locale_v1',
  ITINERARY: 'caminhos_do_oeste_itinerary_v1',
  MUNICIPALITIES_CACHE: 'caminhos_do_oeste_municipalities_v1',
};

export function loadSavedLocale(): LocaleCode {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOCALE);
    if (raw === 'pt_BR' || raw === 'en_US' || raw === 'es_ES') {
      return raw;
    }
  } catch {
    // Ignora falhas de acesso ao armazenamento em modo restrito
  }
  return 'pt_BR';
}

export function saveLocale(locale: LocaleCode): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LOCALE, locale);
  } catch {
    // Ignora falhas de cota ou modo privado
  }
}

export function createDefaultItinerary(): CustomItinerary {
  return {
    id: 'roteiro-principal',
    title: 'Meu Roteiro pelo Oeste de Mato Grosso',
    travelerNotes: '',
    totalDays: 3,
    stops: [],
    updatedAt: new Date().toISOString(),
  };
}

export function loadSavedItinerary(): CustomItinerary {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ITINERARY);
    if (!raw) return createDefaultItinerary();
    const parsed = JSON.parse(raw) as CustomItinerary;
    if (parsed && Array.isArray(parsed.stops)) {
      return {
        ...createDefaultItinerary(),
        ...parsed,
      };
    }
  } catch {
    // Fallback para roteiro padrão se o JSON estiver corrompido
  }
  return createDefaultItinerary();
}

export function saveItinerary(itinerary: CustomItinerary): void {
  try {
    const payload: CustomItinerary = {
      ...itinerary,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.ITINERARY, JSON.stringify(payload));
  } catch {
    // Ignora falhas de armazenamento local
  }
}

export function loadCachedMunicipalities(): MunicipalityProfile[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MUNICIPALITIES_CACHE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MunicipalityProfile[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export function saveCachedMunicipalities(data: MunicipalityProfile[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.MUNICIPALITIES_CACHE, JSON.stringify(data));
  } catch {
    // Ignora falhas de armazenamento local
  }
}
