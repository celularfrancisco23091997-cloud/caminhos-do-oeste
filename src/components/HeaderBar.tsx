import React from 'react';
import { LocaleCode } from '../types/tourism';
import { Dictionary } from '../utils/i18n';

export type ActiveTab =
  | 'home'
  | 'municipalities'
  | 'map'
  | 'itinerary'
  | 'gallery'
  | 'admin';

interface HeaderBarProps {
  dict: Dictionary;
  locale: LocaleCode;
  onChangeLocale: (locale: LocaleCode) => void;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isOffline: boolean;
  itineraryCount: number;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  dict,
  locale,
  onChangeLocale,
  activeTab,
  onSelectTab,
  isOffline,
  itineraryCount,
}) => {
  const navItems: { id: ActiveTab; label: string; badge?: number }[] = [
    { id: 'home', label: dict.navHome },
    { id: 'municipalities', label: dict.navMunicipalities },
    { id: 'map', label: dict.navMap },
    { id: 'itinerary', label: dict.navItinerary, badge: itineraryCount },
    { id: 'gallery', label: dict.navGallery },
    { id: 'admin', label: dict.navAdmin },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#173D36]/15 bg-[#F8F8F5]/95 backdrop-blur">
      {isOffline && (
        <div className="bg-[#173D36] px-4 py-2 text-center text-xs font-medium text-[#F8F8F5]">
          {dict.offlineBanner}
        </div>
      )}

      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="text-left focus:outline-none"
        >
          <span className="block text-xl font-bold tracking-tight text-[#173D36]">
            {dict.appTitle}
          </span>
          <span className="block text-xs text-[#173D36]/75">
            {dict.appSubtitle}
          </span>
        </button>

        <nav className="flex flex-wrap items-center gap-1.5" aria-label="Navegação principal">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#173D36] text-[#F8F8F5]'
                    : 'text-[#173D36] hover:bg-[#173D36]/10'
                }`}
              >
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`ml-1.5 inline-flex items-center rounded-full px-1.5 py-0.5 text-xs font-semibold ${
                      isActive
                        ? 'bg-[#F8F8F5] text-[#173D36]'
                        : 'bg-[#173D36] text-[#F8F8F5]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 self-start rounded-lg border border-[#173D36]/20 bg-white p-1 lg:self-auto">
          {(
            [
              { code: 'pt_BR', label: 'PT' },
              { code: 'en_US', label: 'EN' },
              { code: 'es_ES', label: 'ES' },
            ] as { code: LocaleCode; label: string }[]
          ).map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => onChangeLocale(lang.code)}
              className={`rounded px-2 py-1 text-xs font-semibold transition ${
                locale === lang.code
                  ? 'bg-[#173D36] text-[#F8F8F5]'
                  : 'text-[#173D36] hover:bg-[#173D36]/10'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
