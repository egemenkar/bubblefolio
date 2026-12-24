// For visitors who type their question. The usual ways of asking come with the languages (src/languages/*.later.ts);
// here is what only fits this site. Loaded when someone starts to write, so its length costs the page nothing.
import type { Small, Ways } from '../src/types.ts'

/** Short answers without a button. The ones with a question of their own (`ask`) are on the list behind /. */
export const small: Small[] = [
  { id: 'name', answer: { en: 'Noa Linden.' } },
  {
    id: 'place',
    ask: { en: 'Where do you live?' },
    answer: { en: 'In Lisbon. I work from here and from trains.' },
  },
  {
    id: 'tools',
    ask: { en: 'Which technologies do you use?' },
    answer: { en: 'Mostly TypeScript, React and CSS. The whole list is on [my profile](#profile).' },
  },
]

/** More ways of asking, by the id of a topic in chat.ts or of a small answer above. In any language, separated by commas. */
export const ways: Ways = {
  about: `do you really exist, are you made up`,
  journey: `from print to code, why did you leave print, how did you learn to code, how did you become a developer`,
  projects: `quiet hours, what is quiet hours, spoke, what is spoke, margin notes, what is margin notes`,
  made: `how did you make this, how did you make this site, how did you build this site, who made this site, what is bubblefolio, bubblefolio,
    can i have a site like this, is this open source, which template is this`,
  tools: `do you know react, which programming languages do you know, what do you code in`,
}

/** Names that may stand next to a question without changing it. */
export const filler = 'noa linden'
