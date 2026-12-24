// The conversation: what the page says first, and the questions with their answers.
// Links inside a text are written as [label](https://address), a link to the profile as [label](#profile).
import type { Text, Topic, Wording } from '../src/types.ts'
import { site } from './site.ts'

export const hello: Text = { en: 'Hi 👋' }
export const intro: Text[] = [
  { en: 'I’m Noa, a product engineer in Lisbon. Well, almost: I’m the sample person of this template and don’t exist.' },
  { en: 'Pick a question or type one, the answers are ready. Leave a message and it goes straight to my phone.' },
]

/** In the order they are offered, four at a time. An answer is a list of bubbles: a text, a list or dated steps. */
export const topics: Topic[] = [
  {
    id: 'about',
    ask: { en: 'Who are you?' },
    answer: [
      { en: 'I build small web products, from the first sketch to the last bug. I started out in print design, which explains my opinions on spacing.' },
      { en: 'Away from the screen I restore old bicycles. Two of them even ride.' },
    ],
  },
  {
    id: 'work',
    ask: { en: 'What do you do?' },
    answer: [
      { en: 'I’m a product engineer at Kite & Kettle, a studio of nine that is just as made up as I am. We build booking tools for small museums.' },
      { en: 'I look after the frontend and the design system, and I talk to the people at the ticket desk. That last part changes the product most.' },
    ],
  },
  {
    id: 'journey',
    ask: { en: 'How did you get from print to code?' },
    answer: [
      { en: 'One broken newsletter at a time:' },
      {
        steps: [
          { when: '2013', what: { en: 'Degree in graphic design' } },
          { when: '2014', what: { en: 'Layout for a city magazine' } },
          { when: '2017', what: { en: 'First website, held together by floats' } },
          { when: '2019', what: { en: 'Frontend Developer, Paper Harbour' } },
          { when: '2023', what: { en: 'Product Engineer, Kite & Kettle' } },
        ],
      },
    ],
  },
  {
    id: 'projects',
    ask: { en: 'What have you built?' },
    answer: [
      { en: 'A few small things that are still running:' },
      {
        rows: [
          { label: 'Quiet Hours', note: { en: 'Shows when a museum is least crowded' }, href: 'https://example.com/' },
          { label: 'Spoke', note: { en: 'Works out bicycle spoke lengths' }, href: 'https://example.com/' },
          { label: 'Margin Notes', note: { en: 'Open source, comments for long texts' }, href: 'https://example.com/' },
        ],
      },
    ],
  },
  {
    id: 'made', // a name of your own: its ways of asking are in questions.ts
    ask: { en: 'How was this site made?' },
    answer: [
      { en: 'With [bubblefolio](https://egemenkar.github.io/bubblefolio/), an open source template. There is no AI in this chat, every answer was written in advance.' },
      { en: 'You can have one, too: give the repository and your CV to a coding agent and ask it to set the site up.' },
    ],
  },
  {
    id: 'links',
    ask: { en: 'Where else can I find you?' },
    answer: [
      { en: 'Here:' },
      { rows: site.links },
    ],
  },
]

/** Texts of the interface that should sound different here. All of them are in src/languages/. */
export const wording: Wording = {
  message: { en: 'Message Noa' },
}
