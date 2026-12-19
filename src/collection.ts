import { Filter, SUBJECTS } from './filter.js';
import type { PaintingData, Subject } from './filter.js';

//jer kategoriit filtravs, mere saxelit edzebs
export function filterPaintings(
  list: PaintingData[],
  choice: Filter | Subject,
  text: string,
  favorites: string[] = []
): PaintingData[] {
  const query = text.trim().toLowerCase();
  let result = list;

  if (choice === Filter.Favorites) {
    result = list.filter((painting) => favorites.includes(painting.title));
  } else if (choice !== Filter.All) {
    result = list.filter((painting) => painting.category === choice);
  }

  return result.filter((painting) =>
    painting.title.toLowerCase().includes(query)
  );
}

export function sortPaintings(
  list: PaintingData[],
  order: string
): PaintingData[] {
  const copy = list.slice(); //asli, radgan sort namdvil masivs cvlis

  if (order === 'az') {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else if (order === 'za') {
    copy.sort((a, b) => b.title.localeCompare(a.title));
  }
  return copy;
}

//abrunebs wyvilebs (tuple), magalitad ['animals', 3]
export function countBySubject(list: PaintingData[]): [Subject, number][] {
  return SUBJECTS.map((subject) => {
    const found = list.filter((painting) => painting.category === subject);
    return [subject, found.length];
  });
}

//shemtxveviti indexi, romelic winas ar emtxveva
//generic <T>, nebismieri tipis masivze mushaobs
export function randomIndex<T>(list: T[], previous = -1): number {
  if (list.length < 2) return list.length - 1;

  let index: number;
  do {
    index = Math.floor(Math.random() * list.length);
  } while (index === previous);

  return index;
}
