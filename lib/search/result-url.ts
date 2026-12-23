/**
 * Pagefind indexes the built files, so it links to "/blog/x.html" and "/index.html".
 * The site only answers at "/blog/x" and "/"; the .html form is a 404.
 */
export function cleanResultUrl(url: string): string {
  return url.replace(/(?:(?<=\/)index)?\.html(?=$|[?#])/, '') || '/';
}
