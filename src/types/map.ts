import { AttractionCategory } from './tourism';

export type MapMarkerType = 'municipality' | 'attraction';

export interface MapPointItem {
  id: string;
  type: MapMarkerType;
  municipalitySlug: string;
  municipalityName: string;
  title: string;
  subtitle: string;
  category?: AttractionCategory;
  lat: number;
  lng: number;
  shortDescription: string;
  addressOrLocation?: string;
}

export interface MapFilterState {
  selectedMunicipalitySlug: string | 'all';
  selectedCategory: AttractionCategory | 'all';
  showMunicipalities: boolean;
  showAttractions: boolean;
}
