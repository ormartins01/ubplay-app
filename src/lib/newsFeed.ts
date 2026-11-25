export const newsUrl = 'https://www.ubplay.com.br/noticias/';

const siteOrigin = 'https://www.ubplay.com.br';
const entities: Record<string, string> = {
  amp: '&',
  apos: "'",
  quot: '"',
  lt: '<',
  gt: '>',
  nbsp: ' ',
  hellip: '…',
  ndash: '–',
  mdash: '—',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
};

function decodeHtml(value: string) {
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, key: string) => {
    if (!key.startsWith('#')) return entities[key] ?? entity;

    const hexadecimal = key[1].toLowerCase() === 'x';
    const codePoint = parseInt(key.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10);
    return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity;
  });
}

function cardText(card: string, className: string) {
  const match = card.match(
    new RegExp(
      `<([a-z0-9]+)\\b[^>]*class=["'][^"']*\\b${className}\\b[^"']*["'][^>]*>([\\s\\S]*?)<\\/\\1>`,
      'i'
    )
  );
  return decodeHtml((match?.[2] ?? '').replace(/<[^>]*>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
}

export type NewsArticle = {
  url: string;
  title: string;
  category: string;
  date: string;
  imageUrl?: string;
};

export function parseNewsFeed(html: string): NewsArticle[] {
  const articles = new Map<string, NewsArticle>();
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';

  for (const [, attributes, card] of main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = attributes.match(/\shref=["']([^"']+)["']/i)?.[1];
    if (!href) continue;

    const url = decodeHtml(href).replace(/^\/(?!\/)/, siteOrigin + '/');
    const date = url.match(
      /^https:\/\/(?:www\.)?ubplay\.com\.br\/(\d{4})\/(\d{2})\/(\d{2})\/[^/?#]+\/?$/i
    );
    const title = cardText(card, 'wt-card__title');
    if (!date || !title || articles.has(url)) continue;

    const image = decodeHtml(card.match(/<img\b[^>]*\ssrc=["']([^"']+)["']/i)?.[1] ?? '');
    const category = cardText(card, 'wt-card__hat');

    articles.set(url, {
      url,
      title,
      category: category === 'Sem categoria' ? '' : category,
      date: `${date[3]}/${date[2]}/${date[1]}`,
      imageUrl: image.startsWith('https://') ? image : undefined,
    });
  }

  return [...articles.values()];
}
