import { getCollection } from 'astro:content';

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

export async function getArticles() {
  return (await getCollection('writing', ({ data }) => !data.draft && !!data.date))
    .sort((a, b) => b.data.date!.getTime() - a.data.date!.getTime());
}

