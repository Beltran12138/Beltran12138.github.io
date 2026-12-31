import type { CollectionEntry } from 'astro:content';

export const topics = {
  representation: 'AI systems',
  language: 'Language',
  institutions: 'Ideas & history',
  evidence: 'Evaluation',
  letters: 'Letters',
};

export function topic(entry: CollectionEntry<'writing'>) {
  return entry.data.theme ? topics[entry.data.theme] : 'Other';
}

export function byDate(a: CollectionEntry<'writing'>, b: CollectionEntry<'writing'>) {
  return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

export const dateLabel = (d: Date) => d.toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
