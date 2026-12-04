import { AttractionCategory } from './tourism';

export interface ItineraryStop {
  id: string;
  attractionId: string;
  attractionName: string;
  municipalitySlug: string;
  municipalityName: string;
  category: AttractionCategory;
  dayNumber: number;
  orderInDay: number;
  notes: string;
  addressOrLocation: string;
  visitingHours: string;
}

export interface CustomItinerary {
  id: string;
  title: string;
  travelerNotes: string;
  totalDays: number;
  stops: ItineraryStop[];
  updatedAt: string;
}
