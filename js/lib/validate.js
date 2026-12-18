import { SUBJECTS } from './filter.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_MESSAGE = 10;

// One rule (a function) for every field name. '' means the text is fine.
const rules = {
  name: (value) => (value.length < 2 ? 'Write at least 2 letters.' : ''),
  email: (value) =>
    EMAIL_PATTERN.test(value) ? '' : 'Enter an email like name@example.com.',
  message: (value) =>
    value.length < MIN_MESSAGE
      ? `Write at least ${MIN_MESSAGE} characters.`
      : '',
};

export function getFieldError(field, raw) {
  const value = raw.trim();
  if (value === '') return 'This field is required.';
  return rules[field](value);
}

function isPainting(item) {
  if (typeof item !== 'object' || item === null) return false;

  return (
    typeof item.title === 'string' &&
    typeof item.image === 'string' &&
    typeof item.details === 'string' &&
    typeof item.about === 'string' &&
    SUBJECTS.includes(item.category)
  );
}

// The JSON could be anything, so it is checked before it is used.
// Broken items are skipped with a warning.
export function parsePaintings(data) {
  if (!Array.isArray(data)) {
    throw new Error('Painting data must be an array.');
  }

  return data.filter((item, index) => {
    const isGood = isPainting(item);
    if (!isGood) {
      console.warn(
        `Skipped painting number ${index + 1}: a field is missing or wrong.`
      );
    }
    return isGood;
  });
}
