// Optimize only the static document. Client transitions, previews, ISR, and
// every other page continue using Next's regular App Router and RSC payload.
import { readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { build } from 'esbuild';
import { parse } from 'parse5';
import env from '@next/env';

env.loadEnvConfig(process.cwd(), false);
const output = '.next/static/home';
const app = '.next/server/app';
const manifest = JSON.parse(await readFile('.next/prerender-manifest.json', 'utf8'));
const homes = Object.entries(manifest.routes).filter(([, route]) =>
  route.srcRoute === '/[lang]' && route.initialRevalidateSeconds === false
);
if (!homes.length) throw new Error('Expected static locale homepages');

const options = {
  bundle: true, minify: true, target: 'es2020', outdir: output,
  entryNames: '[name]-[hash]', metafile: true, legalComments: 'linked',
};
const worker = await build({
  ...options, entryPoints: ['src/components/home/redesign/globe.worker.ts'],
});
const workerFile = basename(Object.keys(worker.metafile.outputs).find(path => path.endsWith('.js')));
const publicKeys = [
  'ANALYTICS_CONSENT_MODE', 'GA_MEASUREMENT_ID', 'GTM_ID', 'META_PIXEL_ID',
  'MIXPANEL_TOKEN', 'MIXPANEL_API_HOST',
];
const client = await build({
  ...options,
  entryPoints: ['src/home-entry/client.tsx'],
  format: 'esm', target: 'es2022', splitting: true, jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': '"production"',
    ...Object.fromEntries(publicKeys.map(key => [
      'process.env.NEXT_PUBLIC_' + key, JSON.stringify(process.env['NEXT_PUBLIC_' + key] || ''),
    ])),
  },
  alias: {
    react: 'preact/compat',
    'react-dom': 'preact/compat',
    'react/jsx-runtime': 'preact/jsx-runtime',
    'next/navigation': './src/home-entry/navigation.ts',
    ...Object.fromEntries(['link', 'image', 'script', 'dynamic'].map(name =>
      ['next/' + name, './src/home-entry/' + name + '.tsx'])),
  },
  plugins: [{
    name: 'home-assets',
    setup(builder) {
      builder.onLoad({ filter: /HomeRedesign\.module\.css$/ }, () => ({
        contents: 'export default JSON.parse(document.querySelector("[data-home-styles]").dataset.homeStyles)',
      }));
      builder.onLoad({ filter: /redesign\/Hero\.tsx$/ }, async ({ path }) => ({
        loader: 'tsx',
        contents: (await readFile(path, 'utf8')).replace('./globe.worker.ts', './' + workerFile),
      }));
    },
  }],
});
const entry = Object.keys(client.metafile.outputs).find(path => basename(path).startsWith('client-') && path.endsWith('.js'));
if (!entry) throw new Error('Missing homepage bundle');

function optimize(html, route) {
  const removals = [];
  const names = new Set();
  let hasConfig = false;
  function visit(node) {
    const attrs = Object.fromEntries((node.attrs || []).map(({ name, value }) => [name, value]));
    if (attrs['data-home-island']) names.add(attrs['data-home-island']);
    if (attrs['data-home-nav'] && attrs['data-home-styles']) hasConfig = true;
    const isChunk = url => url?.startsWith('/_next/static/chunks/');
    const code = node.tagName === 'script' ? node.childNodes[0]?.value ?? '' : '';
    if ((node.tagName === 'script' && (isChunk(attrs.src) || code.startsWith('self.__next_f') ||
      code.startsWith('(self.__next_f'))) ||
      (node.tagName === 'link' && attrs.as === 'script' && isChunk(attrs.href))) {
      removals.push(node.sourceCodeLocation);
    }
    for (const child of node.childNodes || []) visit(child);
  }
  visit(parse(html, { sourceCodeLocationInfo: true }));
  const expected = ['Navbar', 'Hero', 'Trust', 'Problem', 'Solution', 'Process', 'Quality', 'FooterCtaCard'];
  if (!hasConfig || expected.some(name => !names.has(name)) || !removals.length) {
    throw new Error('Unexpected homepage markup at ' + route);
  }
  for (const { startOffset, endOffset } of removals.reverse()) {
    html = html.slice(0, startOffset) + html.slice(endOffset);
  }
  if (!html.includes('</head>') || html.includes('self.__next_f') ||
      /<script[^>]+src="\/_next\//.test(html)) {
    throw new Error('Unrecognized Next bootstrap in ' + route);
  }
  return html.replace('</head>', `<script type="module" src="/_next/static/home/${basename(entry)}"></script></head>`);
}

const pages = await Promise.all(homes.map(async ([route]) => {
  const path = join(app, route + '.html');
  return [path, optimize(await readFile(path, 'utf8'), route)];
}));
for (const [path, html] of pages) await writeFile(path, html);
console.log('Built interactive home documents:', pages.length);
