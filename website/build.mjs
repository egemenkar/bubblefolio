// Puts the project page together in website/dist/: `npm run website`.
import { cpSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const out = join(root, 'website', 'dist')

rmSync(out, { recursive: true, force: true })
for (const name of ['index.html', 'phone.webp', 'card.png']) cpSync(join(root, 'website', name), join(out, name))
for (const name of ['favicon.svg', 'favicon-32x32.png', 'apple-touch-icon.png', 'fonts', 'images/doodles.svg']) cpSync(join(root, 'public', name), join(out, name), { recursive: true })
console.log('Wrote the project page to website/dist/')
