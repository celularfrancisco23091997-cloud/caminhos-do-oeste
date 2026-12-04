export type LocaleCode = 'pt_BR' | 'en_US' | 'es_ES';

export type AttractionCategory =
  | 'natureza_ecoturismo'
  | 'historia_patrimonio'
  | 'cultura_gastronomia'
  | 'lazer_esportes'
  | 'hospedagem_servicos';

export type ImageLicenseStatus =
  | 'dominio_publico'
  | 'creative_commons'
  | 'autorizacao_expressa_prefeitura'
  | 'autorizacao_expressa_autor'
  | 'pendente_verificacao';

export interface VerifiedMediaAsset {
  id: string;
  url: string;
  caption: string;
  author: string;
  sourceInstitution: string;
  licenseStatus: ImageLicenseStatus;
  licenseDetails: string;
  authorizationDocumentRef?: string;
  verifiedAt?: string;
}

export interface TouristAttraction {
  id: string;
  municipalitySlug: string;
  name: string;
  category: AttractionCategory;
  shortDescription: string;
  fullHistoryAndContext: string;
  addressOrLocation: string;
  coordinates: {
    lat: number;
    lng: number;
  } | null;
  visitingHours: string;
  entryFee: string;
  accessibilityNotes: string;
  officialContact: string;
  media: VerifiedMediaAsset[];
  lastVerifiedSource: string;
}

export interface CulturalEvent {
  id: string;
  title: string;
  periodOrDate: string;
  description: string;
  location: string;
  officialReference: string;
}

export interface MunicipalityProfile {
  id: string;
  slug: string;
  name: string;
  microregion: string;
  state: 'MT';
  coordinates: {
    lat: number;
    lng: number;
  };
  tagline: string;
  overview: string;
  historicalSummary: string;
  culturalHighlights: string;
  gastronomyNotes: string;
  accessRoutes: string;
  officialTourismContact: string;
  officialWebsite: string;
  heroMedia: VerifiedMediaAsset | null;
  gallery: VerifiedMediaAsset[];
  attractions: TouristAttraction[];
  events: CulturalEvent[];
  dataVerificationNote: string;
}
