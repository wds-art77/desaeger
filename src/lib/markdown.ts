// Markdown of the fiches, rendered to HTML at build time.
//
// The live site renders the same Markdown in the browser (CommonMark, no extensions) and gives each
// element the classes below. The same parser family is used here, so the output has the same
// structure. The text itself is never touched: no typographic replacement, no added punctuation.

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';

type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const NAVY = 'color:var(--primary-dark)';
const LINK_CLASS = 'underline underline-offset-4 decoration-slate-300 hover:decoration-slate-600';

const el = (tagName: string, properties: Record<string, unknown>, children: Node[] = []): Node => ({
  type: 'element',
  tagName,
  properties,
  children,
});

// Only these link schemes are kept, as on the live site. Relative addresses are kept too.
const SAFE_PROTOCOL = /^(https?|ircs?|mailto|xmpp)$/i;
function safeUrl(value: string): string {
  const colon = value.indexOf(':');
  const question = value.indexOf('?');
  const hash = value.indexOf('#');
  const slash = value.indexOf('/');
  if (
    colon === -1 ||
    (slash !== -1 && colon > slash) ||
    (question !== -1 && colon > question) ||
    (hash !== -1 && colon > hash) ||
    SAFE_PROTOCOL.test(value.slice(0, colon))
  ) {
    return value;
  }
  return '';
}

export interface MarkdownOptions {
  /** Rewrites an address inside the site, for example to the Dutch or English version of a fiche. */
  internalHref?: (href: string) => string;
}

function style(node: Node, options: MarkdownOptions): Node {
  if (node.type === 'raw') return { type: 'text', value: node.value ?? '' };
  if (node.type !== 'element') return node;
  const children = (node.children ?? []).map((child) => style(child, options));
  const props = { ...(node.properties ?? {}) };
  switch (node.tagName) {
    case 'h2':
      return el('h2', { className: ['mt-9', 'mb-3', 'text-lg', 'sm:text-xl', 'font-normal', 'leading-snug'], style: NAVY }, children);
    case 'h3':
      return el('h3', { className: ['mt-6', 'mb-2', 'text-base', 'font-normal', 'leading-snug'], style: NAVY }, children);
    case 'p':
      return el('p', { className: ['mb-4', 'text-slate-600', 'font-light', 'leading-relaxed'] }, children);
    case 'ul':
      return el('ul', { className: ['mb-4', 'space-y-2'] }, children);
    case 'ol':
      return el('ol', { className: ['mb-4', 'space-y-2', 'list-decimal', 'pl-5'] }, children);
    case 'li':
      return el('li', { className: ['flex', 'items-start', 'gap-2'] }, [
        el('span', { style: NAVY, className: ['mt-2', 'w-1.5', 'h-1.5', 'rounded-full', 'bg-current', 'flex-shrink-0'] }),
        el('span', { className: ['flex-1'] }, children),
      ]);
    case 'strong':
      return el('strong', { className: ['font-normal'], style: NAVY }, children);
    case 'blockquote':
      return el('blockquote', { className: ['my-5', 'border-l-2', 'pl-4', 'text-slate-500', 'italic'], style: 'border-color:#d4af37' }, children);
    case 'hr':
      return el('hr', { className: ['my-8', 'border-slate-200'] });
    case 'a': {
      const href = safeUrl(String(props.href ?? ''));
      if (href.startsWith('/')) {
        return el('a', { className: LINK_CLASS.split(' '), style: NAVY, href: options.internalHref ? options.internalHref(href) : href }, children);
      }
      return el('a', { href, target: '_blank', rel: ['noopener', 'noreferrer'], className: LINK_CLASS.split(' '), style: NAVY }, children);
    }
    case 'img':
      if (typeof props.src === 'string') props.src = safeUrl(props.src);
      return el('img', props, children);
    default:
      return el(node.tagName!, props, children);
  }
}

function plugin(options: MarkdownOptions) {
  return () => (tree: Node) => {
    tree.children = (tree.children ?? []).map((child) => style(child, options));
  };
}

export function renderMarkdown(markdown: string | null | undefined, options: MarkdownOptions = {}): string {
  const file = unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(plugin(options) as never)
    .use(rehypeStringify)
    .processSync(markdown || '');
  return String(file);
}
