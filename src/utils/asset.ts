// Prefixes a path from /public with Astro's `base`, because GitHub Pages serves
// the site from a subfolder (/portfolio). External URLs are returned unchanged.
export const asset = (path: string) =>
  path.startsWith('/') ? `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}` : path;
