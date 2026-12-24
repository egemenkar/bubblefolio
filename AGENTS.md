# bubblefolio, for coding agents

A portfolio site in the form of a chat. Visitors pick or type a question, the answers are written in advance, and messages go to the owner's Telegram. Vite, plain TypeScript and CSS, no framework, no runtime dependencies.

Two kinds of work happen here: setting the site up for a person (below), and improving the project itself ([CONTRIBUTING.md](https://github.com/egemenkar/bubblefolio/blob/main/CONTRIBUTING.md)).

## Where things are

- `content/`: everything about the person. In a personal copy, nearly all changes belong here.
- `src/languages/`: the texts of the interface, per language. `xx.ts` is part of the page, `xx.later.ts` is loaded when someone types or used during the build.
- `src/`: the engine. `chat.ts` runs the conversation, `questions.ts` recognises typed questions, `documents.ts` builds the profile and the notice, `render.ts` turns content into HTML, `config.ts` derives addresses and texts from `content/`. `types.ts` describes everything in `content/`.
- `api/message.ts`: takes a message and passes it on. Works on its own, imports nothing.
- `scripts/`: finished pages (`prerender.mjs`), images, Telegram setup, `ready.mjs`.
- `website/`: the project's own page on GitHub Pages. A personal copy does not need it.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173, answers /api/message too
npm run build      # type check, then finished pages in dist/
npm test           # needs a build first: it checks dist/ as well
npm run lint
npm run images     # avatar, icons, picture for shared links; needs a build and Chrome (CHROME_PATH)
npm run ready      # lists what is still from the template
```

Before you say something is done: `npm run build && npm test && npm run lint`.

## Set it up for someone

Work through this in order. The result is a site that says only true things about its owner.

### 1. Make a copy

If you are already in the owner's own copy, skip this. Otherwise ask where it should live and whether the repository should be private, then:

```bash
gh repo create NAME --template egemenkar/bubblefolio --private --clone
cd NAME && npm install
git remote add upstream https://github.com/egemenkar/bubblefolio.git
git fetch upstream && git merge upstream/main --allow-unrelated-histories   # now, while nothing differs
```

Do not fork: commits in a fork do not count as the owner's, and it carries the whole history. Without `gh`, clone the repository, delete `.git` and run `git init`.

Then remove what only the project itself needs: `website/`, `CONTRIBUTING.md`, `SECURITY.md`, `.github/ISSUE_TEMPLATE/`, `.github/workflows/pages.yml` and the script `website` in `package.json`. Keep `LICENSE`, this file and `.github/workflows/ci.yml`, which runs the tests with every push.

In `README.md`, replace everything above "Messages to Telegram" with a few lines about this site, and remove "Contributing". The rest explains how the code works, and this guide points to it.

### 2. Find out who it is about

Read what you were given (CV, LinkedIn export, an old site). Then ask for everything that is missing in **one** message, for example:

- the address the site will have (you can continue with a placeholder)
- the languages, and which one comes first; where a language has a formal and an informal way to address people (Sie or du, vous or tu, siz or sen), which one
- the email address for the site, and which links to show
- a photo, if they want one
- what the first messages and answers should sound like, and what must **not** be on the site

### 3. Write the content

Go through `content/` in this order: `site.ts`, the two language lists, `chat.ts`, `profile.ts`, `questions.ts`, `privacy.ts`, `photo.ts`, `mark.svg`. Replace every text of the sample person; do not leave a sentence because it would fit.

**Rules for what you write**

- **Invent nothing.** No date, title, number, project, hobby or opinion that is not in the material or came from the owner. If something is unclear, ask or leave it out. A short site is fine.
- Leave out phone number, street address, date of birth, health, family names and what the owner's clients or employer would consider confidential, even if it is in the CV. Ask before publishing the CV file itself: it usually has some of these in it.
- First person, in the owner's voice, the way one writes to a stranger who asked politely. No advertising words, no lists of adjectives.
- Bubbles are short: at most 3 per answer and 260 letters each, better half of that. Tests check it.
- Good questions sound like a visitor (`What do you do?`), not like a menu (`Experience`). Four to six topics are enough.
- Use the usual topic names where they fit (`about`, `work`, `journey`, `projects`, `next`, `links`): for those, the languages already know many ways of asking. For a topic of your own, list some in `ways` in `questions.ts`, and for the usual ones add what is special here (names of projects, of the company).
- Leave out topics that would be empty. If there is nothing to show, there is no `projects`.
- In several languages, write each one anew instead of translating word for word.
- English and Turkish are ready. For any other language, first add its two files ([README](README.md#going-further)); keep to one way of addressing people in all texts.
- Links in texts: `[label](https://…)`, to the profile `[label](#profile)`.

**Settings outside `content/`**: `NOTE` in `api/message.ts` (language and time zone of the messages the owner receives). In `vercel.json` nothing changes unless visits are counted.

**Privacy notice**: it has to describe what the site really does and fit the law where the owner lives. Adapt it, set `noticeVersion` to today, and tell the owner that it is a draft they have to check. It is not legal advice, and you do not decide that it is sufficient.

Some countries ask for more, for example an *Impressum* with a postal address in Germany and Austria. Tell the owner if this may apply to them. It can be another section in `privacy.ts`; the address goes online only if the owner says so.

### 4. Pictures

Put the photo into `content/`, name it in `photo.ts` and pick the square around the face. If there is none, set `file: ''` there: the pictures then show the initials. Never use somebody else's face or a generated one. `mark.svg` is the icon in the browser tab: 32 by 32, simple enough to be recognised at 16. On phones the colour of its first shape fills the whole square. If you like, change some of the drawings in `public/images/doodles.svg`. Then:

```bash
npm run build && npm run images && npm run build
```

Look at the result in a browser, on a narrow window too: the first messages, two or three answers, the profile, `/about-this-chat/`, and what happens when you type a question.

### 5. Check

```bash
npm run build && npm test && npm run lint && npm run ready
```

`ready` may only list the two Telegram variables at this point (it ends with an error as long as it lists anything). If a test fails, fix the content, not the test.

### 6. Hand over

Show the owner, in one overview:

- every fact on the site and where it comes from
- what you left out on purpose and what you still need to know
- that the privacy notice is a draft

Then the two steps that are theirs:

- **Telegram** ([README](README.md#messages-to-telegram)). The owner creates the bot and puts the token into `.env.local` themselves. Never ask for the token in the chat, never print or read out `.env.local`, never commit it. You may run `npm run telegram` for them.
- **Going online** ([README](README.md#put-it-online)). Creating accounts, publishing the repository and deploying happen only when the owner says so.

## Things that are easy to get wrong

- Every text needs every language of the site. The type checker finds what is missing.
- `src/questions.ts` must not import anything the page itself is made of, except types and `menu.ts`; the build stops if it does. The same goes for code shared by `chat.ts` and `page.ts`.
- The page has a size limit in the tests. Long lists of ways of asking belong into `questions.ts` or `*.later.ts`; they cost the page nothing.
- A script or picture from another domain is blocked until it is allowed in `vercel.json`, and scripts also in `scripts/prerender.mjs`.
- `npm run dev` and `npm run preview` really send messages once `.env.local` is filled in.
- When `api/message.ts` handles data differently, the privacy notice has to change with it.
