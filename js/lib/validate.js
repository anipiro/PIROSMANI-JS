import { SUBJECTS } from './filter.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_MESSAGE = 10;

// Returns the error text, or '' when the value is fine.
export function getFieldError(field, text) {
  const value = text.trim();

  if (value === '') {
    return 'This field is required.';
  }
  if (field === 'name' && value.length < 2) {
    return 'Write at least 2 letters.';
  }
  if (field === 'email' && !EMAIL_PATTERN.test(value)) {
    return 'Enter an email like name@example.com.';
  }
  if (field === 'message' && value.length < MIN_MESSAGE) {
    return `Write at least ${MIN_MESSAGE} characters.`;
  }
  return '';
}

function isPainting(item) {
  return (
    typeof item?.title === 'string' &&
    typeof item.image === 'string' &&
    SUBJECTS.includes(item.category)
  );
}

// Keeps only the correct paintings from the JSON file.
export function parsePaintings(data) {
  if (!Array.isArray(data)) {
    throw new Error('Painting data must be an array.');
  }

  return data.filter((item) => {
    const isCorrect = isPainting(item);
    if (!isCorrect) console.warn('Skipped a wrong painting:', item);
    return isCorrect;
  });
}
