// Who this site is about, and its settings. Every text comes in each language of the site.
import type { Search, Site } from '../src/types.ts'

export const site: Site = {
  url: 'https://www.example.com', // the final address, without a slash at the end
  name: 'Noa Linden',
  job: { en: 'Product Engineer' },
  place: { en: 'Lisbon' },

  // Kept in two parts so the address is never in the page as plain text.
  email: { user: 'noa', host: 'example.com' },
  links: [
    { label: 'LinkedIn', note: 'in/example', href: 'https://www.linkedin.com/in/example' },
    { label: 'GitHub', note: 'example', href: 'https://github.com/example' },
  ],

  /** Goes with every message, to show which text was agreed to. Change it when the notice in privacy.ts changes. */
  noticeVersion: '2026-12-24',
  /** Counts visits with Simple Analytics. Its two addresses also have to be allowed in vercel.json, see README.md. */
  analytics: false,
  /** The last line of the page about the chat: "Made with bubblefolio". It is how others find the project. */
  credit: true,
}

/** For search engines, browser tabs and link previews. */
export const search: Search = {
  title: 'Noa Linden — Product Engineer',
  description: {
    en: 'Product engineer in Lisbon who likes small tools and clear words. Ask a question, or write and it goes straight to my phone.',
  },
  company: 'Kite & Kettle',
  country: 'PT',
}
