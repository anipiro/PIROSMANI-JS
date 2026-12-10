// Small helpers around document.cookie (lecture 10).
// document.cookie is one string like "theme=light; visits=3".

const DAY = 24 * 60 * 60; // seconds

export function setCookie(name, value, days = 365) {
  const parts = [
    `${encodeURIComponent(name)}=${encodeURIComponent(value)}`,
    'path=/',
    `max-age=${days * DAY}`,
    'SameSite=Lax',
  ];

  // `secure` only works over HTTPS (GitHub Pages), not on http://localhost.
  if (location.protocol === 'https:') parts.push('secure');

  document.cookie = parts.join('; ');
}

export function getCookie(name) {
  if (document.cookie === '') return null;

  for (const pair of document.cookie.split('; ')) {
    const [key, ...rest] = pair.split('=');
    if (decodeURIComponent(key) === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}

export function deleteCookie(name) {
  document.cookie = `${encodeURIComponent(name)}=; path=/; max-age=0`;
}
