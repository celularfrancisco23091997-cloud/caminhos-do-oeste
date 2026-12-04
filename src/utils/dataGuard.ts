import { ImageLicenseStatus, VerifiedMediaAsset } from '../types/tourism';

export const UNAVAILABLE_TEXT = 'Informação não disponível';
export const UNVERIFIED_TEXT = 'Informação ainda não verificada.';

const ALLOWED_LICENSE_STATUSES: ImageLicenseStatus[] = [
  'dominio_publico',
  'creative_commons',
  'autorizacao_expressa_prefeitura',
  'autorizacao_expressa_autor',
];

export function displayTextOrFallback(
  value: string | null | undefined,
  fallback: string = UNAVAILABLE_TEXT
): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

export function isMediaAuthorized(
  asset: VerifiedMediaAsset | null | undefined
): asset is VerifiedMediaAsset {
  if (!asset) return false;
  if (!asset.url || asset.url.trim().length === 0) return false;
  if (!asset.author || asset.author.trim().length === 0) return false;
  if (!asset.sourceInstitution || asset.sourceInstitution.trim().length === 0) {
    return false;
  }
  return ALLOWED_LICENSE_STATUSES.includes(asset.licenseStatus);
}

export function filterAuthorizedMedia(
  assets: VerifiedMediaAsset[] | null | undefined
): VerifiedMediaAsset[] {
  if (!Array.isArray(assets)) return [];
  return assets.filter(isMediaAuthorized);
}

export function formatLicenseLabel(status: ImageLicenseStatus): string {
  switch (status) {
    case 'dominio_publico':
      return 'Domínio Público';
    case 'creative_commons':
      return 'Creative Commons (CC)';
    case 'autorizacao_expressa_prefeitura':
      return 'Autorização Expressa — Prefeitura Municipal';
    case 'autorizacao_expressa_autor':
      return 'Autorização Expressa do Autor';
    case 'pendente_verificacao':
    default:
      return 'Pendente de verificação de direitos autorais';
  }
}
