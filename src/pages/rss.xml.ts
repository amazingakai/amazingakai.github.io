// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config';
import { createRssFeed } from '../lib/rss';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return createRssFeed({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.siteUrl,
    selfPath: '/rss.xml',
    posts,
  });
}
