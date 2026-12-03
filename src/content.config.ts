// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      banner: image().optional(),
      bannerAlt: z.string().optional(),
      ogBanner: image().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
