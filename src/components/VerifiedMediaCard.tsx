import React from 'react';
import { VerifiedMediaAsset } from '../types/tourism';
import {
  displayTextOrFallback,
  formatLicenseLabel,
  isMediaAuthorized,
} from '../utils/dataGuard';

interface VerifiedMediaCardProps {
  media: VerifiedMediaAsset | null | undefined;
  contextLabel?: string;
}

export const VerifiedMediaCard: React.FC<VerifiedMediaCardProps> = ({
  media,
  contextLabel,
}) => {
  if (!isMediaAuthorized(media)) {
    return (
      <div className="rounded-xl border border-dashed border-[#173D36]/25 bg-[#173D36]/[0.03] p-4 text-xs text-[#173D36]/80">
        <p className="font-semibold text-[#173D36]">
          Fotografia ainda não exibida por política de verificação
        </p>
        <p className="mt-1">
          {contextLabel ? `${contextLabel} — ` : ''}
          Imagem indisponível ou pendente de licença/autorização documental verificada.
        </p>
      </div>
    );
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-[#173D36]/15 bg-white shadow-sm">
      <img
        src={media.url}
        alt={displayTextOrFallback(media.caption, 'Fotografia verificada do Oeste de Mato Grosso')}
        className="h-56 w-full object-cover"
        loading="lazy"
      />
      <figcaption className="space-y-1 p-3 text-xs text-[#173D36]">
        <p className="font-medium">
          {displayTextOrFallback(media.caption, 'Registro fotográfico verificado')}
        </p>
        <p className="text-[#173D36]/75">
          Autoria: {displayTextOrFallback(media.author)} · Fonte:{' '}
          {displayTextOrFallback(media.sourceInstitution)}
        </p>
        <p className="text-[11px] font-medium text-[#173D36]/70">
          Licença: {formatLicenseLabel(media.licenseStatus)}
          {media.licenseDetails ? ` — ${media.licenseDetails}` : ''}
        </p>
      </figcaption>
    </figure>
  );
};
