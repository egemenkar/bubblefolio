// The privacy notice, served as its own page. A starting point, not legal advice: whoever runs the site has to read it,
// adapt it to the law that applies to them and answer for it.
// It describes what api/message.ts really does: change both together, and noticeVersion in site.ts.
import type { Notice, Summary } from '../src/types.ts'
import { site } from './site.ts'

const mailbox = `${site.email.user} [at] ${site.email.host}`

/** What it comes down to, on a page of its own. Four points, one for each icon in src/documents.ts. */
export const summary: Summary = {
  en: {
    title: 'The chat stays with you, your message comes to me',
    points: [
      'The chat stays in your own browser. It is not sent to me.',
      'If you send a message, it reaches me through Telegram, together with your email address.',
      'I do not use cookies.',
      'You can delete the chat at any time, at the bottom of my profile page.',
    ],
    more: 'Privacy notice',
  },
}

export const privacy: Notice = {
  en: {
    title: 'Privacy notice',
    date: `Version: ${site.noticeVersion}`,
    sections: [
      ['Who collects it?', `This is my personal site. The person responsible for your data is me, ${site.name}. You can reach me at ${mailbox}.`],
      ['Which data, and why?', 'When you write to me I receive your message and your email address, for one purpose: to reply. The date of your consent, the version of this notice and the language of the page arrive with the message. The server looks up whether the domain of your address accepts mail, so that it can tell you about a typing mistake. To keep spam out, your IP address stays in the server’s temporary memory for a short time; I do not save it. Vercel, which hosts the site, may also process it in its own technical logs.'],
      ['What do you agree to when you tick the box?', 'You give explicit consent to three things: your message and email address being processed so that I can reply, their transfer abroad through Telegram, and the chat being kept in your own browser for 30 days. You do not have to agree; if you do not, your message is not sent and nothing reaches me.'],
      ['On what legal basis?', 'Your message and address are processed on the basis of your consent (GDPR, art. 6(1)(a)), the short use of your IP address on my legitimate interest in protecting the site from abuse (art. 6(1)(f)).'],
      ['Who receives it?', 'Your message reaches me through Telegram, and the site runs on Vercel. Both may process data outside your country, where it may be less protected than at home; the transfer of your message is based on your explicit consent (art. 49(1)(a)). I share it with nobody else. This site keeps no copy of your message.'],
      ['How long is it kept?', 'Your message stays in my Telegram chat until our conversation is finished, then I delete it. If you do not want to use Telegram at all, leave the box unticked and send me an email at the address above.'],
      ['Your rights', `You can ask which data I have about you, have it corrected or deleted, receive a copy, object to its use and withdraw your consent at any time. Writing to ${mailbox} is enough. You can also complain to the data protection authority of your country.`],
      ['What is stored in your browser?', 'I do not use cookies. The chat stays in your own browser, so that it is still there when you come back from this page, and is deleted when you close the tab. If you give your consent and send a message, the chat and the email address you entered are kept for 30 days after your last visit; an expired copy is deleted the next time you open the site. This copy is not sent to me. You can delete it at any time with the “Clear chat” button at the bottom of my profile page; that does not delete messages that already reached me. If the site has several languages and you switch yourself, that choice is kept in your browser, too, without an end date; it goes when you delete the site data in your browser.'],
    ],
  },
}
