import React from 'react';
import { CustomItinerary } from '../types/itinerary';
import { displayTextOrFallback } from '../utils/dataGuard';
import { Dictionary } from '../utils/i18n';

interface ItineraryBuilderViewProps {
  itinerary: CustomItinerary;
  dict: Dictionary;
  onUpdateItinerary: (updated: CustomItinerary) => void;
  onRemoveStop: (stopId: string) => void;
  onMoveStop: (stopId: string, direction: 'up' | 'down') => void;
  onOpenMunicipality: (slug: string) => void;
}

export const ItineraryBuilderView: React.FC<ItineraryBuilderViewProps> = ({
  itinerary,
  dict,
  onUpdateItinerary,
  onRemoveStop,
  onMoveStop,
  onOpenMunicipality,
}) => {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateItinerary({
      ...itinerary,
      title: e.target.value,
    });
  };

  const handleDaysChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const days = Number(e.target.value) || 1;
    onUpdateItinerary({
      ...itinerary,
      totalDays: days,
    });
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onUpdateItinerary({
      ...itinerary,
      travelerNotes: e.target.value,
    });
  };

  const handleStopDayChange = (stopId: string, dayNumber: number) => {
    const nextStops = itinerary.stops.map((stop) =>
      stop.id === stopId ? { ...stop, dayNumber } : stop
    );
    onUpdateItinerary({
      ...itinerary,
      stops: nextStops,
    });
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#173D36]/15 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold text-[#173D36]">{dict.navItinerary}</h1>
        <p className="mt-1 text-xs text-[#173D36]/75">
          Seu roteiro é salvo automaticamente neste navegador e permanece disponível mesmo sem internet.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <label
              htmlFor="itinerary-title"
              className="mb-1 block text-xs font-semibold text-[#173D36]"
            >
              Nome do roteiro
            </label>
            <input
              id="itinerary-title"
              type="text"
              value={itinerary.title}
              onChange={handleTitleChange}
              placeholder="Ex.: Rota Histórica e Pantaneira"
              className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-sm text-[#173D36] focus:border-[#173D36] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="itinerary-days"
              className="mb-1 block text-xs font-semibold text-[#173D36]"
            >
              Duração planejada (dias)
            </label>
            <select
              id="itinerary-days"
              value={itinerary.totalDays}
              onChange={handleDaysChange}
              className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-sm text-[#173D36] focus:border-[#173D36] focus:outline-none"
            >
              {[1, 2, 3, 4, 5, 7, 10, 14].map((d) => (
                <option key={d} value={d}>
                  {d} {d === 1 ? 'dia' : 'dias'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="itinerary-notes"
            className="mb-1 block text-xs font-semibold text-[#173D36]"
          >
            Observações de viagem
          </label>
          <textarea
            id="itinerary-notes"
            rows={2}
            value={itinerary.travelerNotes}
            onChange={handleNotesChange}
            placeholder="Anote pontos de apoio, horários confirmados ou contatos locais..."
            className="w-full rounded-xl border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-sm text-[#173D36] focus:border-[#173D36] focus:outline-none"
          />
        </div>
      </div>

      {itinerary.stops.length === 0 ? (
        <div className="rounded-2xl border border-[#173D36]/15 bg-white p-8 text-center text-sm text-[#173D36]/80">
          Nenhuma parada adicionada ainda. Abra qualquer município e clique em{' '}
          <strong>“+ {dict.addToItinerary}”</strong> para montar seu roteiro.
        </div>
      ) : (
        <div className="space-y-3">
          {itinerary.stops.map((stop, index) => (
            <div
              key={stop.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#173D36]/15 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#173D36] px-2 py-0.5 text-xs font-bold text-[#F8F8F5]">
                    Parada {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenMunicipality(stop.municipalitySlug)}
                    className="text-xs font-semibold underline text-[#173D36]"
                  >
                    {displayTextOrFallback(stop.municipalityName)}
                  </button>
                  <span className="text-xs text-[#173D36]/65">
                    · {dict.categories[stop.category]}
                  </span>
                </div>

                <h2 className="text-base font-bold text-[#173D36]">
                  {displayTextOrFallback(stop.attractionName)}
                </h2>
                <p className="text-xs text-[#173D36]/75">
                  Local: {displayTextOrFallback(stop.addressOrLocation)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="text-xs text-[#173D36]">
                  Dia:{' '}
                  <select
                    value={stop.dayNumber}
                    onChange={(e) =>
                      handleStopDayChange(stop.id, Number(e.target.value) || 1)
                    }
                    className="rounded-lg border border-[#173D36]/25 bg-[#F8F8F5] px-2 py-1 text-xs text-[#173D36]"
                  >
                    {Array.from({ length: itinerary.totalDays }, (_, i) => i + 1).map(
                      (dayNum) => (
                        <option key={dayNum} value={dayNum}>
                          Dia {dayNum}
                        </option>
                      )
                    )}
                  </select>
                </label>

                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => onMoveStop(stop.id, 'up')}
                  className="rounded-lg border border-[#173D36]/20 px-2.5 py-1 text-xs font-semibold text-[#173D36] disabled:opacity-35"
                  title="Mover para cima"
                >
                  ↑
                </button>

                <button
                  type="button"
                  disabled={index === itinerary.stops.length - 1}
                  onClick={() => onMoveStop(stop.id, 'down')}
                  className="rounded-lg border border-[#173D36]/20 px-2.5 py-1 text-xs font-semibold text-[#173D36] disabled:opacity-35"
                  title="Mover para baixo"
                >
                  ↓
                </button>

                <button
                  type="button"
                  onClick={() => onRemoveStop(stop.id)}
                  className="rounded-lg border border-red-800/25 px-2.5 py-1 text-xs font-semibold text-red-900 hover:bg-red-50"
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
