import React, { useMemo, useState } from 'react';
import { AttractionCategory, MunicipalityProfile } from '../types/tourism';
import { displayTextOrFallback } from '../utils/dataGuard';
import { Dictionary } from '../utils/i18n';

interface MunicipalitiesListViewProps {
  municipalities: MunicipalityProfile[];
  dict: Dictionary;
  onSelectMunicipality: (slug: string) => void;
}

export const MunicipalitiesListView: React.FC<MunicipalitiesListViewProps> = ({
  municipalities,
  dict,
  onSelectMunicipality,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMicroregion, setSelectedMicroregion] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const microregions = useMemo(() => {
    const set = new Set<string>();
    for (const m of municipalities) {
      if (m.microregion) set.add(m.microregion);
    }
    return Array.from(set).sort();
  }, [municipalities]);

  const filteredMunicipalities = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    return municipalities.filter((m) => {
      if (selectedMicroregion !== 'all' && m.microregion !== selectedMicroregion) {
        return false;
      }

      if (selectedCategory !== 'all') {
        const hasCategory = m.attractions.some(
          (attr) => attr.category === (selectedCategory as AttractionCategory)
        );
        if (!hasCategory) return false;
      }

      if (!q) return true;

      const matchName = m.name.toLowerCase().includes(q);
      const matchMicro = m.microregion.toLowerCase().includes(q);
      const matchTagline = m.tagline.toLowerCase().includes(q);
      const matchAttraction = m.attractions.some(
        (attr) =>
          attr.name.toLowerCase().includes(q) ||
          attr.shortDescription.toLowerCase().includes(q)
      );

      return matchName || matchMicro || matchTagline || matchAttraction;
    });
  }, [municipalities, searchTerm, selectedMicroregion, selectedCategory]);

  const categories = Object.keys(dict.categories) as AttractionCategory[];

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#173D36]">
              {dict.municipalitiesTitle}
            </h1>
            <p className="text-sm text-[#173D36]/75">
              {filteredMunicipalities.length} de {municipalities.length} municípios
              exibidos
            </p>
          </div>
          {(searchTerm || selectedMicroregion !== 'all' || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedMicroregion('all');
                setSelectedCategory('all');
              }}
              className="self-start rounded-lg border border-[#173D36]/25 px-3 py-1.5 text-xs font-semibold text-[#173D36] hover:bg-[#173D36]/10"
            >
              Limpar filtros
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div>
            <label
              htmlFor="muni-search"
              className="mb-1 block text-xs font-semibold text-[#173D36]"
            >
              {dict.searchPlaceholder}
            </label>
            <input
              id="muni-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={dict.searchPlaceholder}
              className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-sm text-[#173D36] outline-none focus:border-[#173D36]"
            />
          </div>

          <div>
            <label
              htmlFor="muni-microregion"
              className="mb-1 block text-xs font-semibold text-[#173D36]"
            >
              {dict.filterByMicroregion}
            </label>
            <select
              id="muni-microregion"
              value={selectedMicroregion}
              onChange={(e) => setSelectedMicroregion(e.target.value)}
              className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-sm text-[#173D36] outline-none focus:border-[#173D36]"
            >
              <option value="all">{dict.allMicroregions}</option>
              {microregions.map((micro) => (
                <option key={micro} value={micro}>
                  {micro}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="muni-category"
              className="mb-1 block text-xs font-semibold text-[#173D36]"
            >
              {dict.filterByCategory}
            </label>
            <select
              id="muni-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-sm text-[#173D36] outline-none focus:border-[#173D36]"
            >
              <option value="all">{dict.allCategories}</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {dict.categories[cat]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredMunicipalities.length === 0 ? (
        <div className="rounded-2xl border border-[#173D36]/15 bg-white p-8 text-center text-sm text-[#173D36]/80">
          Nenhum município encontrado com os filtros atuais.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMunicipalities.map((m) => (
            <article
              key={m.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm transition hover:border-[#173D36]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#173D36]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#173D36]">
                    {displayTextOrFallback(m.microregion)}
                  </span>
                  <span className="text-[11px] font-medium text-[#173D36]/70">
                    {m.attractions.length} atrativos
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-bold text-[#173D36]">{m.name}</h2>
                <p className="mt-1 text-xs font-medium text-[#173D36]/75">
                  {displayTextOrFallback(m.tagline)}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#173D36]/85">
                  {displayTextOrFallback(m.overview)}
                </p>
              </div>

              <div className="mt-5 border-t border-[#173D36]/10 pt-3">
                <button
                  type="button"
                  onClick={() => onSelectMunicipality(m.slug)}
                  className="w-full rounded-xl bg-[#173D36] px-4 py-2 text-xs font-semibold text-[#F8F8F5] transition hover:opacity-90"
                >
                  {dict.exploreMunicipality}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
