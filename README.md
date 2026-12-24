# bubblefolio

A portfolio that feels like a chat. Visitors pick a question or type one, you have written the answers in advance, and a message they leave lands in your Telegram.

**[Try it live on egmn.dev](https://www.egmn.dev/)**

<img src="website/preview.png" width="640" alt="egmn.dev on a phone, twice: Egemen says hi and offers a few questions, then answers one of them with a list of projects">

- **Quick.** Every page is a single HTML file with its styles and script inside, less than 15 kB on the wire. No framework.
- **No AI in the chat.** It recognises common ways of asking, typing errors included, and answers with your words. Anything else it does not know, and says so.
- **Messages with an address.** Visitors leave their email, tick a consent box, and you get a Telegram message you can reply to. Nothing is stored on a server.
- **Several languages.** English and Turkish are ready, others are two files.
- **Made for agents.** Everything personal is in one folder, the types and tests say what is missing, and [AGENTS.md](AGENTS.md) explains the rest.

## Get your own

### With a coding agent

Give Claude Code, Codex, Cursor or another agent your CV and this:

```text
Set up https://github.com/egemenkar/bubblefolio as my portfolio. Read AGENTS.md first and follow "Set it up for someone". My CV is attached.
```

It creates a copy, fills in your content, asks about what your CV does not say, and runs the checks. You read the texts, connect Telegram and put it online.

### By hand

1. Press **Use this template** at the top of this page (not Fork: a copy starts with a clean history that is yours).
2. `npm install`, then `npm run dev` and open http://localhost:5173.
3. Replace the sample person in [`content/`](content), file by file:

   | File | What is in it |
   | --- | --- |
   | `site.ts` | name, address of the site, email, links, settings |
   | `chat.ts` | the first messages, the questions and the answers |
   | `profile.ts` | the page behind your picture: about, jobs, education, CV |
   | `questions.ts` | short extra answers, and more ways of asking |
   | `privacy.ts` | the privacy notice: a starting point you have to adapt |
   | `languages.ts`, `languages-later.ts` | the languages of the site |
   | `photo.png`, `photo.ts`, `mark.svg` | your picture and the icon of the site |

4. Set your language and time zone for the messages you receive: `NOTE` in [`api/message.ts`](api/message.ts).
5. `npm run build && npm run images && npm run build` draws the avatar, the icons and the picture for shared links from your content. It needs Chrome; set `CHROME_PATH` if it is not where macOS puts it.
6. `npm test` checks everything, `npm run ready` lists what is still from the template.

## Messages to Telegram

Until this is set up, visitors see "Not delivered" with a link to send an email instead.

1. In Telegram, open [@BotFather](https://t.me/BotFather), send `/newbot` and copy the token.
2. `cp .env.example .env.local` and fill in `TELEGRAM_BOT_TOKEN`. That file is never committed. Treat the token like a password: do not paste it into a chat with an agent.
3. Send your new bot any message, run `npm run telegram`, and put the number it prints in `TELEGRAM_CHAT_ID`.
4. Run `npm run telegram` again: a test message should arrive.

## Put it online

It is made for [Vercel](https://vercel.com): import your repository, add the two variables under Settings, Environment Variables (sensitive, Production only), and deploy. Then put the final address into `url` in `content/site.ts`.

The pages themselves are plain files in `dist/` and run anywhere. `api/message.ts` is a function that takes a `Request` and returns a `Response`; on another host it needs to be reachable at `/api/message`, and the headers from `vercel.json` have to be sent.

## Going further

**Another language.** Copy `src/languages/en.ts` and `en.later.ts`, translate them, and add them to the two lists in `content/`. `npm run build` then names every text that is missing. Each language adds about 3 kB to the page. If it is a good translation, please [send it in](CONTRIBUTING.md).

**Another service than Telegram.** Change the two functions at the top of [`api/message.ts`](api/message.ts), and the privacy notice.

**Counting visits.** Set `analytics` to `true` in `content/site.ts` for [Simple Analytics](https://www.simpleanalytics.com), allow `https://scripts.simpleanalyticscdn.com` (`script-src`) and `https://queue.simpleanalyticscdn.com` (`img-src`, `connect-src`) in `vercel.json`, and say so in the privacy notice. A test reminds you of all three.

**The background.** `public/images/doodles.svg` is a tile of small drawings. Swap some for things that are yours.

**Rules of your own.** A `content/anything.test.mjs` runs with `npm test`: words you never want to use, dates that must match your CV.

## Getting updates

Do this once, right after creating your copy, while both are still the same:

```bash
git remote add upstream https://github.com/egemenkar/bubblefolio.git
git fetch upstream
git merge upstream/main --allow-unrelated-histories
```

From then on, `git fetch upstream && git merge upstream/main` brings in what is new. If a file in `content/`, `public/` or this README conflicts, keep yours. If git complains about a file you have deleted, such as `website/index.html`, delete it again with `git rm`.

## What keeps spam out

No captcha, but: a signed ticket that is 3 seconds to 3 hours old, a check that mail can arrive at the address, a hidden field, an origin check, 5 messages per sender and 30 from everybody in 10 minutes. The limits are kept in memory, so they hold per running instance. For one that counts everywhere, add a rate limit in the Vercel dashboard (Firewall, new rule: path equals `/api/message`, by IP address, 20 requests in 10 minutes).

The security headers are in `vercel.json`; `npm run preview` sends them too. The rule for the script of each page is calculated by `scripts/prerender.mjs` with every build.

## Privacy

The sample notice describes what the code does, in the terms of the GDPR. It is not legal advice. If you put a site online with it, you are the one responsible: read it, adapt it to the law that applies to you, and change `noticeVersion` when you change the text.

## Contributing

Ideas, bug reports and translations are welcome, see [CONTRIBUTING.md](CONTRIBUTING.md). If you use bubblefolio, a star helps others find it.

## License

[MIT](LICENSE). Use it for anything, just keep the license file in the code. The line "Made with bubblefolio" at the bottom of the page about the chat can be switched off (`credit` in `content/site.ts`), but it would be kind to leave it on.

The typeface is [Geist](https://github.com/vercel/geist-font), under the SIL Open Font License (`public/fonts`).
