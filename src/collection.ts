import { Filter } from './types.js';
import type {
  PaintingData,
  SortOrder,
  Subject,
  SubjectCount,
} from './types.js';

// Generic <T>: works for plain data objects and for Painting class instances,
// as long as they have the fields of PaintingData.
export function filterPaintings<T extends PaintingData>(
  list: T[],
  choice: string,
  text: string,
  favorites: string[] = []
): T[] {
  const query = text.trim().toLowerCase();

  return list.filter((painting) => {
    let inChoice: boolean;

    if (choice === Filter.All) {
      inChoice = true;
    } else if (choice === Filter.Favorites) {
      inChoice = favorites.includes(painting.title);
    } else {
      inChoice = painting.category === choice;
    }

    return inChoice && painting.title.toLowerCase().includes(query);
  });
}

// Returns a sorted copy. slice() keeps the original order untouched,
// because sort() would otherwise change the array it is called on.
export function sortPaintings<T extends { title: string }>(
  list: T[],
  order: SortOrder
): T[] {
  const copy = list.slice();

  switch (order) {
    case 'az':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'za':
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case 'default':
      return copy;
    default: {
      // If a new SortOrder is added and not handled above, this line
      // stops compiling: `order` would no longer be `never` here.
      const unhandled: never = order;
      return unhandled;
    }
  }
}

export function countBySubject(list: PaintingData[]): SubjectCount[] {
  const subjects: Subject[] = ['animals', 'portraits', 'everyday'];

  return subjects.map((subject): SubjectCount => {
    const count = list.filter(
      (painting) => painting.category === subject
    ).length;
    return [subject, count];
  });
}

// Picks a random index, different from `avoid` when the list has more than one item.
export function randomIndex<T>(list: T[], avoid = -1): number {
  if (list.length === 0) return -1;
  if (list.length === 1) return 0;

  let index: number;
  do {
    index = Math.floor(Math.random() * list.length);
  } while (index === avoid);

  return index;
}

export function lastItem<T>(list: T[]): T | undefined {
  return list.at(-1);
}
