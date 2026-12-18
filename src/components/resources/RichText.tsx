import React, { type CSSProperties } from 'react';
import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react';
import type { JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';
import { TableauEmbedBlock } from './TableauEmbedBlock';

interface RichTextProps {
  data: any;
  className?: string;
  isAr?: boolean;
  articleSlug?: string;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .slice(0, 80) || 'section';
}

export function extractTextFromNode(node: any): string {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (node.text) return node.text;
  if (Array.isArray(node.children)) {
    return node.children.map(extractTextFromNode).join('');
  }
  return '';
}

export interface ArticleHeading {
  id: string;
  text: string;
  level: number;
}

function inferredParagraphHeading(node: any, nextNode?: any): { text: string; level: number } | null {
  if (node?.type !== 'paragraph') return null;

  const text = extractTextFromNode(node).replace(/\s+/g, ' ').trim();
  if (text.length < 5 || text.length > 110 || text.includes('|')) return null;

  const numbered = text.match(/^(\d+(?:\.\d+)*)(?:\.)?\s+(.+)$/);
  if (numbered) {
    if (/^[—–-]/.test(numbered[2])) return null;
    return {
      text,
      level: numbered[1].includes('.') ? 3 : 2,
    };
  }

  if (/^(pages reviewed|review date|scope|website\s+https?:|&)/i.test(text)) return null;
  if (/(dimension\s+score\s+comment|current wording|clearer alternative|page url|priority action output|layer core message purpose|audience recommended primary cta)/i.test(text)) {
    return null;
  }
  if (/[.!?;:]/.test(text) || text.split(/\s+/).length > 6) return null;
  if (/^[A-Z\d\s&-]+$/.test(text) && text.split(/\s+/).length < 3) return null;
  if (text.split(/\s+/).length < 2 || text.length > 72) return null;

  const nextText = extractTextFromNode(nextNode).replace(/\s+/g, ' ').trim();
  const followsBody =
    nextNode?.type === 'list' ||
    nextText.startsWith('•') ||
    (nextNode?.type === 'paragraph' && nextText.length >= 60);
  if (!followsBody) return null;

  return { text, level: 2 };
}

function uniqueHeadingId(text: string, seenIds: Set<string>, index: number): string {
  const baseId = slugifyHeading(text);
  if (!seenIds.has(baseId)) return baseId;
  return `${baseId}-${index + 1}`;
}

export function normalizePdfWrappedContent(data: any): any {
  if (!data?.root || !Array.isArray(data.root.children)) return data;

  const source = data.root.children;
  // Structured editor content already has explicit paragraph boundaries.
  if (source.some((node: any) => node.type === 'heading')) return data;
  const normalized: any[] = [];
  let currentParagraph: any = null;
  let currentText = '';

  const flushParagraph = () => {
    if (currentParagraph) normalized.push(currentParagraph);
    currentParagraph = null;
    currentText = '';
  };

  for (let index = 0; index < source.length; index += 1) {
    const node = source[index];
    const text = extractTextFromNode(node).replace(/\s+/g, ' ').trim();
    const nextNode = source[index + 1];
    const isOutlineHeading = Boolean(inferredParagraphHeading(node, nextNode));
    const isPdfMetadata =
      /^(pages reviewed|review date|scope|website\s+https?:|dimension\s+score\s+comment|page url|layer core message purpose|audience recommended primary cta|priority action output)/i.test(
        text
      ) || text.includes('|');
    const startsNewListItem = /^(?:[•▪◦‣]|\d+[.)])\s/.test(text);

    if (node.type !== 'paragraph' || isOutlineHeading || !text || isPdfMetadata) {
      flushParagraph();
      normalized.push(node);
      continue;
    }

    if (!currentParagraph) {
      currentParagraph = node;
      currentText = text;
      continue;
    }

    const previousEndsSentence = /[.!?]["')\]]?$/.test(currentText);
    if (previousEndsSentence || startsNewListItem) {
      flushParagraph();
      currentParagraph = node;
      currentText = text;
      continue;
    }

    const lastChild = currentParagraph.children?.[currentParagraph.children.length - 1];
    const spaceNode = {
      type: 'text',
      detail: 0,
      format: typeof lastChild?.format === 'number' ? lastChild.format : 0,
      mode: 'normal',
      style: typeof lastChild?.style === 'string' ? lastChild.style : '',
      text: ' ',
      version: 1,
    };
    currentParagraph = {
      ...currentParagraph,
      children: [...(currentParagraph.children || []), spaceNode, ...(node.children || [])],
    };
    currentText = `${currentText} ${text}`;
  }

  flushParagraph();
  return {
    ...data,
    root: {
      ...data.root,
      children: normalized,
    },
  };
}

export function extractSummaryFromContent(data: any): string {
  if (!data) return '';

  if (typeof data === 'string') {
    const trimmed = data.trim();
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed.root && Array.isArray(parsed.root.children)) {
          return extractSummaryFromContent(parsed);
        }
      } catch {
        // Treat invalid JSON as regular article text.
      }
    }

    return trimmed
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .find(Boolean)
      ?.replace(/\s+/g, ' ')
      .slice(0, 360) || '';
  }

  const children = data?.root?.children;
  if (!Array.isArray(children)) return '';

  const summaryParts: string[] = [];
  let summaryLength = 0;

  for (const child of children) {
    if (!['paragraph', 'heading', 'quote'].includes(child?.type)) continue;
    const text = extractTextFromNode(child).replace(/\s+/g, ' ').trim();
    if (!text || /^(pages reviewed|review date|scope|website\s+https?:)/i.test(text)) {
      if (summaryParts.length) break;
      continue;
    }
    if (inferredParagraphHeading(child)) {
      if (summaryParts.length) break;
      continue;
    }
    if (text.length < 30) {
      if (summaryParts.length) break;
      continue;
    }

    summaryParts.push(text);
    summaryLength += text.length;
    if (summaryLength >= 180) break;
  }

  return summaryParts.join(' ').slice(0, 360);
}

export function extractHeadingsFromContent(data: any): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  if (!data) return headings;

  let rootChildren: any[] = [];
  if (typeof data === 'object' && data.root && Array.isArray(data.root.children)) {
    rootChildren = data.root.children;
  } else if (typeof data === 'string' && data.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(data);
      if (parsed.root && Array.isArray(parsed.root.children)) {
        rootChildren = parsed.root.children;
      }
    } catch {
      // ignore
    }
  }

  const inferHeadings = !rootChildren.some(node => node.type === 'heading');
  const seenIds = new Set<string>();

  for (const [index, child] of rootChildren.entries()) {
    const inferred = inferHeadings ? inferredParagraphHeading(child, rootChildren[index + 1]) : undefined;
    if (child.type !== 'heading' && !inferred) continue;

    const text = inferred?.text || extractTextFromNode(child).trim();
    const tag = child.tag || 'h2';
    const level = inferred?.level || parseInt(tag.replace('h', ''), 10) || 2;
    if (!text) continue;

    const id = uniqueHeadingId(text, seenIds, headings.length);
    seenIds.add(id);
    headings.push({ id, text, level });
  }
  return headings;
}

function safeTextStyles(styleText: unknown): CSSProperties | undefined {
  if (typeof styleText !== 'string' || styleText.length > 500) return undefined;

  const allowedProperties: Record<string, keyof CSSProperties> = {
    'font-family': 'fontFamily',
    'font-size': 'fontSize',
    'font-weight': 'fontWeight',
    'font-style': 'fontStyle',
    'text-decoration': 'textDecoration',
    color: 'color',
    'background-color': 'backgroundColor',
  };
  const styles: Record<string, string | number> = {};

  for (const declaration of styleText.split(';')) {
    const separator = declaration.indexOf(':');
    if (separator < 1) continue;

    const property = declaration.slice(0, separator).trim().toLowerCase();
    const cssProperty = allowedProperties[property];
    const value = declaration.slice(separator + 1).trim();
    if (!cssProperty || !value || value.length > 120) continue;
    if (/url\s*\(|expression\s*\(|javascript:|[<>]/i.test(value)) continue;
    if (!/^[#(),.%\w\s"'/-]+$/.test(value)) continue;

    if (property === 'font-size') {
      const size = value.match(/^(\d+(?:\.\d+)?)(px|pt|em|rem|%)$/i);
      if (!size) continue;
      const amount = Number(size[1]);
      const unit = size[2].toLowerCase();
      const limits: Record<string, [number, number]> = {
        px: [8, 48],
        pt: [6, 36],
        em: [0.65, 3],
        rem: [0.65, 3],
        '%': [65, 300],
      };
      const [min, max] = limits[unit];
      styles[cssProperty] = `${Math.min(max, Math.max(min, amount))}${unit}`;
      continue;
    }

    if (property === 'font-weight' && !/^(normal|bold|[1-9]00)$/i.test(value)) continue;
    if (property === 'font-style' && !/^(normal|italic|oblique)$/i.test(value)) continue;
    styles[cssProperty] = value;
  }

  return Object.keys(styles).length > 0 ? (styles as CSSProperties) : undefined;
}

const createCustomConverters = (isAr = false, content?: any): JSXConvertersFunction => {
  const seenHeadingIds = new Set<string>();
  const inferredHeadingLevels = new Map(
    extractHeadingsFromContent(content).map((heading) => [heading.text, heading.level])
  );
  const references = new Set<string>();
  let inReferences = false;
  for (const block of content?.root?.children || []) {
    const value = extractTextFromNode(block).trim();
    if (block.type === 'heading') {
      inReferences = /references|further reading|المراجع|المصادر/i.test(value);
    } else if (inReferences && block.type === 'paragraph' && /^(?:\[\d+\]|\d+\.)\s/.test(value)) {
      references.add(value);
    }
  }
  let headingCount = 0;
  let tableRowIndex = 0;

  const nextHeadingId = (text: string) => {
    const id = uniqueHeadingId(text, seenHeadingIds, headingCount);
    headingCount += 1;
    seenHeadingIds.add(id);
    return id;
  };

  return ({ defaultConverters }) => ({
  ...defaultConverters,
  text: ({ node }: { node: any }) => {
    const defaultText = defaultConverters.text;
    const text =
      typeof defaultText === 'function'
        ? (defaultText as (args: any) => React.ReactNode)({ node })
        : node.text;
    const style = safeTextStyles(node.style);
    return style ? React.createElement('span', { style }, text) : text;
  },
  table: ({ node, nodesToJSX }: { node: any; nodesToJSX: any }) =>
    React.createElement(
      'div',
      { className: 'my-10 w-full overflow-x-auto rounded-xl border border-[#CBD5E1] shadow-sm' },
      React.createElement(
        'table',
        {
          className: 'w-full min-w-[560px] border-collapse text-start font-sans text-sm leading-relaxed text-[#183047] sm:text-base [&_p]:mb-0 [&_p]:[font:inherit] [&_p]:text-inherit [&_p+p]:mt-2',
          role: 'table',
        },
        React.createElement('tbody', null, nodesToJSX({ nodes: node.children }))
      )
    ),
  tablecell: ({ node, nodesToJSX }: { node: any; nodesToJSX: any }) => {
    const isHeader = node.headerState > 0;
    const Tag = isHeader ? 'th' : 'td';
    const className = isHeader
      ? 'border border-[#36536C] bg-[#19354F] px-3 py-2.5 text-start font-semibold text-white sm:px-4 [&_a]:text-white'
      : 'border border-[#D7E0E9] bg-transparent px-3 py-2.5 text-start align-top text-[#24374A] sm:px-4';
    const style: CSSProperties = {};
    if (typeof node.backgroundColor === 'string' && /^#[0-9a-f]{3,8}$/i.test(node.backgroundColor)) {
      style.backgroundColor = node.backgroundColor;
    }

    return React.createElement(
      Tag,
      {
        className,
        colSpan: node.colSpan > 1 ? node.colSpan : undefined,
        rowSpan: node.rowSpan > 1 ? node.rowSpan : undefined,
        scope: isHeader ? 'col' : undefined,
        style: Object.keys(style).length ? style : undefined,
      },
      nodesToJSX({ nodes: node.children })
    );
  },
  tablerow: ({ node, nodesToJSX }: { node: any; nodesToJSX: any }) => {
    const isStriped = tableRowIndex++ % 2 === 1;
    return React.createElement(
      'tr',
      { className: isStriped ? 'bg-[#EAF0F5]' : 'bg-white' },
      nodesToJSX({ nodes: node.children })
    );
  },
  blocks: {
    ...defaultConverters.blocks,
    tableauEmbed: ({ node }: { node: any }) => {
      const fields = (node as any).fields || {};
      return (
        <TableauEmbedBlock
          viewUrl={fields.viewUrl}
          caption={fields.caption}
          workbook={fields.workbook}
          isAr={isAr}
        />
      );
    },
  },
  heading: ({ node, nodesToJSX }) => {
    const Tag = (node.tag as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') || 'h2';
    const text = extractTextFromNode(node).trim();
    const id = nextHeadingId(text);

    if (Tag === 'h2') {
      return React.createElement(
        'div',
        { id: `section-${id}`, className: 'mt-14 mb-6 scroll-mt-36 group/h2' },
        React.createElement(
          'h2',
          {
            id,
            className:
              'text-2xl sm:text-3xl md:text-[2.25rem] font-heading font-bold text-[#0B0B10] tracking-tight leading-[1.14] scroll-mt-36',
          },
          nodesToJSX({ nodes: node.children })
        ),
        React.createElement(
          'svg',
          {
            xmlns: 'http://www.w3.org/2000/svg',
            width: '84',
            height: '14',
            viewBox: '0 0 84 14',
            className: 'mt-3.5 text-[#FF5A1F] block',
            'aria-hidden': 'true',
          },
          React.createElement('path', {
            d: 'M2 7q10-9 20 0t20 0 20 0 20 0',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: '3',
            strokeLinecap: 'round',
          })
        )
      );
    }

    let headingClasses = '';
    switch (Tag) {
      case 'h1':
        headingClasses =
          'text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#0B0B10] tracking-tight leading-[1.08] mt-14 mb-6 scroll-mt-36';
        break;
      case 'h3':
        headingClasses =
          'text-xl sm:text-2xl font-heading font-bold text-[#0B0B10] tracking-tight leading-[1.25] mt-10 mb-4 scroll-mt-36';
        break;
      case 'h4':
        headingClasses =
          'text-lg sm:text-xl font-heading font-semibold text-[#0B0B10] tracking-tight leading-snug mt-8 mb-3 scroll-mt-36';
        break;
      case 'h5':
      case 'h6':
        headingClasses =
          'text-base font-heading font-semibold text-[#0B0B10] tracking-tight leading-snug mt-6 mb-2 scroll-mt-36';
        break;
    }

    return React.createElement(
      Tag,
      { id, className: headingClasses },
      nodesToJSX({ nodes: node.children })
    );
  },
  paragraph: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    const inferredText = extractTextFromNode(node).replace(/\s+/g, ' ').trim();
    if (references.has(inferredText)) {
      return React.createElement('p', {
        'data-reference': true,
        className: 'mb-5 border-b border-slate-200 pb-5 text-base leading-relaxed text-slate-800 [overflow-wrap:anywhere] [&_a]:my-1 [&_a]:block [&_a]:w-fit [&_a]:max-w-full [&_a]:text-sm',
      }, children);
    }
    const inferredLevel =
      node.type === 'paragraph' ? inferredHeadingLevels.get(inferredText) : undefined;
    if (inferredLevel) {
      const id = nextHeadingId(inferredText);
      const Tag = inferredLevel === 3 ? 'h3' : 'h2';
      const headingClasses =
        Tag === 'h3'
          ? 'mt-10 mb-4 scroll-mt-36 font-heading text-xl font-bold tracking-tight text-[#0B0B10] sm:text-2xl'
          : 'mt-14 mb-6 scroll-mt-36 font-heading text-2xl font-bold leading-[1.14] tracking-tight text-[#0B0B10] sm:text-3xl';
      return React.createElement(Tag, { id, className: headingClasses }, children);
    }

    if (!children || (Array.isArray(children) && children.length === 0)) {
      return React.createElement('p', { className: 'mb-4' }, React.createElement('br'));
    }
    return React.createElement(
      'p',
      { className: 'mb-6 font-sans text-[1.125rem] font-normal leading-[1.8] text-[#3B3B44]' },
      children
    );
  },
  list: ({ node, nodesToJSX }) => {
    const isOrdered = node.listType === 'number' || node.tag === 'ol';
    const Tag = isOrdered ? 'ol' : 'ul';
    const listClasses = isOrdered
      ? 'list-decimal list-outside ml-6 rtl:mr-6 rtl:ml-0 mb-8 space-y-2.5 font-sans text-[1.08rem] leading-[1.75] text-[#3B3B44]'
      : 'list-disc list-outside ml-6 rtl:mr-6 rtl:ml-0 mb-8 space-y-2.5 font-sans text-[1.08rem] leading-[1.75] text-[#3B3B44]';

    return React.createElement(
      Tag,
      { className: listClasses },
      nodesToJSX({ nodes: node.children })
    );
  },
  listitem: ({ node, nodesToJSX }) => {
    return React.createElement(
      'li',
      { className: 'pl-1 rtl:pr-1 rtl:pl-0 font-sans' },
      nodesToJSX({ nodes: node.children })
    );
  },
  blockquote: ({ node, nodesToJSX }) => {
    return React.createElement(
      'blockquote',
      {
        className:
          'relative my-10 pt-10 sm:pt-12 font-heading font-semibold text-xl sm:text-2xl text-[#0B0B10] leading-snug pl-4 rtl:pr-4 rtl:pl-0',
      },
      React.createElement(
        'span',
        {
          className:
            'absolute top-0 left-0 rtl:right-0 rtl:left-auto text-7xl sm:text-8xl font-heading font-extrabold text-[#FF5A1F] leading-none select-none pointer-events-none -mt-2 opacity-90',
          'aria-hidden': 'true',
        },
        '“'
      ),
      React.createElement(
        'div',
        { className: 'relative z-10' },
        nodesToJSX({ nodes: node.children })
      )
    );
  },
  link: ({ node, nodesToJSX }) => {
    const fields = (node as any).fields || {};
    const href = fields.url || '#';
    const target = fields.newTab ? '_blank' : undefined;
    const rel = fields.newTab ? 'noopener noreferrer' : undefined;

    return React.createElement(
      'a',
      {
        href,
        target,
        rel,
        className:
          'text-[#C93D07] font-medium underline underline-offset-4 decoration-[#FF5A1F]/50 hover:decoration-[#FF5A1F] hover:text-[#FF5A1F] transition-colors',
      },
      nodesToJSX({ nodes: node.children })
    );
  },
  });
};

export function RichText({ data, className = '', isAr = false }: RichTextProps) {
  if (!data) return null;

  // Case 1: Lexical object
  if (typeof data === 'object' && data.root && Array.isArray(data.root.children)) {
    const normalizedData = normalizePdfWrappedContent(data);
    return (
      <div className={`prose-pontlook max-w-none ${className}`}>
        <LexicalRichText
          data={normalizedData}
          converters={createCustomConverters(isAr, normalizedData)}
          disableContainer={true}
        />
      </div>
    );
  }

  // Case 2: String that might be JSON serialized Lexical state
  if (typeof data === 'string') {
    const trimmed = data.trim();
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed.root && Array.isArray(parsed.root.children)) {
          const normalizedData = normalizePdfWrappedContent(parsed);
          return (
            <div className={`prose-pontlook max-w-none ${className}`}>
              <LexicalRichText
                data={normalizedData}
                converters={createCustomConverters(isAr, normalizedData)}
                disableContainer={true}
              />
            </div>
          );
        }
      } catch {
        // Fall back to plain text handling
      }
    }

    // Case 3: Plain text string fallback
    const paragraphs = data
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) return null;

    return (
      <div className={`prose-pontlook max-w-none ${className}`}>
        {paragraphs.map((p, idx) => (
          <p
            key={idx}
            className="font-sans text-base sm:text-lg text-neutral-700 leading-relaxed font-normal mb-6"
          >
            {p}
          </p>
        ))}
      </div>
    );
  }

  return null;
}
