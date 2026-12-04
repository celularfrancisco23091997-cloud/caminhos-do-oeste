import React, { useEffect, useMemo, useState } from 'react';
import { ALL_MUNICIPALITIES, findMunicipalityBySlug } from './data/municipalities';
import { CustomItinerary, ItineraryStopItem } from './types/itinerary';
import { LocaleCode, MunicipalityProfile, TouristAttraction } from './types/tourism';
import {
  loadCachedMunicipalities,
  loadSavedItinerary,
  loadSavedLocale,
  saveCachedMunicipalities,
  saveItinerary,
  saveLocale,
} from './services/offlineStorage';
import { getDictionary } from './utils/i18n';
import { ActiveTab, HeaderBar } from './components/HeaderBar';
import { MunicipalitiesListView } from './components/MunicipalitiesListView';
import { MunicipalityDetailView } from './components/MunicipalityDetailView';
import { InteractiveMapView } from './components/InteractiveMapView';
import { ItineraryBuilderView } from './components/ItineraryBuilderView';
import { VerifiedGalleryView } from './components/VerifiedGalleryView';
import { DataAdminView } from './components/DataAdminView';

export const App: React.FC = () => {
  const [locale, setLocale] = useState<LocaleCode>(() => loadSavedLocale());
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedMunicipalitySlug, setSelectedMunicipalitySlug] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  const [municipalities, setMunicipalities] = useState<MunicipalityProfile[]>(() => {
    const cached = loadCachedMunicipalities();
    return cached && cached.length > 0 ? cached : ALL_MUNICIPALITIES;
  });

  const [itinerary, setItinerary] = useState<CustomItinerary>(() => loadSavedItinerary());

  const dict = useMemo(() => getDictionary(locale), [locale]);

  useEffect(() => {
    saveLocale(locale);
  }, [locale]);

  useEffect(() => {
    saveItinerary(itinerary);
  }, [itinerary]);

  useEffect(() => {
    saveCachedMunicipalities(municipalities);
  }, [municipalities]);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleOpenMunicipality = (slug: string) => {
    setSelectedMunicipalitySlug(slug);
    setActiveTab('municipalities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab !== 'municipalities') {
      setSelectedMunicipalitySlug(null);
    }
  };

  const handleAddAttractionToItinerary = (
    municipality: MunicipalityProfile,
    attraction: TouristAttraction
  ) => {
    const exists = itinerary.stops.some((s) => s.attractionId === attraction.id);
    if (exists) return;

    const newStop: ItineraryStopItem = {
      id: `${attraction.id}-${Date.now()}`,
      municipalitySlug: municipality.slug,
      municipalityName: municipality.name,
      attractionId: attraction.id,
      attractionName: attraction.name,
      category: attraction.category,
      addressOrLocation: attraction.addressOrLocation,
      dayNumber: 1,
    };

    setItinerary((prev) => ({
      ...prev,
      stops: [...prev.stops, newStop],
    }));
  };

  const isAttractionInItinerary = (attractionId: string): boolean => {
    return itinerary.stops.some((s) => s.attractionId === attractionId);
  };

  const handleRemoveStop = (stopId: string) => {
    setItinerary((prev) => ({
      ...prev,
      stops: prev.stops.filter((s) => s.id !== stopId),
    }));
  };

  const handleMoveStop = (stopId: string, direction: 'up' | 'down') => {
    setItinerary((prev) => {
      const idx = prev.stops.findIndex((s) => s.id === stopId);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.stops.length) return prev;

      const copy = [...prev.stops];
      const [moved] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, moved);

      return {
        ...prev,
        stops: copy,
      };
    });
  };

  const handleResetToBundledData = () => {
    setMunicipalities(ALL_MUNICIPALITIES);
    saveCachedMunicipalities(ALL_MUNICIPALITIES);
  };

  const selectedMunicipality = selectedMunicipalitySlug
    ? findMunicipalityBySlug(selectedMunicipalitySlug, municipalities)
    : undefined;

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#173D36]">
      <HeaderBar
        dict={dict}
        locale={locale}
        onChangeLocale={setLocale}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        isOffline={isOffline}
        itineraryCount={itinerary.stops.length}
      />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {activeTab === 'home' && (
          <div className="space-y-8">
            <section className="rounded-3xl border border-[#173D36]/15 bg-white p-6 shadow-sm sm:p-10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#173D36]/70">
                Região Oeste de Mato Grosso · 21 Municípios
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#173D36] sm:text-4xl">
                {dict.appTitle}
              </h1>
              <p className="mt-2 max-w-2xl text-base text-[#173D36]/85">
                {dict.appSubtitle}. Guia histórico, cultural e turístico com funcionamento
                offline e compromisso estrito com dados e fotografias verificadas.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('municipalities')}
                  className="rounded-xl bg-[#173D36] px-5 py-2.5 text-sm font-semibold text-[#F8F8F5] transition hover:opacity-90"
                >
                  {dict.navMunicipalities}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('map')}
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-5 py-2.5 text-sm font-semibold text-[#173D36] transition hover:bg-[#173D36]/10"
                >
                  {dict.navMap}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('itinerary')}
                  className="rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-5 py-2.5 text-sm font-semibold text-[#173D36] transition hover:bg-[#173D36]/10"
                >
                  {dict.navItinerary} ({itinerary.stops.length})
                </button>
              </div>
            </section>

            <section className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
                <h2 className="text-base font-bold text-[#173D36]">21 Municípios Reunidos</h2>
                <p className="mt-2 text-sm text-[#173D36]/80">
                  Do Alto Pantanal e Vale do Jauru ao Vale do Guaporé e Parecis, com história,
                  cultura, gastronomia e acessos.
                </p>
              </div>

              <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
                <h2 className="text-base font-bold text-[#173D36]">Pronto para Uso Offline</h2>
                <p className="mt-2 text-sm text-[#173D36]/80">
                  Service Worker e armazenamento local mantêm os dados e o seu roteiro acessíveis
                  mesmo com sinal instável ou sem internet.
                </p>
              </div>

              <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
                <h2 className="text-base font-bold text-[#173D36]">Integridade Editorial</h2>
                <p className="mt-2 text-sm text-[#173D36]/80">{dict.dataIntegrityNotice}</p>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'municipalities' && selectedMunicipality && (
          <MunicipalityDetailView
            municipality={selectedMunicipality}
            dict={dict}
            onBack={() => setSelectedMunicipalitySlug(null)}
            onAddAttractionToItinerary={handleAddAttractionToItinerary}
            isAttractionInItinerary={isAttractionInItinerary}
          />
        )}

        {activeTab === 'municipalities' && !selectedMunicipality && (
          <MunicipalitiesListView
            municipalities={municipalities}
            dict={dict}
            onSelectMunicipality={handleOpenMunicipality}
          />
        )}

        {activeTab === 'map' && (
          <InteractiveMapView
            municipalities={municipalities}
            dict={dict}
            onOpenMunicipality={handleOpenMunicipality}
          />
        )}

        {activeTab === 'itinerary' && (
          <ItineraryBuilderView
            itinerary={itinerary}
            dict={dict}
            onUpdateItinerary={setItinerary}
            onRemoveStop={handleRemoveStop}
            onMoveStop={handleMoveStop}
            onOpenMunicipality={handleOpenMunicipality}
          />
        )}

        {activeTab === 'gallery' && (
          <VerifiedGalleryView municipalities={municipalities} dict={dict} />
        )}

        {activeTab === 'admin' && (
          <DataAdminView
            municipalities={municipalities}
            onUpdateMunicipalities={setMunicipalities}
            onResetToBundledData={handleResetToBundledData}
            dict={dict}
          />
        )}
      </main>

      <footer className="border-t border-[#173D36]/15 bg-white py-6 text-center text-xs text-[#173D36]/75">
        <div className="mx-auto max-w-7xl px-4">
          <p className="font-semibold text-[#173D36]">
            {dict.appTitle} — Região Oeste de Mato Grosso
          </p>
          <p className="mt-1">{dict.dataIntegrityNotice}</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
