// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

import rss from '@astrojs/rss';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render, type CollectionEntry } from 'astro:content';

interface FeedOptions {
  title: string;
  description: string;
  site: URL | string;
  selfPath: string;
  posts: CollectionEntry<'blog'>[];
}

export async function createRssFeed({
  title,
  description,
  site,
  selfPath,
  posts,
}: FeedOptions) {
  const container = await AstroContainer.create();
  const siteBase = typeof site === 'string' ? new URL(site) : site;
  const selfUrl = new URL(selfPath, siteBase).href;

  const items = await Promise.all(
    posts.map(async (post) => {
      const { Content } = await render(post);
      const rawHtml = await container.renderToString(Content);
      // Convert root-relative src/href URLs into absolute URLs for RSS readers
      const content = rawHtml.replace(
        /\b(href|src)="(\/[^"]*)"/g,
        (_match, attr: string, path: string) =>
          `${attr}="${new URL(path, siteBase).href}"`
      );

      return {
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/posts/${post.id}/`,
        categories: post.data.tags,
        content,
      };
    })
  );

  return rss({
    title,
    description,
    site: siteBase,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    customData: `<language>en-us</language><atom:link href="${selfUrl}" rel="self" type="application/rss+xml" />`,
    items,
  });
}
