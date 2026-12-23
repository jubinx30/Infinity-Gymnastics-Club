import { wpFetch } from './api';
import { cleanWpHtml, decodeHtmlEntities } from '../utils/formatDate';

const EVENT_KEYWORDS = [
  'halloween',
  'camp',
  'clinic',
  'ceremony',
  'open gym',
  'party',
  'calendar',
  'exhibition',
  'season',
  'food drive',
  'parent night',
  'trial',
  'earth day',
  'winter break',
];

function extractFeaturedImage(post) {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  if (media?.source_url) return media.source_url;
  const imgMatch = post.content?.rendered?.match(/src=["']([^"']+\.(?:jpg|jpeg|png|webp))/i);
  if (imgMatch) return imgMatch[1];
  return 'https://infinitygymnasticsclub.com/wp-content/uploads/2025/04/home-page-1024x687.jpg';
}

function classifyPost(post) {
  const titleLower = (post.title?.rendered || '').toLowerCase();
  const isEvent = EVENT_KEYWORDS.some((kw) => titleLower.includes(kw));
  let category = 'Club Update';
  if (titleLower.includes('camp')) category = 'Camps';
  else if (titleLower.includes('clinic')) category = 'Clinics';
  else if (titleLower.includes('halloween') || titleLower.includes('party') || titleLower.includes('night out'))
    category = 'Special Events';
  else if (titleLower.includes('competition') || titleLower.includes('season') || titleLower.includes('ceremony'))
    category = 'Competitions & Season';

  return {
    id: String(post.id),
    slug: post.slug,
    title: decodeHtmlEntities(post.title?.rendered || ''),
    date: post.date,
    excerpt: decodeHtmlEntities(post.excerpt?.rendered || post.content?.rendered || '').slice(0, 160),
    contentHtml: cleanWpHtml(post.content?.rendered || ''),
    image: extractFeaturedImage(post),
    link: post.link,
    isEvent,
    category,
  };
}

let cachedFeed = null;

export async function fetchPostsAndEvents(force = false) {
  if (cachedFeed && !force) return cachedFeed;
  const rawPosts = await wpFetch('/posts?_embed&per_page=24');
  const mapped = rawPosts.map(classifyPost);
  cachedFeed = {
    events: mapped.filter((p) => p.isEvent),
    articles: mapped.filter((p) => !p.isEvent),
    all: mapped,
  };
  return cachedFeed;
}

export async function fetchPostById(id) {
  const post = await wpFetch(`/posts/${id}?_embed`);
  return classifyPost(post);
}
