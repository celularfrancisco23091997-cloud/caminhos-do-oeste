import { VerifiedMediaAsset } from './tourism';

export interface GalleryMediaEntry extends VerifiedMediaAsset {
  municipalitySlug: string;
  municipalityName: string;
  attractionName?: string;
}
