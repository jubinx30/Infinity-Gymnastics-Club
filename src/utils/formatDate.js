export function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function decodeHtmlEntities(text = '') {
  return text
    .replace(/\[\/?vc_[^\]]*\]/gi, ' ')
    .replace(/\[\/?[^\]]+\]/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function cleanWpHtml(html = '') {
  return html
    .replace(/\[\/?vc_[^\]]*\]/gi, '')
    .replace(/\[\/?us_[^\]]*\]/gi, '')
    .trim();
}
