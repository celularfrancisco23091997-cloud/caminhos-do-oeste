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
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AttractionCategory | 'all'>('all');

  const filteredMunicipalities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return municipalities.filter((m) => {
      const matchesCategory =
        selectedCategory === 'all' ||
        m.attractions.some((attr) => attr.category === selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        m.name,
        m.microregion,
        m.tagline,
        m.overview,
        m.culturalHighlights,
        m.gastronomyNotes,
        ...m.attractions.map((a) => `${a.name} ${a.shortDescription}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [municipalities, searchQuery, selectedCategory]);

  const categories = Object.keys(dict.categories) as AttractionCategory[];

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm md:flex-row md:items-end">
        <div className="flex-1 space-y-2">
          <h1 className="text-2xl font-bold text-[#173D36]">{dict.navMunicipalities}</h1>
          <p className="text-xs text-[#173D36]/75">
            {filteredMunicipalities.length} de {municipalities.length}{' '}
            {dict.municipalitiesCountLabel}
          </p>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            aria-label={dict.searchPlaceholder}
            className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-4 py-2.5 text-sm text-[#173D36] placeholder:text-[#173D36]/50 focus:border-[#173D36] focus:outline-none"
          />
        </div>

        <div className="w-full md:w-64">
          <label
            htmlFor="category-filter"
            className="mb-1 block text-xs font-semibold text-[#173D36]"
          >
            Categoria de atrativo
          </label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value as AttractionCategory | 'all')
            }
            className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2.5 text-sm text-[#173D36] focus:border-[#173D36] focus:outline-none"
          >
            <option value="all">{dict.filterAll}</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {dict.categories[cat]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredMunicipalities.length === 0 ? (
        <div className="rounded-2xl border border-[#173D36]/15 bg-white p-8 text-center text-sm text-[#173D36]/80">
          Nenhum município encontrado com os filtros atuais.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMunicipalities.map((m) => (
            <article
              key={m.id}
              className="flex flex-col justify-between rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm transition hover:border-[#173D36]/40"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#173D36]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#173D36]">
                    {displayTextOrFallback(m.microregion)}
                  </span>
                  <span className="text-[11px] text-[#173D36]/65">
                    {m.attractions.length}{' '}
                    {m.attractions.length === 1 ? 'atrativo' : 'atrativos'}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#173D36]">
                  {displayTextOrFallback(m.name)}
                </h2>
                <p className="text-xs font-medium text-[#173D36]/75">
                  {displayTextOrFallback(m.tagline)}
                </p>
                <p className="line-clamp-3 text-sm text-[#173D36]/85">
                  {displayTextOrFallback(m.overview)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectMunicipality(m.slug)}
                className="mt-4 w-full rounded-xl bg-[#173D36] px-4 py-2 text-sm font-semibold text-[#F8F8F5] transition hover:opacity-90"
              >
                {dict.viewDetails} →
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
