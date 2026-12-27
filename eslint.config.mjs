import nextVitals from 'eslint-config-next/core-web-vitals'

// Keep the new React Compiler diagnostics visible on legacy components.
// New files use the full Next.js ruleset.
export default [
  ...nextVitals,
  {
    files: [
      'src/components/analytics/TrackingBase.tsx',
      'src/components/home/redesign/Trust.tsx',
      'src/components/layout/Navbar.tsx',
      'src/components/payload/AdminMediaDownloadButton.tsx',
      'src/components/payload/SEOEditor/SEOEditor.tsx',
      'src/components/resources/DownloadGateModal.tsx',
      'src/components/resources/ResourceImage.tsx',
      'src/components/shared/CommandMenu.tsx',
      'src/lib/useDevice.ts',
    ],
    rules: { 'react-hooks/set-state-in-effect': 'warn' },
  },
  {
    files: ['src/components/contact/ContactForm.tsx'],
    rules: { 'react-hooks/purity': 'warn' },
  },
  {
    files: ['src/components/funnel/MultiStepFunnel.tsx'],
    rules: { 'react-hooks/refs': 'warn' },
  },
  {
    files: ['src/components/resources/RichText.tsx'],
    rules: { 'react-hooks/error-boundaries': 'warn' },
  },
]
