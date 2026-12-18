// Filter choices that are not a subject. Object.freeze makes the object
// read-only, so a typo such as `Filter.All = ''` cannot change it.
export const Filter = Object.freeze({
  All: 'all',
  Favorites: 'favorites',
});

export const SUBJECTS = ['animals', 'portraits', 'everyday'];
