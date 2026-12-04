// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

import type { APIContext } from 'astro';
import { SITE } from '../config';

export function GET(context: APIContext) {
  const site = context.site ?? new URL(context.url.origin);
  const isPreviewSite =
    import.meta.env.PROD && site.hostname !== SITE.productionHostname;

  if (isPreviewSite) {
    return new Response('User-agent: *\nDisallow: /\n', {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  }

  const sitemapUrl = new URL('/sitemap.xml', site).href;

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
