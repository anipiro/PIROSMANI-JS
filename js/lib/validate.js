const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_MESSAGE = 10;
// Record<FieldName, FieldRule>: one rule for every field name, checked by the compiler.
const rules = {
    name: (value) => (value.length < 2 ? 'Write at least 2 letters.' : ''),
    email: (value) => EMAIL_PATTERN.test(value) ? '' : 'Enter an email like name@example.com.',
    message: (value) => value.length < MIN_MESSAGE
        ? `Write at least ${MIN_MESSAGE} characters.`
        : '',
};
export function getFieldError(field, raw) {
    const value = raw.trim();
    if (value === '')
        return 'This field is required.';
    return rules[field](value);
}
// void: the function is only called for its side effect.
export function warn(message) {
    console.warn(`[pirosmani] ${message}`);
}
// never: this function always throws, it never returns.
export function fail(message) {
    throw new Error(message);
}
// Type guard: after `isSubject(x)` is true, TypeScript treats x as a Subject.
export function isSubject(value) {
    return value === 'animals' || value === 'portraits' || value === 'everyday';
}
function isPainting(item) {
    if (typeof item !== 'object' || item === null)
        return false;
    const data = item;
    return (typeof data.title === 'string' &&
        typeof data.image === 'string' &&
        typeof data.details === 'string' &&
        typeof data.about === 'string' &&
        isSubject(data.category));
}
// unknown: the JSON could be anything, so it has to be checked
// before it is used. Broken items are skipped with a warning.
export function parsePaintings(data) {
    if (!Array.isArray(data)) {
        fail('Painting data must be an array.');
    }
    const paintings = [];
    data.forEach((item, index) => {
        if (isPainting(item)) {
            paintings.push(item);
        }
        else {
            warn(`Skipped painting number ${index + 1}: a field is missing or wrong.`);
        }
    });
    return paintings;
}
