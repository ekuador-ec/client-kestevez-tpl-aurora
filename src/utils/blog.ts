/**
 * Strips the numeric prefix from a blog post ID to produce a clean URL slug.
 * Example: "01-example-post-1" → "example-post-1"
 */
export function getPostSlug(id: string): string {
  return id.replace(/^\d+-/, '');
}

/**
 * Generates a CSS view-transition-name from a clean post slug.
 * Must be a valid CSS ident — no dots, slashes, etc.
 */
export function getVtSlug(id: string): string {
  const cleanSlug = getPostSlug(id);
  return `post-cover-${cleanSlug.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
}
