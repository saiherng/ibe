import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { Offices, Services, Students } from './collections/content'
import { Destinations } from './collections/Destinations'
import { SchoolCollections } from './collections/SchoolCollections'
import { Schools } from './collections/Schools'
import { Users } from './collections/Users'
import { forms } from './forms/plugin'
import { Homepage, SiteSettings } from './globals'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const env = process.env

export default buildConfig({
  admin: {
    user: Users.slug,
    // Payload's default avatar sends each user's email hash to gravatar.com.
    avatar: 'default',
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' · Intel-Bridge Education' },
  },
  collections: [SchoolCollections, Schools, Destinations, Services, Students, Offices, Users],
  globals: [Homepage, SiteSettings],
  plugins: [forms],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET || '',
  db: sqliteAdapter({
    client: { url: env.DATABASE_URL || 'file:./ibe.db', authToken: env.DATABASE_AUTH_TOKEN || undefined },
    // Schema changes always go through migration files, in development too.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  email: env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: env.EMAIL_FROM_ADDRESS || 'info@ibe-edu.com',
        defaultFromName: env.EMAIL_FROM_NAME || 'Intel-Bridge Education',
        transportOptions: {
          host: env.SMTP_HOST,
          port: Number(env.SMTP_PORT || 587),
          secure: Number(env.SMTP_PORT) === 465,
          auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
        },
      })
    : undefined,
  sharp,
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
