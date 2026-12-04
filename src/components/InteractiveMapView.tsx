import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPointItem } from '../types/map';
import { AttractionCategory, MunicipalityProfile } from '../types/tourism';
import { displayTextOrFallback } from '../utils/dataGuard';
import { Dictionary } from '../utils/i18n';

interface InteractiveMapViewProps {
  municipalities: MunicipalityProfile[];
  dict: Dictionary;
  onOpenMunicipality: (slug: string) => void;
}

export const InteractiveMapView: React.FC<InteractiveMapViewProps> = ({
  municipalities,
  dict,
  onOpenMunicipality,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [selectedMunicipalitySlug, setSelectedMunicipalitySlug] = useState<string | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<AttractionCategory | 'all'>('all');
  const [showMunicipalities, setShowMunicipalities] = useState(true);
  const [showAttractions, setShowAttractions] = useState(true);
  const [activePoint, setActivePoint] = useState<MapPointItem | null>(null);

  const allPoints = useMemo<MapPointItem[]>(() => {
    const list: MapPointItem[] = [];

    for (const m of municipalities) {
      if (showMunicipalities) {
        list.push({
          id: `muni-${m.slug}`,
          type: 'municipality',
          municipalitySlug: m.slug,
          municipalityName: m.name,
          title: m.name,
          subtitle: `${m.microregion} · ${m.state}`,
          lat: m.coordinates.lat,
          lng: m.coordinates.lng,
          shortDescription: m.tagline,
        });
      }

      if (showAttractions) {
        for (const attr of m.attractions) {
          if (attr.coordinates) {
            list.push({
              id: `attr-${attr.id}`,
              type: 'attraction',
              municipalitySlug: m.slug,
              municipalityName: m.name,
              title: attr.name,
              subtitle: `${m.name} · ${dict.categories[attr.category]}`,
              category: attr.category,
              lat: attr.coordinates.lat,
              lng: attr.coordinates.lng,
              shortDescription: attr.shortDescription,
              addressOrLocation: attr.addressOrLocation,
            });
          }
        }
      }
    }

    return list;
  }, [municipalities, showMunicipalities, showAttractions, dict.categories]);

  const filteredPoints = useMemo(() => {
    return allPoints.filter((pt) => {
      const matchMuni =
        selectedMunicipalitySlug === 'all' || pt.municipalitySlug === selectedMunicipalitySlug;
      if (!matchMuni) return false;

      if (pt.type === 'attraction' && selectedCategory !== 'all') {
        return pt.category === selectedCategory;
      }

      return true;
    });
  }, [allPoints, selectedMunicipalitySlug, selectedCategory]);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-15.25, -58.35],
      zoom: 6,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    const bounds: L.LatLngExpression[] = [];

    for (const pt of filteredPoints) {
      bounds.push([pt.lat, pt.lng]);

      const marker = L.circleMarker([pt.lat, pt.lng], {
        radius: pt.type === 'municipality' ? 8 : 6,
        color: '#173D36',
        weight: 2,
        fillColor: pt.type === 'municipality' ? '#173D36' : '#2E6F62',
        fillOpacity: 0.85,
      });

      marker.bindPopup(
        `<strong>${pt.title}</strong><br/><span style="font-size:12px;">${pt.subtitle}</span>`
      );

      marker.on('click', () => {
        setActivePoint(pt);
      });

      marker.addTo(layerGroup);
    }

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 9 });
    }
  }, [filteredPoints]);

  const categories = Object.keys(dict.categories) as AttractionCategory[];

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-[#173D36]/15 bg-white p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-[#173D36]">{dict.navMap}</h1>
        <p className="mt-1 text-xs text-[#173D36]/75">
          {filteredPoints.length} pontos exibidos no mapa (requer conexão para carregar tiles do OpenStreetMap).
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="map-muni-select" className="mb-1 block text-xs font-semibold text-[#173D36]">
              Município
            </label>
            <select
              id="map-muni-select"
              value={selectedMunicipalitySlug}
              onChange={(e) => setSelectedMunicipalitySlug(e.target.value)}
              className="w-full rounded-lg border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
            >
              <option value="all">Todos os 21 municípios</option>
              {municipalities.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="map-cat-select" className="mb-1 block text-xs font-semibold text-[#173D36]">
              Categoria de atrativo
            </label>
            <select
              id="map-cat-select"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as AttractionCategory | 'all')
              }
              className="w-full rounded-lg border border-[#173D36]/25 bg-[#F8F8F5] px-3 py-2 text-xs text-[#173D36]"
            >
              <option value="all">{dict.filterAll}</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {dict.categories[cat]}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center gap-2 self-end rounded-lg border border-[#173D36]/15 bg-[#F8F8F5] px-3 py-2 text-xs font-medium text-[#173D36]">
            <input
              type="checkbox"
              checked={showMunicipalities}
              onChange={(e) => setShowMunicipalities(e.target.checked)}
            />
            Sedes municipais
          </label>

          <label className="flex items-center gap-2 self-end rounded-lg border border-[#173D36]/15 bg-[#F8F8F5] px-3 py-2 text-xs font-medium text-[#173D36]">
            <input
              type="checkbox"
              checked={showAttractions}
              onChange={(e) => setShowAttractions(e.target.checked)}
            />
            Atrativos com coordenadas
          </label>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div
            ref={mapContainerRef}
            className="h-[440px] w-full overflow-hidden rounded-2xl border border-[#173D36]/15 bg-white shadow-sm"
          />
        </div>

        <aside className="rounded-2xl border border-[#173D36]/15 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#173D36]">
            Ponto selecionado
          </h2>

          {!activePoint ? (
            <p className="mt-2 text-xs text-[#173D36]/75">
              Clique em um marcador no mapa para ver detalhes e abrir o município.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              <p className="text-xs font-semibold text-[#173D36]/70">{activePoint.subtitle}</p>
              <h3 className="text-lg font-bold text-[#173D36]">
                {displayTextOrFallback(activePoint.title)}
              </h3>
              <p className="text-xs leading-relaxed text-[#173D36]/85">
                {displayTextOrFallback(activePoint.shortDescription)}
              </p>
              {activePoint.addressOrLocation && (
                <p className="text-xs text-[#173D36]/75">
                  <strong>Local:</strong> {displayTextOrFallback(activePoint.addressOrLocation)}
                </p>
              )}
              <p className="text-[11px] text-[#173D36]/65">
                Lat: {activePoint.lat.toFixed(4)} · Lng: {activePoint.lng.toFixed(4)}
              </p>
              <button
                type="button"
                onClick={() => onOpenMunicipality(activePoint.municipalitySlug)}
                className="mt-3 w-full rounded-xl bg-[#173D36] px-4 py-2 text-xs font-semibold text-[#F8F8F5]"
              >
                {dict.viewDetails} →
              </button>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
};
