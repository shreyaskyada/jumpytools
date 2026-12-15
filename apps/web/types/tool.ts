export interface Tool {
  slug: string;
  title: string;
  description: string;
  category: string;
  featured?: boolean;
  fullWidth?: boolean;
  /** Keep the page usable but out of search results and the sitemap. */
  noindex?: boolean;
}
