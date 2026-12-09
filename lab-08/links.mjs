export function normalizeUrl(value) {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('Enter a valid HTTP or HTTPS URL without credentials.');
  }
  return url.href;
}

export function normalizeSlug(value) {
  const slug = value.trim().toLowerCase();
  if (slug && !/^[a-z0-9][a-z0-9-]{1,39}$/.test(slug)) {
    throw new Error('Use 2–40 letters, digits or hyphens, starting with a letter or digit.');
  }
  return slug;
}
