// Links that leave the site, and files such as the resume PDF, open in a new tab so the portfolio stays open.
// Links between the site's own pages stay in the same tab.
export function opensInNewTab(href: string) {
  return /^https?:\/\//i.test(href) || /\.pdf(?:[?#]|$)/i.test(href);
}
