import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access'

/**
 * Records collected emails from gated resource downloads and newsletter
 * subscriptions.
 *
 * The repository models downloadable resources as the `downloads` collection
 * (there is no separate `resources` collection), so the relationship points at
 * `downloads`. Writes happen through server routes with `overrideAccess: true`
 * while direct unauthenticated REST/GraphQL creates stay blocked.
 */
export const DataCollector: CollectionConfig = {
  slug: 'data-collector',
  labels: {
    singular: 'Collected Lead',
    plural: 'Data Collector',
  },
  admin: {
    useAsTitle: 'workEmail',
    defaultColumns: [
      'workEmail',
      'fullName',
      'companyName',
      'resourceTitle',
      'locale',
      'status',
      'createdAt',
    ],
    group: 'Lead Capture',
    description:
      'Professional work emails captured at gated resource downloads and newsletter subscriptions. Newest entries appear first.',
  },
  lockDocuments: false,
  access: {
    // Local API calls with overrideAccess: true bypass these rules, so the
    // public download route can still create records. Direct REST/GraphQL
    // access is restricted to signed-in admins.
    read: isAdmin,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  defaultSort: '-createdAt',
  fields: [
    {
      name: 'workEmail',
      type: 'email',
      required: true,
      index: true,
      label: 'Professional Email',
    },
    {
      name: 'fullName',
      type: 'text',
      label: 'Full Name',
    },
    {
      name: 'companyName',
      type: 'text',
      label: 'Company Name',
      admin: {
        description:
          'Auto-filled from the work email domain when the visitor leaves it blank (for example acme.sa).',
      },
    },
    {
      name: 'whatsappPhone',
      type: 'text',
      label: 'WhatsApp / Phone',
    },
    {
      name: 'resource',
      type: 'relationship',
      relationTo: 'downloads',
      index: true,
      label: 'Downloaded Resource',
    },
    {
      name: 'resourceTitle',
      type: 'text',
      required: true,
      label: 'Resource Title Snapshot',
    },
    {
      name: 'resourceSlug',
      type: 'text',
      index: true,
      label: 'Resource Slug',
    },
    {
      name: 'downloadedFileUrl',
      type: 'text',
      label: 'File URL',
    },
    {
      name: 'locale',
      type: 'select',
      options: [
        { label: 'English (Global)', value: 'en' },
        { label: 'Arabic (Global)', value: 'ar' },
        { label: 'English (Saudi Arabia)', value: 'en-sa' },
        { label: 'Arabic (Saudi Arabia)', value: 'ar-sa' },
        { label: 'English (UAE)', value: 'en-ae' },
        { label: 'Arabic (UAE)', value: 'ar-ae' },
      ],
      defaultValue: 'en',
      label: 'Locale',
    },
    {
      name: 'sourcePage',
      type: 'text',
      label: 'Source Page Path',
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'New', value: 'new' },
        { label: 'Qualified', value: 'qualified' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Archived', value: 'archived' },
      ],
      defaultValue: 'new',
      label: 'Status',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Notes',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
