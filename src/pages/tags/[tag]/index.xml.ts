// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

import rss from '@astrojs/rss';
import type { APIContext, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../../../config';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const tags = Array.from(new Set(posts.flatMap((post) => post.data.tags)));
  return tags.map((tag) => ({ params: { tag } }));
};

export async function GET(context: APIContext) {
  const tag = context.params.tag ?? '';
  const posts = (
    await getCollection(
      'blog',
      ({ data }) => !data.draft && data.tags.includes(tag)
    )
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: `${SITE.title} - #${tag}`,
    description: `Posts tagged with ${tag} on ${SITE.title}.`,
    site: context.site ?? SITE.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/posts/${post.id}/`,
    })),
  });
}
