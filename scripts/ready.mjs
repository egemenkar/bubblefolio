// Lists what still stands between this copy and a site of your own: `npm run ready`.
// It only looks for what the template came with. Whether the texts are true is for you to check.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { photo } from '../content/photo.ts'
import { site } from '../content/site.ts'

const open = []
const check = (done, what) => done || open.push(what)
const read = file => readFileSync(new URL(`../${file}`, import.meta.url))
const fingerprint = file => createHash('sha256').update(read(file)).digest('hex').slice(0, 16)

for (const name of readdirSync(new URL('../content', import.meta.url)).filter(file => file.endsWith('.ts'))) {
  const left = [...new Set(read(`content/${name}`).toString().match(/\bNoa\b|Linden|Kite & Kettle|Paper Harbour|City Magazine|Quiet Hours|Margin Notes|example\.com|in\/example|github\.com\/example/gi))]
  check(!left.length, `content/${name} still has the sample person in it: ${left.join(', ')}`)
}
check(!site.url.includes('example.com'), 'content/site.ts: url has to be the final address of the site')
check(!photo.file || fingerprint(`content/${photo.file}`) !== '9cf81ba0996a2d75', 'content/photo.png is the drawing of the sample person')
check(fingerprint('content/mark.svg') !== '7d255f64fc64c3e0' && !read('content/mark.svg').includes('<title>bubblefolio'), 'content/mark.svg, the icon in the browser tab, is still the one of the template')
check(fingerprint('public/images/avatar.webp') !== '76d71c71a9626687', 'the pictures are still the old ones: npm run build && npm run images && npm run build')

check(!/^const NOTE = .*'UTC'/m.test(read('api/message.ts')), 'api/message.ts: NOTE still has the time zone of the template (and perhaps its language)')

const env = new URL('../.env.local', import.meta.url)
const set = existsSync(env) ? readFileSync(env, 'utf8') : ''
// Says only whether there is a value, never which.
for (const name of ['TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID']) {
  check(new RegExp(`^${name}=\\S`, 'm').test(set), `${name} is not set in .env.local, so messages arrive nowhere yet (the owner does this, see README.md)`)
}

if (open.length) console.log(`Still to do:\n${open.map(what => `- ${what}`).join('\n')}`)
else console.log('Nothing of the template is left.')
if (!photo.file) console.log('There is no photo, so the pictures show the initials.')
console.log(`
Only you can check these:
- Is every date, title and name in content/ true?
- Does the privacy notice in content/privacy.ts fit you and the law that applies to you?`)
process.exitCode = open.length ? 1 : 0
