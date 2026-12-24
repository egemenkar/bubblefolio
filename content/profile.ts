// The profile, opened from the picture and name above the chat.
import type { Profile } from '../src/types.ts'

export const profile: Profile = {
  about: [
    { en: 'I build small web products and stay with them after the launch. My background is in print, so I start with the text and end with the pixels.' },
    { en: 'At Kite & Kettle I look after the frontend and the design system of a booking tool for small museums. I like teams where the person who writes the code also answers the phone now and then.' },
  ],
  jobs: [
    {
      company: 'Kite & Kettle',
      place: { en: 'Lisbon' },
      roles: [
        { title: 'Product Engineer', from: '2023-03', what: { en: 'Frontend, design system and conversations with the people who use it.' } },
      ],
    },
    {
      company: 'Paper Harbour',
      place: { en: 'Porto' },
      roles: [
        { title: 'Senior Frontend Developer', from: '2021-06', to: '2023-02', what: { en: 'Led the move from templates to components.' } },
        { title: 'Frontend Developer', from: '2019-02', to: '2021-05', what: { en: 'Reader accounts and the newsletter editor.' } },
      ],
    },
    {
      company: 'City Magazine',
      roles: [
        { title: 'Layout Designer', from: '2014', to: '2019', what: { en: 'Sixty issues, and the website nobody else wanted to touch.' } },
      ],
    },
  ],
  schools: [
    { name: 'Example School of Design', degree: 'Graphic design, B.A.', year: '2013' },
  ],
  tools: 'TypeScript, React, CSS, Node.js, PostgreSQL, Playwright, Figma',
  // A file in public/ and a few words about it:
  // cv: { file: '/cv.pdf', about: { en: 'PDF, 90 KB' } },
}
