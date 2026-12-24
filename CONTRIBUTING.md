# Contributing

Thank you for looking. Small, focused changes are the easiest to take in. For anything larger, please open an issue first, so nobody works on something that does not fit.

## What the project wants to be

- **Small.** The page arrives almost in one go. No runtime dependencies, no framework, and new features should cost the page little or be loaded later.
- **Honest.** The chat never pretends to be an AI or a person at the keyboard. The notes about privacy describe what the code really does.
- **Easy to make one's own.** Whatever differs from person to person belongs into `content/`; nobody should have to edit `src/`.

## Ideas that would be welcome

- a light theme that follows the system
- more languages (`src/languages/`)
- messages to Discord, Slack or by email, next to Telegram
- pages that carry one language instead of all of them
- the setup on other hosts: Netlify, Cloudflare
- a question that can be linked to, like `/#projects`

## How to

```bash
npm install
npm run dev
npm run build && npm test && npm run lint   # what the checks on GitHub run, too
npm run website                             # the project page, in website/dist/
```

- The sample person Noa Linden is made up and stays that way. Please keep real people out of the examples.
- A new behaviour comes with a test. A new text comes in every language that is already there; if you do not speak one, say so in the pull request.
- Look at it on a phone, with the keyboard open. Most of the tricky code is about that.
- Written with an agent? Fine. Please read and try it yourself before you send it, and say in a sentence what you checked.

**A new language**: copy `en.ts` and `en.later.ts`, keep the keys, and write it the way people there really chat. The lists of questions (`ways`) should be collected, not translated: think of how someone would type it in a hurry.
