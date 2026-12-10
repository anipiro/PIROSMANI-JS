import {
  countBySubject,
  filterPaintings,
  lastItem,
  randomIndex,
  sortPaintings,
} from './collection.js';
import { Filter } from './types.js';
import type { PaintingData } from './types.js';

const paintings: PaintingData[] = [
  {
    title: 'Lion',
    image: 'lion.jpg',
    category: 'animals',
    details: '',
    about: '',
  },
  {
    title: 'Giraffe',
    image: 'giraffe.jpg',
    category: 'animals',
    details: '',
    about: '',
  },
  {
    title: 'Actress Margarita',
    image: 'm.jpg',
    category: 'portraits',
    details: '',
    about: '',
  },
  {
    title: 'Celebration',
    image: 'feast.jpg',
    category: 'everyday',
    details: '',
    about: '',
  },
];

describe('filterPaintings', () => {
  test('"all" keeps every painting', () => {
    expect(filterPaintings(paintings, Filter.All, '')).toHaveLength(4);
  });

  test('a subject keeps only that subject', () => {
    const result = filterPaintings(paintings, 'animals', '');
    expect(result.map((p) => p.title)).toEqual(['Lion', 'Giraffe']);
  });

  test('search ignores case and spaces around the text', () => {
    const result = filterPaintings(paintings, Filter.All, '  LION ');
    expect(result).toEqual([paintings[0]]);
  });

  test('favorites shows only saved titles', () => {
    const result = filterPaintings(paintings, Filter.Favorites, '', [
      'Celebration',
    ]);
    expect(result.map((p) => p.title)).toEqual(['Celebration']);
  });

  test('favorites with nothing saved is empty', () => {
    expect(filterPaintings(paintings, Filter.Favorites, '')).toEqual([]);
  });
});

describe('sortPaintings', () => {
  test('sorts A to Z', () => {
    const titles = sortPaintings(paintings, 'az').map((p) => p.title);
    expect(titles).toEqual([
      'Actress Margarita',
      'Celebration',
      'Giraffe',
      'Lion',
    ]);
  });

  test('sorts Z to A', () => {
    expect(sortPaintings(paintings, 'za')[0].title).toBe('Lion');
  });

  test('does not change the original array', () => {
    const before = paintings.map((p) => p.title);
    sortPaintings(paintings, 'az');
    expect(paintings.map((p) => p.title)).toEqual(before);
  });
});

describe('countBySubject', () => {
  test('counts each subject', () => {
    expect(countBySubject(paintings)).toEqual([
      ['animals', 2],
      ['portraits', 1],
      ['everyday', 1],
    ]);
  });
});

describe('randomIndex', () => {
  test('never returns the index it should avoid', () => {
    for (let i = 0; i < 50; i++) {
      expect(randomIndex(paintings, 2)).not.toBe(2);
    }
  });

  test('handles empty and single-item lists', () => {
    expect(randomIndex([], 0)).toBe(-1);
    expect(randomIndex(['only'], 0)).toBe(0);
  });
});

test('lastItem returns the last element or undefined', () => {
  expect(lastItem([1, 2, 3])).toBe(3);
  expect(lastItem([])).toBeUndefined();
});
