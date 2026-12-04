import {
  AttractionCategory,
  MediaLicenseStatus,
  MunicipalityProfile,
  TouristAttraction,
  VerifiedMediaAsset,
} from '../types/tourism';

export const EMPTY_DATA_FALLBACK = 'Informação ainda não verificada.';

const VALID_CATEGORIES: AttractionCategory[] = [
  'historia_patrimonio',
  'natureza_ecoturismo',
  'cultura_tradicoes',
  'gastronomia_sabores',
  'lazer_esportes',
  'eventos_calendario',
];

const VALID_LICENSES: MediaLicenseStatus[] = [
  'public_domain',
  'cc_by',
  'cc_by_sa',
  'official_authorization',
  'pending_verification',
  'restricted_or_unknown',
];

export function isNonEmptyText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function displayTextOrFallback(
  value: unknown,
  fallback: string = EMPTY_DATA_FALLBACK
): string {
  return isNonEmptyText(value) ? value.trim() : fallback;
}

export function sanitizeTextInput(
  value: unknown,
  fallback: string = EMPTY_DATA_FALLBACK
): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/\s+/g, ' ').trim();
  return cleaned.length > 0 ? cleaned : fallback;
}

export function isMediaAuthorized(
  asset: VerifiedMediaAsset | null | undefined
): asset is VerifiedMediaAsset {
  if (!asset) return false;
  if (!isNonEmptyText(asset.url)) return false;
  if (!isNonEmptyText(asset.author)) return false;
  if (!isNonEmptyText(asset.sourceInstitution)) return false;

  const allowedStatuses: MediaLicenseStatus[] = [
    'public_domain',
    'cc_by',
    'cc_by_sa',
    'official_authorization',
  ];

  if (!allowedStatuses.includes(asset.licenseStatus)) {
    return false;
  }

  if (asset.licenseStatus === 'official_authorization' && !asset.authorizationDocumentRef) {
    return false;
  }

  return true;
}

export function filterAuthorizedMedia(
  assets: Array<VerifiedMediaAsset | null | undefined> | null | undefined
): VerifiedMediaAsset[] {
  if (!Array.isArray(assets)) return [];
  return assets.filter(isMediaAuthorized);
}

export function formatLicenseLabel(status: MediaLicenseStatus): string {
  switch (status) {
    case 'public_domain':
      return 'Domínio Público Verificado';
    case 'cc_by':
      return 'Creative Commons Atribuição (CC BY)';
    case 'cc_by_sa':
      return 'Creative Commons Atribuição-CompartilhaIgual (CC BY-SA)';
    case 'official_authorization':
      return 'Autorização Documental Verificada';
    case 'pending_verification':
      return 'Licença Pendente de Verificação';
    case 'restricted_or_unknown':
    default:
      return 'Restrita ou Não Verificada';
  }
}

export function slugifyMunicipalityName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeCategory(raw: unknown): AttractionCategory {
  if (typeof raw === 'string' && VALID_CATEGORIES.includes(raw as AttractionCategory)) {
    return raw as AttractionCategory;
  }
  return 'natureza_ecoturismo';
}

function normalizeLicense(raw: unknown): MediaLicenseStatus {
  if (typeof raw === 'string' && VALID_LICENSES.includes(raw as MediaLicenseStatus)) {
    return raw as MediaLicenseStatus;
  }
  return 'pending_verification';
}

function normalizeAttraction(
  raw: unknown,
  municipalitySlug: string,
  index: number
): TouristAttraction | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;

  const name = isNonEmptyText(item.name) ? item.name.trim() : '';
  if (!name) return null;

  const baseId = isNonEmptyText(item.id)
    ? item.id.trim()
    : `${municipalitySlug}-${slugifyMunicipalityName(name) || 'atrativo'}-${index + 1}`;

  const rawCoords = item.coordinates as Record<string, unknown> | undefined;
  const lat = typeof rawCoords?.lat === 'number' && Number.isFinite(rawCoords.lat) ? rawCoords.lat : undefined;
  const lng = typeof rawCoords?.lng === 'number' && Number.isFinite(rawCoords.lng) ? rawCoords.lng : undefined;

  const mediaList = Array.isArray(item.media)
    ? item.media
        .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
        .map((m, mIdx): VerifiedMediaAsset => ({
          id: isNonEmptyText(m.id) ? m.id.trim() : `${baseId}-media-${mIdx + 1}`,
          url: isNonEmptyText(m.url) ? m.url.trim() : '',
          caption: displayTextOrFallback(m.caption, 'Registro fotográfico'),
          author: displayTextOrFallback(m.author),
          sourceInstitution: displayTextOrFallback(m.sourceInstitution),
          licenseStatus: normalizeLicense(m.licenseStatus),
          licenseDetails: isNonEmptyText(m.licenseDetails) ? m.licenseDetails.trim() : undefined,
          authorizationDocumentRef: isNonEmptyText(m.authorizationDocumentRef)
            ? m.authorizationDocumentRef.trim()
            : undefined,
          capturedDate: isNonEmptyText(m.capturedDate) ? m.capturedDate.trim() : undefined,
          verifiedAt: isNonEmptyText(m.verifiedAt) ? m.verifiedAt.trim() : undefined,
        }))
    : [];

  return {
    id: baseId,
    municipalitySlug,
    name,
    category: normalizeCategory(item.category),
    shortDescription: displayTextOrFallback(item.shortDescription),
    fullHistoryAndContext: displayTextOrFallback(item.fullHistoryAndContext),
    addressOrLocation: displayTextOrFallback(item.addressOrLocation),
    coordinates:
      lat !== undefined && lng !== undefined ? { lat, lng } : undefined,
    visitingHours: displayTextOrFallback(item.visitingHours),
    entryFee: displayTextOrFallback(item.entryFee),
    accessibilityNotes: displayTextOrFallback(item.accessibilityNotes),
    officialContact: displayTextOrFallback(item.officialContact),
    media: mediaList,
    lastVerifiedSource: displayTextOrFallback(item.lastVerifiedSource),
  };
}

export function normalizeMunicipalityRecord(
  raw: unknown,
  fallbackIndex = 0
): MunicipalityProfile | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;

  const name = isNonEmptyText(item.name) ? item.name.trim() : '';
  if (!name) return null;

  const slug = isNonEmptyText(item.slug)
    ? slugifyMunicipalityName(item.slug)
    : slugifyMunicipalityName(name) || `municipio-${fallbackIndex + 1}`;

  const rawCoords = item.coordinates as Record<string, unknown> | undefined;
  const lat =
    typeof rawCoords?.lat === 'number' && Number.isFinite(rawCoords.lat)
      ? rawCoords.lat
      : -15.25;
  const lng =
    typeof rawCoords?.lng === 'number' && Number.isFinite(rawCoords.lng)
      ? rawCoords.lng
      : -58.35;

  const attractions = Array.isArray(item.attractions)
    ? item.attractions
        .map((attr, idx) => normalizeAttraction(attr, slug, idx))
        .filter((a): a is TouristAttraction => Boolean(a))
    : [];

  const events = Array.isArray(item.events)
    ? item.events
        .filter((ev): ev is Record<string, unknown> => Boolean(ev && typeof ev === 'object'))
        .map((ev, eIdx) => ({
          id: isNonEmptyText(ev.id) ? ev.id.trim() : `${slug}-event-${eIdx + 1}`,
          title: displayTextOrFallback(ev.title, 'Evento municipal'),
          periodOrDate: displayTextOrFallback(ev.periodOrDate),
          description: displayTextOrFallback(ev.description),
          location: displayTextOrFallback(ev.location),
          officialReference: displayTextOrFallback(ev.officialReference),
        }))
    : [];

  return {
    id: isNonEmptyText(item.id) ? item.id.trim() : slug,
    slug,
    name,
    microregion: displayTextOrFallback(item.microregion, 'Oeste de Mato Grosso'),
    state: 'MT',
    coordinates: { lat, lng },
    tagline: displayTextOrFallback(item.tagline),
    overview: displayTextOrFallback(item.overview),
    historicalSummary: displayTextOrFallback(item.historicalSummary),
    culturalHighlights: displayTextOrFallback(item.culturalHighlights),
    gastronomyNotes: displayTextOrFallback(item.gastronomyNotes),
    accessRoutes: displayTextOrFallback(item.accessRoutes),
    officialTourismContact: displayTextOrFallback(item.officialTourismContact),
    officialWebsite: isNonEmptyText(item.officialWebsite)
      ? item.officialWebsite.trim()
      : undefined,
    heroMedia: null,
    gallery: [],
    attractions,
    events,
    dataVerificationNote: displayTextOrFallback(
      item.dataVerificationNote,
      'Registro importado ou editado no painel administrativo.'
    ),
  };
}

export interface JsonImportResult {
  ok: boolean;
  message: string;
  municipalities: MunicipalityProfile[];
}

export function parseMunicipalitiesJson(
  rawText: string,
  currentMunicipalities: MunicipalityProfile[]
): JsonImportResult {
  try {
    const parsed: unknown = JSON.parse(rawText);

    const candidateList: unknown[] = Array.isArray(parsed)
      ? parsed
      : parsed &&
          typeof parsed === 'object' &&
          Array.isArray((parsed as Record<string, unknown>).municipalities)
        ? ((parsed as Record<string, unknown>).municipalities as unknown[])
        : parsed && typeof parsed === 'object'
          ? [parsed]
          : [];

    if (candidateList.length === 0) {
      return {
        ok: false,
        message:
          'O JSON não contém um município ou lista de municípios válida.',
        municipalities: currentMunicipalities,
      };
    }

    const normalizedIncoming = candidateList
      .map((entry, idx) => normalizeMunicipalityRecord(entry, idx))
      .filter((m): m is MunicipalityProfile => Boolean(m));

    if (normalizedIncoming.length === 0) {
      return {
        ok: false,
        message:
          'Nenhum registro válido com nome de município foi encontrado no JSON.',
        municipalities: currentMunicipalities,
      };
    }

    // Mescla por slug: atualiza municípios existentes e acrescenta novos sem duplicar
    const mergedMap = new Map<string, MunicipalityProfile>();
    for (const existing of currentMunicipalities) {
      mergedMap.set(existing.slug, existing);
    }
    for (const incoming of normalizedIncoming) {
      mergedMap.set(incoming.slug, incoming);
    }

    const mergedList = Array.from(mergedMap.values()).sort((a, b) =>
      a.name.localeCompare(b.name, 'pt-BR')
    );

    return {
      ok: true,
      message: `${normalizedIncoming.length} município(s) processado(s) do JSON com sucesso.`,
      municipalities: mergedList,
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'JSON inválido';
    return {
      ok: false,
      message: `Erro ao ler o arquivo JSON: ${detail}`,
      municipalities: currentMunicipalities,
    };
  }
}
