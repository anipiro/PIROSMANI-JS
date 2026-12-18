import { jest } from '@jest/globals';
import {
  getFieldError,
  MIN_MESSAGE,
  parsePaintings,
} from '../js/lib/validate.js';

describe('getFieldError', () => {
  test('empty or blank fields are required', () => {
    expect(getFieldError('name', '')).toBe('This field is required.');
    expect(getFieldError('email', '   ')).toBe('This field is required.');
  });

  test('accepts a valid email and rejects a broken one', () => {
    expect(getFieldError('email', 'nino@example.com')).toBe('');
    expect(getFieldError('email', 'nino@example')).not.toBe('');
  });

  test('name needs at least 2 letters', () => {
    expect(getFieldError('name', 'A')).not.toBe('');
    expect(getFieldError('name', 'Ani')).toBe('');
  });

  // Boundary value analysis: test right below and right at the limit.
  test('message needs at least the minimum length', () => {
    expect(getFieldError('message', 'a'.repeat(MIN_MESSAGE - 1))).not.toBe('');
    expect(getFieldError('message', 'a'.repeat(MIN_MESSAGE))).toBe('');
  });
});

describe('parsePaintings', () => {
  const good = {
    title: 'Lion',
    image: 'images/lion.jpg',
    category: 'animals',
    details: 'Oil on oilcloth',
    about: 'A calm lion.',
  };

  test('keeps valid items', () => {
    expect(parsePaintings([good])).toEqual([good]);
  });

  test('skips items with a wrong category and warns', () => {
    const spy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const result = parsePaintings([good, { ...good, category: 'landscape' }]);

    expect(result).toHaveLength(1);
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });

  test('throws when the data is not an array', () => {
    expect(() => parsePaintings({ title: 'Lion' })).toThrow('must be an array');
  });
});

test('skips items that are not objects', () => {
  const spy = jest.spyOn(console, 'warn').mockImplementation(() => {});
  expect(parsePaintings([null, 'Lion', 42])).toEqual([]);
  spy.mockRestore();
});
