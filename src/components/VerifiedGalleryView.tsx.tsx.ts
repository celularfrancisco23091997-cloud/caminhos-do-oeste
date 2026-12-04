import React, { useMemo, useState } from 'react';
import { MunicipalityProfile, VerifiedMediaAsset } from '../types/tourism';
import { filterAuthorizedMedia } from '../utils/dataGuard';
import { Dictionary } from '../utils/i18n';
import { VerifiedMediaCard } from './VerifiedMediaCard';

interface VerifiedGalleryViewProps {
  municipalities: MunicipalityProfile[];
  dict: Dictionary;
}

interface GalleryItemWithMunicipality {
  asset: VerifiedMediaAsset;
  municipalitySlug: string;
  municipalityName: string;
}

export const VerifiedGalleryView: React.FC<VerifiedGalleryViewProps> = ({
  municipalities,
  dict,
}) => {
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>('all');

  const allAuthorizedItems = useMemo<GalleryItemWithMunicipality[]>(() => {
    const items: GalleryItemWithMunicipality[] = [];

    for (const m of municipalities) {
      const pool: VerifiedMediaAsset[] = [];

      if (m.heroMedia) {
        pool.push(m.heroMedia);
      }
      if (Array.isArray(m.gallery)) {
        pool.push(...m.gallery);
      }
      for (const attr of m.attractions) {
        if (Array.isArray(attr.media)) {
          pool.push(...attr.media);
        }
      }

      const validAssets = filterAuthorizedMedia(pool);
      for (const asset of validAssets) {
        items.push({
          asset,
          municipalitySlug: m.slug,
          municipalityName: m.name,
        });
      }
    }

    return items;
  }, [municipalities]);

  const visibleItems = useMemo(() => {
    if (selectedMunicipality === 'all') return allAuthorizedItems;
    return allAuthorizedItems.filter(
      (item) => item.municipalitySlug === selectedMunicipality
    );
  }, [allAuthorizedItems, selectedMunicipality]);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#173D36]">{dict.galleryTitle}</h1>
            <p className="text-xs text-[#173D36]/80">{dict.dataIntegrityNotice}</p>
          </div>

          <div className="w-full md:w-64">
            <label
              htmlFor="gallery-muni-select"
              className="mb-1 block text-xs font-semibold text-[#173D36]"
            >
              Filtrar por município
            </label>
            <select
              id="gallery-muni-select"
              value={selectedMunicipality}
              onChange={(e) => setSelectedMunicipality(e.target.value)}
              className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
            >
              <option value="all">Todos os municípios</option>
              {municipalities.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-[#173D36]/15 bg-white p-6 text-sm text-[#173D36]/85">
          <p className="font-semibold text-[#173D36]">
            Nenhuma fotografia autorizada cadastrada neste recorte ainda.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#173D36]/75">
            Por política rigorosa de integridade e direitos autorais, o aplicativo não exibe imagens
            de origem duvidosa ou com licença pendente. Assim que uma imagem contar com autorização
            expressa ou licença verificada, autoria, instituição e registro de origem, ela passa a
            aparecer automaticamente aqui.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <VerifiedMediaCard
              key={`${item.municipalitySlug}-${item.asset.id}`}
              media={item.asset}
              contextLabel={item.municipalityName}
            />
          ))}
        </div>
      )}
    </section>
  );
};
