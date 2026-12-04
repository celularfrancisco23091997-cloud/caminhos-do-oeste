import React from 'react';
import { MunicipalityProfile, TouristAttraction } from '../types/tourism';
import { displayTextOrFallback, filterAuthorizedMedia } from '../utils/dataGuard';
import { Dictionary } from '../utils/i18n';
import { VerifiedMediaCard } from './VerifiedMediaCard';

interface MunicipalityDetailViewProps {
  municipality: MunicipalityProfile;
  dict: Dictionary;
  onBack: () => void;
  onAddAttractionToItinerary: (municipality: MunicipalityProfile, attraction: TouristAttraction) => void;
  isAttractionInItinerary: (attractionId: string) => boolean;
}

export const MunicipalityDetailView: React.FC<MunicipalityDetailViewProps> = ({
  municipality,
  dict,
  onBack,
  onAddAttractionToItinerary,
  isAttractionInItinerary,
}) => {
  const authorizedGallery = filterAuthorizedMedia(municipality.gallery);

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-[#173D36]/25 bg-white px-4 py-2 text-sm font-medium text-[#173D36] hover:bg-[#173D36]/10"
        >
          ← {dict.backToList}
        </button>

        <span className="rounded-full bg-[#173D36]/10 px-3 py-1 text-xs font-semibold text-[#173D36]">
          {displayTextOrFallback(municipality.microregion)} · {municipality.state}
        </span>
      </div>

      <div className="rounded-2xl border border-[#173D36]/15 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[#173D36] sm:text-3xl">
          {displayTextOrFallback(municipality.name)}
        </h1>
        <p className="mt-1 text-base font-medium text-[#173D36]/80">
          {displayTextOrFallback(municipality.tagline)}
        </p>
        <p className="mt-2 text-xs text-[#173D36]/65">
          Coordenadas: {municipality.coordinates.lat.toFixed(4)},{' '}
          {municipality.coordinates.lng.toFixed(4)}
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#173D36]">
              {dict.overviewTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#173D36]/90">
              {displayTextOrFallback(municipality.overview)}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#173D36]">
              {dict.historyTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#173D36]/90">
              {displayTextOrFallback(municipality.historicalSummary)}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#173D36]">
              {dict.cultureTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#173D36]/90">
              {displayTextOrFallback(municipality.culturalHighlights)}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#173D36]">
              {dict.gastronomyTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#173D36]/90">
              {displayTextOrFallback(municipality.gastronomyNotes)}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#173D36]">
              {dict.accessTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#173D36]/90">
              {displayTextOrFallback(municipality.accessRoutes)}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#173D36]">
              {dict.contactTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#173D36]/90">
              {displayTextOrFallback(municipality.officialTourismContact)}
            </p>
            {municipality.officialWebsite && (
              <a
                href={municipality.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-semibold underline text-[#173D36]"
              >
                {municipality.officialWebsite}
              </a>
            )}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-[#F8F8F5] p-3 text-xs text-[#173D36]/80">
          {displayTextOrFallback(municipality.dataVerificationNote)}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#173D36]">{dict.attractionsTitle}</h2>

        {municipality.attractions.length === 0 ? (
          <div className="rounded-xl border border-[#173D36]/15 bg-white p-5 text-sm text-[#173D36]/80">
            Informação ainda não verificada.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {municipality.attractions.map((attraction) => {
              const alreadyAdded = isAttractionInItinerary(attraction.id);
              const authorizedAttractionMedia = filterAuthorizedMedia(attraction.media);

              return (
                <article
                  key={attraction.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-[#173D36]/10 px-2.5 py-1 text-xs font-semibold text-[#173D36]">
                        {dict.categories[attraction.category]}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddAttractionToItinerary(municipality, attraction)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          alreadyAdded
                            ? 'bg-[#173D36]/15 text-[#173D36]'
                            : 'bg-[#173D36] text-[#F8F8F5] hover:opacity-90'
                        }`}
                      >
                        {alreadyAdded ? `✓ ${dict.addedToItinerary}` : `+ ${dict.addToItinerary}`}
                      </button>
                    </div>

                    <h3 className="text-lg font-bold text-[#173D36]">
                      {displayTextOrFallback(attraction.name)}
                    </h3>
                    <p className="text-sm text-[#173D36]/90">
                      {displayTextOrFallback(attraction.shortDescription)}
                    </p>
                    <p className="text-xs leading-relaxed text-[#173D36]/80">
                      {displayTextOrFallback(attraction.fullHistoryAndContext)}
                    </p>

                    <div className="space-y-1 border-t border-[#173D36]/10 pt-3 text-xs text-[#173D36]/80">
                      <p>
                        <strong>Local:</strong> {displayTextOrFallback(attraction.addressOrLocation)}
                      </p>
                      <p>
                        <strong>Visitação:</strong> {displayTextOrFallback(attraction.visitingHours)}
                      </p>
                      <p>
                        <strong>Ingresso:</strong> {displayTextOrFallback(attraction.entryFee)}
                      </p>
                      <p>
                        <strong>Acessibilidade:</strong>{' '}
                        {displayTextOrFallback(attraction.accessibilityNotes)}
                      </p>
                      <p>
                        <strong>Fonte:</strong>{' '}
                        {displayTextOrFallback(attraction.lastVerifiedSource)}
                      </p>
                    </div>

                    {authorizedAttractionMedia.length > 0 && (
                      <div className="pt-2">
                        <VerifiedMediaCard
                          media={authorizedAttractionMedia[0]}
                          contextLabel={attraction.name}
                        />
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#173D36]">{dict.eventsTitle}</h2>

        {municipality.events.length === 0 ? (
          <div className="rounded-xl border border-[#173D36]/15 bg-white p-5 text-sm text-[#173D36]/80">
            Informação ainda não verificada.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {municipality.events.map((event) => (
              <div
                key={event.id}
                className="rounded-xl border border-[#173D36]/15 bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-semibold text-[#173D36]/70">
                  {displayTextOrFallback(event.periodOrDate)}
                </p>
                <h3 className="mt-1 text-base font-bold text-[#173D36]">
                  {displayTextOrFallback(event.title)}
                </h3>
                <p className="mt-1 text-sm text-[#173D36]/85">
                  {displayTextOrFallback(event.description)}
                </p>
                <p className="mt-2 text-xs text-[#173D36]/75">
                  Local: {displayTextOrFallback(event.location)} · Ref:{' '}
                  {displayTextOrFallback(event.officialReference)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {authorizedGallery.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#173D36]">{dict.galleryTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {authorizedGallery.map((asset) => (
              <VerifiedMediaCard
                key={asset.id}
                media={asset}
                contextLabel={municipality.name}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
