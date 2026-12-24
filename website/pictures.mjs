// Takes the pictures of the project page: node website/pictures.mjs, whenever the look has changed.
// card.png is for shared links, phone.webp for the page and preview.png for the README. The last two show www.egmn.dev,
// or any other site made with bubblefolio: node website/pictures.mjs http://localhost:4173/
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { wait, withPage } from '../scripts/chrome.mjs'

const here = import.meta.dirname
const [, , site = 'https://www.egmn.dev/'] = process.argv

await withPage(async ({ send, evaluate, size, screenshot }) => {
  await size(1200, 630)
  await send('Page.navigate', { url: `file://${join(here, 'card.html')}` })
  await wait(500)
  const mark = readFileSync(join(here, '..', 'content', 'mark.svg'), 'utf8')
  await evaluate(`document.querySelector('.name').insertAdjacentHTML('afterbegin', ${JSON.stringify(mark)}), document.fonts.ready.then(() => 1)`)
  await wait(200)
  writeFileSync(join(here, 'card.png'), await screenshot())

  // How it starts, and the answer to the fourth question: the projects. In English, whatever this computer speaks.
  const phones = []
  await send('Emulation.setUserAgentOverride', { userAgent: await evaluate('navigator.userAgent'), acceptLanguage: 'en-US' })
  await size(390, 780, 2)
  await send('Page.navigate', { url: site })
  await wait(5000)
  if (!await evaluate(`document.querySelectorAll('.choice').length > 3`)) throw new Error(`No chat with four questions at ${site}`)
  phones.push(await screenshot())
  await evaluate(`document.querySelectorAll('.choice')[3].click()`)
  await wait(5000)
  phones.push(await screenshot())

  const images = phones.map(png => `<img width="390" src="data:image/png;base64,${png.toString('base64')}">`).join('')
  await size(804, 780, 1.5)
  await send('Page.navigate', { url: 'about:blank' })
  await evaluate(`document.body.style.cssText = 'margin: 0; display: flex; justify-content: space-between; background: #29323f', document.body.innerHTML = ${JSON.stringify(images)}, Promise.all([...document.images].map(image => image.decode())).then(() => 1)`)
  writeFileSync(join(here, 'preview.png'), await screenshot())
  const phone = await evaluate(`(() => {
    const canvas = Object.assign(document.createElement('canvas'), { width: 780, height: 1560 })
    canvas.getContext('2d').drawImage(document.images[0], 0, 0, 780, 1560)
    return canvas.toDataURL('image/webp', 0.9).split(',')[1]
  })()`)
  writeFileSync(join(here, 'phone.webp'), Buffer.from(phone, 'base64'))
})
console.log('Wrote card.png, phone.webp and preview.png to website/')
