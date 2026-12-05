import type { Block } from 'payload'

export const TableauEmbed: Block = {
  slug: 'tableauEmbed',
  labels: {
    singular: 'Tableau Visualization',
    plural: 'Tableau Visualizations',
  },
  interfaceName: 'TableauEmbedBlock',
  fields: [
    {
      name: 'viewUrl',
      label: 'Tableau View URL',
      type: 'text',
      required: true,
      admin: {
        description:
          'Paste a public Tableau view URL, for example https://public.tableau.com/views/Workbook/Sheet. Use an embeddable, publicly accessible view.',
      },
    },
    {
      name: 'caption',
      label: 'Caption (Optional)',
      type: 'text',
      localized: true,
    },
    {
      name: 'workbook',
      label: 'Downloadable Tableau Workbook (Optional)',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Upload a .twb or .twbx workbook to show a download link below the visualization.',
      },
    },
  ],
}
