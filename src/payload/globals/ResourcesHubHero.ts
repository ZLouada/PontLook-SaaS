import type { GlobalConfig } from 'payload'
import { isEditorOrAdmin } from '../access'
import { revalidateResourcesHubHero } from '../hooks/revalidate'

/**
 * Resources Hub Hero
 *
 * Editors curate the stacked featured deck shown on /[lang]/resources.
 * The deck is intentionally polymorphic so any published Blog post,
 * downloadable Toolkit, Podcast / Audio Briefing, or Event can be featured.
 */
export const ResourcesHubHero: GlobalConfig = {
  slug: 'resources-hub-hero',
  label: 'Resources Hub Hero',
  admin: {
    group: 'Resources Hub',
    description:
      'Hero copy, KPI stats, and the curated stacked card deck for the Resources Hub.',
  },
  access: {
    read: () => true,
    update: isEditorOrAdmin,
  },
  hooks: {
    afterChange: [revalidateResourcesHubHero],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero Copy & KPI',
          description:
            'Headline, supporting copy, call-to-action labels, and up to two KPI stats.',
          fields: [
            {
              name: 'eyebrow',
              type: 'text',
              localized: true,
              required: false,
              defaultValue: 'PONTLOOK INTELLIGENCE',
              admin: {
                description:
                  'Small uppercase eyebrow above the headline (e.g. PONTLOOK INTELLIGENCE).',
              },
            },
            {
              name: 'headline',
              type: 'text',
              localized: true,
              required: false,
              defaultValue: 'L&D Resource Hub.',
              admin: {
                description:
                  'Main hero headline. The final word receives the orange editorial underline automatically.',
              },
            },
            {
              name: 'subtitle',
              type: 'textarea',
              localized: true,
              required: false,
              admin: {
                description: 'Supporting paragraph beneath the headline.',
              },
            },
            {
              name: 'primaryCtaLabel',
              type: 'text',
              localized: true,
              required: false,
              defaultValue: 'Browse the library',
              admin: {
                description: 'Label for the filled orange primary button.',
              },
            },
            {
              name: 'secondaryCtaLabel',
              type: 'text',
              localized: true,
              required: false,
              defaultValue: 'Download the guide',
              admin: {
                description: 'Label for the outlined secondary button.',
              },
            },
            {
              name: 'stats',
              type: 'array',
              label: 'KPI Stats',
              maxRows: 2,
              required: false,
              labels: {
                singular: 'Stat',
                plural: 'Stats',
              },
              admin: {
                description:
                  'Up to two proof-point stats displayed beneath the hero actions. Leave empty to hide the row.',
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'value',
                  type: 'text',
                  localized: true,
                  required: true,
                  admin: {
                    description: 'Display value, e.g. "92%" or "4.8/5".',
                  },
                },
                {
                  name: 'label',
                  type: 'text',
                  localized: true,
                  required: true,
                  admin: {
                    description:
                      'Supporting label, e.g. "Learner satisfaction".',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Stacked Card Deck',
          description:
            'Curate 1–5 cards. Drag rows to set the 01–05 order. Only published content is rendered; unpublished picks are skipped and replaced from the latest published library.',
          fields: [
            {
              name: 'featuredDeckCards',
              type: 'array',
              label: 'Featured Cards',
              minRows: 1,
              maxRows: 5,
              required: false,
              labels: {
                singular: 'Featured Card',
                plural: 'Featured Cards',
              },
              admin: {
                description:
                  'Pick an existing Blog or Resource and optionally override its card labels. Order maps to DOC // 01, DOC // 02, etc.',
                initCollapsed: false,
              },
              fields: [
                {
                  name: 'contentItem',
                  type: 'relationship',
                  relationTo: ['articles', 'downloads', 'podcasts', 'events'],
                  required: true,
                  hasMany: false,
                  admin: {
                    description:
                      'Select a published Blog post, E-Book / Toolkit, Podcast / Audio Briefing, or Event.',
                  },
                },
                {
                  name: 'statusBadge',
                  type: 'text',
                  localized: true,
                  required: false,
                  defaultValue: 'FEATURED',
                  admin: {
                    description:
                      'Status label shown before the reading time (default: FEATURED / مميز).',
                  },
                },
                {
                  name: 'docCodeOverride',
                  type: 'text',
                  required: false,
                  admin: {
                    description:
                      'Optional document code (e.g. "Q2 REPORT"). Leave blank to auto-generate "DOC // 01" from the row order.',
                  },
                },
                {
                  name: 'titleOverride',
                  type: 'text',
                  localized: true,
                  required: false,
                  admin: {
                    description:
                      'Optional card title. Falls back to the linked item title.',
                  },
                },
                {
                  name: 'excerptOverride',
                  type: 'textarea',
                  localized: true,
                  required: false,
                  admin: {
                    description:
                      'Optional card excerpt. Falls back to the linked item excerpt or summary.',
                  },
                },
                {
                  name: 'ctaLabel',
                  type: 'text',
                  localized: true,
                  required: false,
                  defaultValue: 'Read Brief',
                  admin: {
                    description:
                      'Card link label (default: Read Brief / اقرأ الملخص).',
                  },
                },
                {
                  name: 'footerTag',
                  type: 'text',
                  localized: true,
                  required: false,
                  admin: {
                    description:
                      'Optional footer tag, e.g. "Q2 REPORT", "2026 PLAYBOOK", "AUDIO BRIEF". Falls back to the linked item format/category.',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
