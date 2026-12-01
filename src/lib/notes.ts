import { getCollection, type CollectionEntry } from 'astro:content';
import { topics } from '../site';

export type Note = CollectionEntry<'notes'>;

/** All published notes, newest first. Optionally filtered by topic. */
export async function getNotes(topic?: Note['data']['topic']): Promise<Note[]> {
  const notes = await getCollection(
    'notes',
    (n) => !n.data.draft && (!topic || n.data.topic === topic),
  );
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' });

export const topicTitle = (slug: string) => topics.find((t) => t.slug === slug)?.title ?? slug;

/** Shape a note for the CardGrid block. */
export const toCard = (n: Note) => ({
  title: n.data.title,
  text: n.data.description,
  href: `/notes/${n.id}`,
  meta: `${topicTitle(n.data.topic)} · ${formatDate(n.data.date)}`,
  tags: n.data.tags,
});
