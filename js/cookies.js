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
  // Compare encoded names: decoding a foreign, broken cookie would throw.
  const wanted = encodeURIComponent(name);

  for (const pair of document.cookie.split('; ')) {
    const [key, ...rest] = pair.split('=');
    if (key === wanted) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}
