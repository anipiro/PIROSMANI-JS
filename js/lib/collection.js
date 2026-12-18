import { Filter, SUBJECTS } from './filter.js';

// Returns a new array with the paintings that match the filter and the search text.
export function filterPaintings(list, choice, text, favorites = []) {
  const query = text.trim().toLowerCase();

  return list.filter((painting) => {
    let inChoice;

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
export function sortPaintings(list, order) {
  const copy = list.slice();

  switch (order) {
    case 'az':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'za':
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    default:
      return copy;
  }
}

// Returns pairs such as ['animals', 3].
export function countBySubject(list) {
  return SUBJECTS.map((subject) => {
    const count = list.filter(
      (painting) => painting.category === subject
    ).length;
    return [subject, count];
  });
}

// Picks a random index, different from `avoid` when the list has more than one item.
export function randomIndex(list, avoid = -1) {
  if (list.length === 0) return -1;
  if (list.length === 1) return 0;

  let index;
  do {
    index = Math.floor(Math.random() * list.length);
  } while (index === avoid);

  return index;
}
