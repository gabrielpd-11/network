// Prefix a site-relative path with the configured base (e.g. "/network").
// Use it for every internal link and asset so the site works on GitHub Pages.
export function url(path: string): string {
  if (/^[a-z]+:/i.test(path)) return path; // external link
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
