import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getArticles } from '../lib/content';

export const GET: APIRoute = async ({ site }) => rss({
  title: 'Thiago Fernandes — Writing',
  description: 'Technical notes on Linux application engineering, infrastructure and networking.',
  site: site!,
  items: (await getArticles()).map(({ id, data }) => ({
    title: data.title,
    description: data.description,
    pubDate: data.date!,
    link: `/writing/${id}/`,
  })),
});
