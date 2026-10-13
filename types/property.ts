export type City = 'Marrakech' | 'Casablanca' | 'Rabat';

export type PropertyType =
  | 'Villa'
  | 'Appartement'
  | 'Riad'
  | 'Projets neufs'
  | 'Terrains'
  | 'Penthouse'
  | 'OFF Market';

export interface Property {
  id: string;
  reference: string;
  title: string;
  titleEn: string;
  city: City;
  district: string;
  type: PropertyType;
  priceEUR: number;
  priceMAD: number;
  bedrooms: number;
  bathrooms: number;
  surface: number; // m²
  landSurface?: number; // m²
  shortDescription: string;
  shortDescriptionEn: string;
  fullDescription: string;
  fullDescriptionEn: string;
  image: string;
  gallery: string[];
  options: string[];
  isFeatured?: boolean;
  isOffMarket?: boolean;
  yearBuilt?: number;
}

export interface SearchFilters {
  city: string;
  type: string;
  minPrice: number;
  maxPrice: number;
  minBedrooms: number;
  minSurface: number;
  maxSurface: number;
  options: string[];
}
