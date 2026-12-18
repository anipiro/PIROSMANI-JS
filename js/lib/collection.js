import { Filter, SUBJECTS } from './filter.js';

export function filterPaintings(list, choice, text, favorites = []) {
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

export function sortPaintings(list, order) {
  const copy = list.slice(); // sort() would change the original array

  if (order === 'az') {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else if (order === 'za') {
    copy.sort((a, b) => b.title.localeCompare(a.title));
  }
  return copy;
}

// Returns pairs like ['animals', 3].
export function countBySubject(list) {
  return SUBJECTS.map((subject) => {
    const found = list.filter((painting) => painting.category === subject);
    return [subject, found.length];
  });
}

// A random index that is different from the previous one.
export function randomIndex(list, previous = -1) {
  if (list.length < 2) return list.length - 1;

  let index;
  do {
    index = Math.floor(Math.random() * list.length);
  } while (index === previous);

  return index;
}
