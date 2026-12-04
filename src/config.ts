// SPDX-FileCopyrightText: 2026 Azhar Momin
// SPDX-License-Identifier: MIT

export const SITE = {
  title: 'Azhar Momin',
  description:
    'CS student working on observability, Go compile-time tooling, and open-source software.',
  writingDescription:
    'Technical articles on OpenTelemetry, Go compile-time instrumentation, OSS-Fuzz, and open-source engineering by Azhar Momin.',
  author: 'Azhar Momin',
  jobTitle: 'CS Student & OpenTelemetry Maintainer',
  siteUrl: 'https://azharmomin.dev',
  productionHostname: 'azharmomin.dev',
  email: 'mailto:azhar-momin@outlook.com',
  fediverseHandle: '@azharmomin@mastodon.social',
  accentColorInt: 0x8fa871,
  gaMeasurementId: 'G-58FKMBGYNW',
} as const;

export const HERO = {
  kicker: 'observability / systems / open source',
  title: "Hi, I'm Azhar Momin.",
  intro:
    'CS student and OpenTelemetry maintainer. I work on Go compile-time instrumentation, fuzzing, and low-level systems.',
} as const;

export const ABOUT = {
  lead: "I'm a CS student and a maintainer at OpenTelemetry. I spend most of my time on Go compile-time tooling, observability, and fuzzing open-source libraries on Linux.",
  secondary:
    "I daily drive KDE Plasma on Fedora with Zed as my editor and Konsole as my terminal. Outside of code, I'm learning Japanese, playing metroidvanias, and losing at chess.",
} as const;

export const SOCIAL = {
  github: 'https://github.com/amazingakai',
  invent: 'https://invent.kde.org/amazingakai',
  fediverse: 'https://mastodon.social/@azharmomin',
  linkedin: 'https://www.linkedin.com/in/azhar-momin/',
  rss: '/rss.xml',
} as const;

export const NEWSLETTER = {
  formAction: 'https://buttondown.com/api/emails/embed-subscribe/amazingakai',
  method: 'post',
  emailFieldName: 'email',
  placeholder: 'name@example.com',
} as const;

export const GISCUS = {
  repo: 'amazingakai/amazingakai.github.io',
  repoId: 'R_kgDOOnvkaw',
  category: 'Blogs',
  categoryId: 'DIC_kwDOOnvka84DCf3Q',
  mapping: 'pathname',
  strict: '0',
  reactionsEnabled: '0',
  emitMetadata: '0',
  inputPosition: 'top',
  lang: 'en',
} as const;

export interface OpenSourceProject {
  name: string;
  role: string;
  highlightRole?: boolean;
  description: string;
  href: string;
  linkLabel: string;
  external?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
  secondaryExternal?: boolean;
}

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    name: 'OpenTelemetry',
    role: 'Maintainer',
    highlightRole: true,
    description:
      'Compile-time Go instrumentation via -toolexec. I implemented import-based instrumentation selection, split the toolchain and instrumentation repositories, and handle reviews and maintenance.',
    href: 'https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation',
    linkLabel: 'Repository',
    external: true,
  },
  {
    name: 'KDE',
    role: 'Contributor',
    description:
      'I integrated KFileMetaData, KMime, and thumbnailer libraries into OSS-Fuzz during GSoC, and contributed to KArchive and NeoChat.',
    href: 'https://invent.kde.org/amazingakai',
    linkLabel: 'KDE Invent',
    external: true,
  },
];
