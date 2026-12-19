//enum, rcheuli filtris mnishvnelobebi
export enum Filter {
  All = 'all',
  Favorites = 'favorites',
}

//naxatis kategoria mxolod am samidan sheidzleba iyos
export type Subject = 'animals' | 'portraits' | 'everyday';

//freeze, rom masivi ver sheicvalos
export const SUBJECTS: readonly Subject[] = Object.freeze([
  'animals',
  'portraits',
  'everyday',
]);

//rogori unda iyos erti naxati
export interface PaintingData {
  title: string;
  image: string;
  category: Subject;
  details: string;
  about: string;
}
