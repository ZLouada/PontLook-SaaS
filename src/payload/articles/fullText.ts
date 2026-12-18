import type { CollectionAfterReadHook } from 'payload'
import needs from './training-needs-analysis.json'
import effectiveness from './training-effectiveness.json'
import feedback from './training-feedback-improvement.json'
import engagement from './employee-engagement-after-training.json'
import communication from './poor-communication-between-departments.json'
import progress from './illusion-of-progress-corporate-training.json'

type Blocks = (string | string[][])[][]
// Match only the six abbreviated English imports. Once the full text is
// saved in Payload, later edits remain entirely under the editor's control.
const originals = new Map<string, [string, Blocks]>([
  ['training-needs-analysis', ['A customer service team receives repeated complaints about a new service.', needs]],
  ['training-effectiveness', ['A training programme can finish on time, receive positive feedback and issue certificates to every participant, yet leave', effectiveness]],
  ['training-feedback-improvement', ['Most training providers collect feedback. Learners complete a form, someone calculates', feedback]],
  ['employee-engagement-after-training', ['A training session can receive positive feedback, achieve strong attendance and still have little effect on the way employees work. People leave', engagement]],
  ['poor-communication-between-departments', ['A sales team confirms a delivery date with a customer. Operations has yet', communication]],
  ['illusion-of-progress-corporate-training', ['At the end of the year, a company reviews its learning and development report. Hundreds of employees attended workshops, course completion rates exceeded ninety per cent, and feedback forms', progress]],
])

function element(type: string, children: object[]) {
  return { type, version: 1, direction: 'ltr', format: '', indent: 0, children }
}

function text(value: string, bold = false) {
  return { type: 'text', version: 1, text: value, detail: 0, format: bold ? 1 : 0, mode: 'normal', style: '' }
}

function inline(value: string, bold = false) {
  const parts = value.split(/(https:\/\/\S+|pontlook\.com\/en\/find-training\/request|\/blog\/training-needs-analysis)/g)
  return parts.map((part, index) => {
    if (index % 2 === 0) return text(part, bold)
    const url = part.startsWith('/') ? '/en/resources' + part : part.startsWith('https://') ? part : 'https://' + part
    return {
      ...element('link', [text(part)]), version: 3,
      fields: { linkType: 'custom', url, newTab: !url.startsWith('/') },
    }
  }).filter(node => !('text' in node) || node.text)
}

export function toArticleContent(blocks: Blocks) {
  const children: object[] = []
  let list: object[] | undefined
  for (const [kind, value] of blocks) {
    if (kind !== 'item') list = undefined
    if (Array.isArray(value)) {
      children.push(element('table', value.map((row, index) =>
        element('tablerow', row.map(cell => ({
          ...element('tablecell', [element('paragraph', inline(cell))]),
          headerState: index === 0 ? 1 : 0, colSpan: 1, rowSpan: 1,
        })))
      )))
    } else if (kind === 'item') {
      if (!list) {
        list = []
        children.push({ ...element('list', list), listType: 'bullet', tag: 'ul', start: 1 })
      }
      list.push({ ...element('listitem', inline(value.replace(/^•\s*/, ''))), value: list.length + 1 })
    } else if (kind === 'h2' || kind === 'h3') {
      children.push({ ...element('heading', [text(value)]), tag: kind })
    } else {
      children.push(element(kind === 'quote' ? 'quote' : 'paragraph', inline(value, kind === 'label')))
    }
  }
  return { root: element('root', children) }
}

export const restoreFullText: CollectionAfterReadHook = ({ doc }) => {
  const original = originals.get(doc.slug)
  const opening = doc.content?.root?.children?.[0]?.children?.[0]?.text
  if (!original || typeof opening !== 'string' || !opening.startsWith(original[0])) return doc
  const blocks = original[1]
  const words = blocks.map(([, value]) => Array.isArray(value) ? value.flat().join(' ') : value).join(' ')
  return {
    ...doc,
    content: toArticleContent(blocks),
    readTime: Math.ceil(words.split(/\s+/).length / 210) + ' min read',
  }
}
