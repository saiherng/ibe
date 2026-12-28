import { getPayload } from 'payload'
import config from '../payload.config'
import { destinations } from './schools'

/** Fills an empty database with the content of the original page. Does nothing if content exists. */
const payload = await getPayload({ config })

const options = (text: string) => text.split('|').map((value) => ({ label: value, value }))
const richText = (...paragraphs: string[]) => ({
  root: {
    type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const,
    children: paragraphs.map((text) => ({
      type: 'paragraph', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const, textFormat: 0,
      children: [{ type: 'text', text, detail: 0, format: 0, mode: 'normal', style: '', version: 1 }],
    })),
  },
})

if ((await payload.count({ collection: 'destinations' })).totalDocs) {
  payload.logger.info('Content already exists, nothing seeded.')
  process.exit(0)
}

for (const [name, intro, , collections] of destinations) {
  const destination = await payload.create({
    collection: 'destinations',
    data: { name, intro, nameInSentence: name === 'UK' || name === 'USA' ? `the ${name}` : undefined, mapKey: name as 'UK' },
  })
  const ids = new Map<string, number>()
  for (const [title, description, schools] of collections) {
    for (const school of schools) {
      if (!ids.has(school)) {
        ids.set(school, (await payload.create({ collection: 'schools', data: { name: school, destination: destination.id } })).id)
      }
    }
    await payload.create({
      collection: 'school-collections',
      data: { title, description, destination: destination.id, schools: schools.map((s) => ids.get(s)!) },
    })
  }
}

const services: [string, string, string[]?][] = [
  ['Country and major', 'We start with you: your interests, strengths, career plans and the kind of place you want to live. Then we compare courses, study environments, job prospects, culture and student support.'],
  ['University application', 'Requirements change from country to country. We guide you through each one, whether you are applying to several universities or aiming for medical school.', ['Choosing the right references', 'Organizing academic transcripts', 'Completing forms accurately and on time']],
  ['Scholarship essay', 'Help with personal statements, statements of purpose and college essays that show who you are.', ['Advice on structure', 'Feedback on your drafts', 'Support shaping a statement people remember']],
  ['Visa guidance', 'We walk you through the student visa process and what the immigration authorities ask for.', ['Gathering your documents', 'Filling out the application', 'Explaining specific rules and requirements', 'Preparing for the visa interview']],
  ['Student accommodation', 'Find a home that is comfortable, convenient and within budget.', ['On-campus, off-campus and shared options compared', 'Rental steps, leases and budgeting explained', 'Advice on neighborhoods, amenities and safety']],
  ['Airport pick-up and car service', 'Landing somewhere new with heavy bags is hard enough. We arrange a reliable ride from the airport to your accommodation.'],
  ['Pre-departure', 'Coming soon. Until then, ask your counselor what to prepare before you fly.'],
]
for (const [title, description, points = []] of services) {
  await payload.create({ collection: 'services', data: { title, description, points: points.map((text) => ({ text })) } })
}

for (const [name, course, school] of [
  ['Ye Wint', 'Computer Programming', 'Seneca College, Canada'],
  ['May Thet Nwe', 'Business Studies with Accounting and Finance', 'Seneca College, Canada'],
  ['Chaw Kay Khine', 'MSc International Business Management', 'Kingston University London, UK'],
  ['Myat Bhone Ko', 'A-Levels', 'CATS College Canterbury, UK'],
]) await payload.create({ collection: 'students', data: { name, course, school } })

await payload.create({ collection: 'offices', data: { city: 'Yangon', address: '1507, 9th Floor, Office Tower 1, Times City, Yangon, Myanmar', phones: [{ number: '09 786 365752', dial: '+959786365752' }] } })
await payload.create({ collection: 'offices', data: { city: 'Bangkok', address: '7th Floor, Wannasorn Building, No. 35, Phayathai Road, Ratchathewi, Bangkok 10400', phones: [{ number: '066 115 1303', dial: '+66661151303' }, { number: '063 720 0075', dial: '+66637200075' }], note: 'Viber +959 786 365752' } })
await payload.create({ collection: 'offices', data: { city: 'Singapore', address: 'The Jovell, 27 Flora Drive #07-53, Singapore 506764', phones: [{ number: '+65 9067 0049', dial: '+6590670049' }] } })

const half = { width: 50, required: true }
const form = await payload.create({
  collection: 'forms',
  data: {
    title: 'Free counseling session',
    slug: 'free-counseling',
    submitButtonLabel: 'Request my session',
    confirmationType: 'message',
    confirmationMessage: richText('Thank you. We have your request, and a counselor will contact you to confirm the time.'),
    fields: [
      { blockType: 'text', name: 'name', label: 'Full name', ...half },
      { blockType: 'phone', name: 'phone', label: 'Phone number', ...half },
      { blockType: 'email', name: 'email', label: 'Email address', ...half },
      { blockType: 'text', name: 'city', label: 'Where do you live?', ...half },
      { blockType: 'select', name: 'education', label: 'Education background', options: options('IGCSE|GED|OSSD|A-Levels|IB|American High School|Other'), ...half },
      { blockType: 'select', name: 'english-test', label: 'English test', options: options('IELTS|TOEFL|Duolingo|Pearson|Other'), ...half },
      { blockType: 'select', name: 'subject', label: 'Subject', options: options('Medicine|Computer Science|Business Management|Marketing|Accounting & Finance|Engineering'), ...half },
      { blockType: 'destination', name: 'destination', label: 'Destination', ...half },
      { blockType: 'date', name: 'date', label: 'Date', futureOnly: true, ...half },
      { blockType: 'time', name: 'time', label: 'Time', ...half },
    ],
    emails: [{ emailTo: 'info@ibe-edu.com', replyTo: '{{email}}', subject: 'Counseling request from {{name}}', message: richText('A new counseling request came in through the website.', '{{*:table}}') }],
  },
})

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    welcome: 'Welcome to IBE Education',
    phones: [{ number: '+959 786 365752', dial: '+959786365752' }, { number: '+959 786 029908', dial: '+959786029908' }],
    email: 'info@ibe-edu.com',
    links: [
      { label: 'Facebook', url: 'https://www.facebook.com/IntelBridgeEducation' },
      { label: 'Telegram', url: 'https://t.me/intelbridgeeducation' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/company/intel-bridge-education/' },
    ],
  },
})

await payload.updateGlobal({
  slug: 'homepage',
  data: {
    hero: {
      heading: 'Your bridge to a world of opportunities',
      intro: 'We help students from Myanmar choose a university, win a place, get the visa and settle in. One team, from first chat to arrival.',
      stats: [
        { value: 50000, label: 'hours of consultation given' },
        { value: 1500, label: 'universities that have made our students offers' },
        { value: 11, label: 'countries where our students are now' },
        { value: 8, label: 'years of experience, since 2018' },
      ],
    },
    schools: {
      mapHeading: 'Where IBE can take you',
      mapText: 'With offices in Yangon, Bangkok and Singapore, we connect students in Myanmar with schools around the world.',
      heading: 'Nine countries, and the schools we work with in each',
    },
    services: {
      heading: 'Every step across, handled by one team',
      text: 'Picking a course and a country can feel like too much at once. Your counselor takes it in order, and stays with you to the end.',
    },
    quote: { text: 'I would highly recommend IBE without a doubt.', name: 'Ye Wint', detail: 'Computer Programming, Seneca College' },
    about: {
      heading: 'Counselors from international schools',
      lead: 'Intel-Bridge Education has advised students in Myanmar since 2018. Our counselors are graduates of international schools, and they work with students heading to universities around the world.',
      mission: 'A complete one-stop service, from choosing a university to the visa and a place to live, so that studying abroad is simpler and students do well once they arrive.',
      vision: 'To be the education advisory company that students trust most, opening the way to global opportunities through quality international education.',
      values: [
        ['Integrity', 'Honest, accurate information for students and parents.'],
        ['Excellence', 'The best guidance we can give, for every student.'],
        ['Students first', 'Your needs and hopes decide which university fits.'],
        ['Trust', 'Open, reliable and accountable to families and partners.'],
        ['Diversity', 'Students from every background are welcome here.'],
        ['Always improving', 'We keep up with education trends and changing needs.'],
        ['Teamwork', 'We share what we know to get better results.'],
        ['Innovation', 'New ideas are encouraged, then put to work.'],
        ['Professional growth', 'Our staff keep learning so that their advice stays sharp.'],
        ['Leadership', 'We train people who can guide others well.'],
      ].map(([title, text]) => ({ title, text })),
    },
    events: {
      heading: 'Study in your dream destination',
      text: 'Get expert guidance from our team on where to study and how to get there.',
      url: 'https://ibe-edu.com/events/',
    },
    booking: {
      heading: 'Your first counseling session is free',
      text: 'Tell us where you are now and where you would like to go. Choose a time that suits you.',
      form: form.id,
    },
  },
})

payload.logger.info('Seeded the original page content.')
process.exit(0)
