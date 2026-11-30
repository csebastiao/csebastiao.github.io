// src/config.ts — single entry point for site settings. Everything site-specific lives here; never hardcode in components.
export const site = {
  name: 'Clément Sebastiao webpage',
  description: 'My little part of the Internet.',
  url: 'https://csebastiao.github.io',
  locale: 'en', // BCP 47, e.g. 'en', 'ko'
  author: 'Clément Sebastiao', // Fictional demo author. Replace with your name
  // The README line on the home page, above the table of notes. One or two sentences.
  lede: 'I am Clément Sebastiao, welcome to my webpage! On this website you can find more about me, my publications, and my ramblings.',
} as const;

// The header links, in order. Lowercase labels: the header prints them as paths, `/notes`.
export const nav = {
  header: [
    { label: 'notes', href: '/notes' },
    { label: 'publications', href: '/publications'},
    { label: 'about', href: '/about' },
  ],
} as const;

export const seo = {
  titleTemplate: `%s · ${site.name}`,
  twitterHandle: '',
  jsonLd: { type: 'Person' as 'Person' | 'Organization', name: site.author },
};

export const monoline = {
  // The source gutter: Markdown markers beside headings, quotes, lists, code and footnotes.
  // false hides them (the markup keeps its data-md attributes).
  gutter: true,
  homeCount: 3, // rows in the home table; the rest are on /notes
};

export const features = {
  darkMode: true,
};

// Every word the theme prints, in one place: translate these along with site.locale.
// Dates stay YYYY-MM-DD in every language.
const n = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
export const ui = {
  skipToContent: 'Skip to content',
  notes: 'notes', // the /notes heading and the first part of every path line
  table: { date: 'date', note: 'note', tag: 'tag' },
  recentNotes: 'Recent notes', // read out before the home table
  allNotes: 'All notes', // read out before the /notes table
  allNotesLink: 'all notes →',
  allCount: (count: number) => `all ${count} notes →`,
  notesDescription: (count: number) => `All ${count} notes, newest first.`,
  nothingYet: 'Nothing here yet.',
  meta: {
    minutes: (count: number) => `${count} min`,
    words: (count: number) => n(count, 'word', 'words'),
    updated: (date: string) => `updated ${date}`,
  },
  older: 'older',
  newer: 'newer',
  olderNewer: 'Older and newer notes',
  notFound: 'Page not found!',
  recent: 'recent',
  rss: 'rss',
  theme: { label: 'theme', system: 'system', light: 'light', dark: 'dark', name: 'Color theme' },
};
