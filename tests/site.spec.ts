import { type APIRequestContext, expect, type Page, test } from '@playwright/test'

const admin = { email: 'admin@example.com', password: 'test-password-1' }
let headers: { Authorization: string }
const problems: string[] = []

const api = async (request: APIRequestContext, path: string) => (await request.get(`/api/${path}`, { headers })).json()
const tomorrow = () => new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10)

async function fillBooking(page: Page) {
  await page.getByLabel('Full name').fill('Test Student')
  await page.getByLabel('Phone number').fill('+959 555 0100')
  await page.getByLabel('Email address').fill('student@example.com')
  await page.getByLabel('Where do you live?').fill('Yangon')
  await page.getByLabel('Education background').selectOption('IGCSE')
  await page.getByLabel('English test').selectOption('IELTS')
  await page.getByLabel('Subject').selectOption('Accounting & Finance')
  await page.getByLabel('Date').fill(tomorrow())
  await page.getByLabel('Time').fill('10:30')
}

test.beforeAll(async ({ request }) => {
  await request.post('/api/users/first-register', { data: admin })
  const { token } = await (await request.post('/api/users/login', { data: admin })).json()
  headers = { Authorization: `JWT ${token}` }
})
test.beforeEach(({ page }) => {
  page.on('pageerror', (e) => problems.push(e.message))
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && problems.push(m.text()))
})
test.afterEach(() => expect(problems.splice(0)).toEqual([]))

test('booking form saves a submission, with the country carried over from the school list', async ({ page, request }) => {
  await page.goto('/')
  await page.getByRole('tab', { name: 'Canada' }).click()
  await expect(page.getByRole('heading', { name: 'Co-op programs' })).toBeVisible()
  await page.getByRole('link', { name: 'Ask about Canada' }).click()
  await expect(page.locator('#f-destination')).toHaveValue('Canada')
  await fillBooking(page)
  await page.getByRole('button', { name: 'Request my session' }).click()
  await expect(page.locator('#ok')).toContainText('We have your request')
  await expect(page.getByLabel('Full name')).toHaveValue('')

  const { docs } = await api(request, 'form-submissions?depth=0')
  expect(docs).toHaveLength(1)
  expect(docs[0].summary).toBe('Test Student · student@example.com')
  const saved = Object.fromEntries(docs[0].submissionData.map((d: { field: string; value: string }) => [d.field, d.value]))
  expect(saved).toEqual({
    name: 'Test Student', phone: '+959 555 0100', email: 'student@example.com', city: 'Yangon', education: 'IGCSE',
    'english-test': 'IELTS', subject: 'Accounting & Finance', destination: 'Canada', date: tomorrow(), time: '10:30',
  })
})

test('server rejects bad values even when the browser does not', async ({ page, request }) => {
  const before = (await api(request, 'form-submissions')).totalDocs
  await page.goto('/')
  await fillBooking(page)
  await page.getByLabel('Phone number').fill('call me')
  await page.getByLabel('Date').fill('2020-01-01')
  await page.locator('#form').evaluate((f: HTMLFormElement) => { f.noValidate = true })
  await page.getByRole('button', { name: 'Request my session' }).click()
  await expect(page.locator('#e-phone')).toBeVisible()
  await expect(page.locator('#e-date')).toBeVisible()
  await expect(page.locator('#e-destination')).toBeVisible()
  await expect(page.getByLabel('Full name')).toHaveValue('Test Student')
  expect((await api(request, 'form-submissions')).totalDocs).toBe(before)
})

test('school search and map lead to the right schools', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Search for a university').fill('toronto')
  await expect(page.getByRole('heading', { name: '1 match' })).toBeVisible()
  await page.getByRole('button', { name: 'UK', exact: true }).click()
  await expect(page.locator('#way')).toContainText('schools in the UK')
  await page.getByRole('link', { name: 'See the schools' }).click()
  await expect(page.locator('#panel h3')).toHaveText('UK')
  await expect(page.locator('#panel')).toContainText('Top-up degrees')
})

test('private data stays private', async ({ request }) => {
  const anonymous = { headers: { Authorization: '' } }
  expect((await request.get('/api/form-submissions', anonymous)).status()).toBe(403)
  expect((await request.post('/api/form-submissions', { ...anonymous, data: { form: 1, submissionData: [] } })).status()).toBe(403)
  expect((await request.post('/api/schools', { ...anonymous, data: { name: 'X', destination: 1 } })).status()).toBe(403)
  expect((await request.get('/api/users', anonymous)).status()).toBe(403)
  expect(JSON.stringify(await (await request.get('/api/forms', anonymous)).json())).not.toContain('emailTo')
})

test('a school collection added in the CMS shows on the site', async ({ page, request }) => {
  const dest = (await api(request, 'destinations?where[name][equals]=New Zealand')).docs[0]
  const school = await (await request.post('/api/schools', { headers, data: { name: 'Example Institute', city: 'Auckland', website: 'https://example.com', destination: dest.id } })).json()
  await request.post('/api/school-collections', { headers, data: { title: 'Universities', destination: dest.id, schools: [school.doc.id] } })
  await page.goto('/')
  await page.getByRole('tab', { name: 'New Zealand' }).click()
  await expect(page.getByRole('link', { name: 'Example Institute' })).toHaveAttribute('href', 'https://example.com')
  await expect(page.locator('#panel')).toContainText('Auckland')
})

test('a form built in the admin works on its own page', async ({ page, request }) => {
  await page.goto('/admin/login')
  await page.locator('input[name=email]').fill(admin.email)
  await page.locator('input[name=password]').fill(admin.password)
  await page.getByRole('button', { name: 'Login' }).click()
  await expect(page).toHaveURL(/\/admin$/)
  await page.goto('/admin/collections/forms/create')
  await page.locator('#field-title').fill('Newsletter Sign-up')
  await page.getByRole('button', { name: 'Add Field' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Email' }).click()
  await page.locator('#field-fields__0__name').fill('email')
  await page.locator('#field-fields__0__label').fill('Your email')
  await page.locator('[data-lexical-editor]').first().click()
  await page.keyboard.type('You are on the list.')
  await page.locator('#action-save').click()
  await expect(page.locator('.payload-toast-container')).toContainText('success')
  problems.length = 0 // the admin's own console output is not under test

  await page.goto('/forms/newsletter-sign-up')
  await page.getByLabel('Your email').fill('reader@example.com')
  await page.getByRole('button', { name: 'Send' }).click()
  await expect(page.locator('#ok')).toContainText('You are on the list.')
  expect((await api(request, 'form-submissions?limit=1&sort=-createdAt')).docs[0].summary).toBe('reader@example.com')
})

test('every other field type renders and saves', async ({ page, request }) => {
  const opts = [{ label: 'One', value: '1' }, { label: 'Two', value: '2' }]
  const text = (t: string) => ({ root: { type: 'root', version: 1, format: '', indent: 0, direction: 'ltr', children: [{ type: 'paragraph', version: 1, format: '', indent: 0, direction: 'ltr', children: [{ type: 'text', version: 1, text: t, format: 0, detail: 0, mode: 'normal', style: '' }] }] } })
  const res = await request.post('/api/forms', { headers, data: {
    title: 'All fields', confirmationType: 'redirect', redirect: { url: '/?sent' },
    fields: [
      { blockType: 'message', message: text('Read this first') },
      { blockType: 'textarea', name: 'notes', label: 'Notes', required: true },
      { blockType: 'number', name: 'age', label: 'Age' },
      { blockType: 'radio', name: 'pick', label: 'Pick', options: opts, required: true },
      { blockType: 'checkbox', name: 'agree', label: 'I agree', required: true },
    ],
  } })
  expect(res.status()).toBe(201)
  await page.goto('/forms/all-fields')
  await expect(page.getByText('Read this first')).toBeVisible()
  await page.getByLabel('Notes').fill('Hello')
  await page.getByLabel('Age').fill('17')
  await page.getByLabel('Two').check()
  await page.getByLabel('I agree').check()
  await page.getByRole('button', { name: 'Send' }).click()
  await page.waitForURL('**/?sent')
  const [doc] = (await api(request, 'form-submissions?limit=1&sort=-createdAt')).docs
  expect(doc.submissionData.map((d: { value: string }) => d.value)).toEqual(['Hello', '17', '2', 'Yes'])
})

test('duplicate field names are refused', async ({ request }) => {
  const res = await request.post('/api/forms', { headers, data: { title: 'Bad', confirmationType: 'redirect', redirect: { url: '/' }, fields: [{ blockType: 'text', name: 'a' }, { blockType: 'text', name: 'a' }] } })
  expect(res.status()).toBe(400)
})
