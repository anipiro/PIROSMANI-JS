import type { FieldName, FieldRule, PaintingData, Subject } from './types.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_MESSAGE = 10;

// Record<FieldName, FieldRule>: one rule for every field name, checked by the compiler.
const rules: Record<FieldName, FieldRule> = {
  name: (value) => (value.length < 2 ? 'Write at least 2 letters.' : ''),
  email: (value) =>
    EMAIL_PATTERN.test(value) ? '' : 'Enter an email like name@example.com.',
  message: (value) =>
    value.length < MIN_MESSAGE
      ? `Write at least ${MIN_MESSAGE} characters.`
      : '',
};

export function getFieldError(field: FieldName, raw: string): string {
  const value = raw.trim();
  if (value === '') return 'This field is required.';
  return rules[field](value);
}

// void: the function is only called for its side effect.
export function warn(message: string): void {
  console.warn(`[pirosmani] ${message}`);
}

// never: this function always throws, it never returns.
export function fail(message: string): never {
  throw new Error(message);
}

// Type guard: after `isSubject(x)` is true, TypeScript treats x as a Subject.
export function isSubject(value: unknown): value is Subject {
  return value === 'animals' || value === 'portraits' || value === 'everyday';
}

function isPainting(item: unknown): item is PaintingData {
  if (typeof item !== 'object' || item === null) return false;

  const data = item as Record<string, unknown>;
  return (
    typeof data.title === 'string' &&
    typeof data.image === 'string' &&
    typeof data.details === 'string' &&
    typeof data.about === 'string' &&
    isSubject(data.category)
  );
}

// unknown: the JSON could be anything, so it has to be checked
// before it is used. Broken items are skipped with a warning.
export function parsePaintings(data: unknown): PaintingData[] {
  if (!Array.isArray(data)) {
    fail('Painting data must be an array.');
  }

  const paintings: PaintingData[] = [];

  data.forEach((item, index) => {
    if (isPainting(item)) {
      paintings.push(item);
    } else {
      warn(
        `Skipped painting number ${index + 1}: a field is missing or wrong.`
      );
    }
  });

  return paintings;
}
