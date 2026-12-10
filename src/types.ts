// Shared types for the gallery logic (lecture 8: TypeScript).

// Literal union: a painting's subject can only be one of these three strings.
export type Subject = 'animals' | 'portraits' | 'everyday';

// Enum: filter choices that are not a subject.
export enum Filter {
  All = 'all',
  Favorites = 'favorites',
}

// Union of a literal type and an enum.
export type Choice = Subject | Filter;

export type SortOrder = 'default' | 'az' | 'za';

export type FieldName = 'name' | 'email' | 'message';

// Function type alias: takes the field text, returns an error ('' means OK).
export type FieldRule = (value: string) => string;

// Interface: the shape of one painting in data/paintings.json.
export interface PaintingData {
  readonly title: string;
  image: string;
  category: Subject;
  details: string;
  about: string;
}

// Tuple: a pair of [subject, how many paintings have it].
export type SubjectCount = [Subject, number];
