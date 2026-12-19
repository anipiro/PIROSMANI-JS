import { SUBJECTS } from './filter.js';
import type { PaintingData } from './filter.js';

//regex: teqsti @ teqsti . teqsti
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_MESSAGE = 10;

//formis velis saxeli mxolod am samidan sheidzleba iyos
type FieldName = 'name' | 'email' | 'message';

//abrunebs shecdomis teqsts, tu yvelaferi sworia cariels
export function getFieldError(field: FieldName, text: string): string {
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

//amowmebs aqvs tu ara naxats sachiro velebi
//type guard: tu true daabruna, TypeScriptma icis rom PaintingData-a
function isPainting(item: any): item is PaintingData {
  return (
    typeof item?.title === 'string' &&
    typeof item.image === 'string' &&
    SUBJECTS.includes(item.category)
  );
}

//jsonidan mxolod swor naxatebs tovebs
//unknown, radgan jsonshi nebismieri ram sheidzleba iyos
export function parsePaintings(data: unknown): PaintingData[] {
  if (!Array.isArray(data)) {
    throw new Error('Painting data must be an array.');
  }

  return data.filter((item) => {
    const isCorrect = isPainting(item);
    if (!isCorrect) console.warn('Skipped a wrong painting:', item);
    return isCorrect;
  });
}
