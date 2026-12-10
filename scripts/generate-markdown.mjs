#!/usr/bin/env node

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const MANIFEST = join(DIST, 'seo-manifest.json');

const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);

const REMOVED_TAGS = new Set([
  'audio', 'button', 'canvas', 'embed', 'form', 'iframe', 'img', 'input',
  'link', 'map', 'meta', 'nav', 'noscript', 'object', 'picture', 'script',
  'select', 'source', 'style', 'svg', 'template', 'textarea', 'video',
]);

const REMOVED_CLASSES = new Set([
  'invisible',
  'absolute',
  'sr-only',
]);

const BLOCK_TAGS = new Set([
  'address', 'article', 'aside', 'blockquote', 'details', 'dialog', 'div',
  'dl', 'dt', 'dd', 'fieldset', 'figcaption', 'figure', 'footer', 'h1', 'h2', 'h3',
  'h4', 'h5', 'h6', 'header', 'hgroup', 'hr', 'li', 'main', 'ol', 'p', 'pre',
  'section', 'table', 'ul',
]);

const INLINE_TAGS = new Set([
  'a', 'abbr', 'b', 'bdi', 'bdo', 'br', 'cite', 'code', 'data', 'del', 'dfn',
  'em', 'i', 'img', 'input', 'ins', 'kbd', 'label', 'mark', 'math', 'meter',
  'output', 'picture', 'progress', 'q', 'ruby', 's', 'samp', 'slot', 'small',
  'span', 'strong', 'sub', 'sup', 'svg', 'time', 'u', 'var', 'wbr',
  'path', 'circle', 'line', 'rect', 'polyline', 'polygon', 'defs', 'symbol',
  'use', 'tspan', 'marker', 'mpath',
]);

const NAMED_ENTITIES = {
  amp: '&', apos: "'", bull: '•', copy: '©', gt: '>', hellip: '…',
  ldquo: '“', lsquo: '‘', lt: '<', mdash: '—', middot: '·', nbsp: ' ',
  ndash: '–', quot: '"', rdquo: '”', rsquo: '’', times: '×',
};

function decodeEntities(value) {
  return value.replace(/&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const hex = entity[1].toLowerCase() === 'x';
      const code = Number.parseInt(hex ? entity.slice(2) : entity.slice(1), hex ? 16 : 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function parseAttributes(source) {
  const attributes = {};
  const pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = pattern.exec(source))) {
    const name = match[1].toLowerCase();
    const raw = match[2] ?? match[3] ?? match[4] ?? '';
    attributes[name] = decodeEntities(raw);
  }
  return attributes;
}

function parseHtml(html) {
  const root = { type: 'element', tag: 'root', attrs: {}, children: [] };
  const stack = [root];
  let index = 0;

  const current = () => stack[stack.length - 1];
  const append = (node) => current().children.push(node);
  const addText = (value) => {
    if (!value) return;
    append({ type: 'text', value: decodeEntities(value) });
  };

  while (index < html.length) {
    const lt = html.indexOf('<', index);
    if (lt === -1) {
      addText(html.slice(index));
      break;
    }
    if (lt > index) addText(html.slice(index, lt));

    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4);
      if (end === -1) {
        index = html.length;
        break;
      }
      append({ type: 'comment', value: html.slice(lt + 4, end) });
      index = end + 3;
      continue;
    }

    if (html.startsWith('<!', lt)) {
      const end = html.indexOf('>', lt + 2);
      index = end === -1 ? html.length : end + 1;
      continue;
    }

    if (html.startsWith('</', lt)) {
      const end = html.indexOf('>', lt + 2);
      if (end === -1) break;
      const tag = html.slice(lt + 2, end).trim().toLowerCase();
      for (let i = stack.length - 1; i > 0; i -= 1) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
      index = end + 1;
      continue;
    }

    const end = html.indexOf('>', lt + 1);
    if (end === -1) break;
    let tagSource = html.slice(lt + 1, end);
    const selfClosing = tagSource.endsWith('/');
    if (selfClosing) tagSource = tagSource.slice(0, -1);
    const nameMatch = tagSource.match(/^([a-zA-Z][\w:-]*)/);
    if (!nameMatch) {
      index = end + 1;
      continue;
    }

    const tag = nameMatch[1].toLowerCase();
    const element = {
      type: 'element',
      tag,
      attrs: parseAttributes(tagSource.slice(nameMatch[0].length)),
      children: [],
    };
    append(element);
    index = end + 1;

    if (tag === 'script' || tag === 'style') {
      const close = new RegExp(`</${tag}\\s*>`, 'i');
      const rest = html.slice(index);
      const closeMatch = close.exec(rest);
      if (closeMatch) {
        element.children.push({ type: 'text', value: rest.slice(0, closeMatch.index) });
        index += closeMatch.index + closeMatch[0].length;
      } else {
        element.children.push({ type: 'text', value: rest });
        index = html.length;
      }
      continue;
    }

    if (!selfClosing && !VOID_ELEMENTS.has(tag)) stack.push(element);
  }

  return root;
}

function classList(element) {
  return (element.attrs.class ?? '').split(/\s+/).filter(Boolean);
}

function hasClass(element, name) {
  return classList(element).includes(name);
}

function isRemoved(element) {
  if (element.type !== 'element') return false;
  if (REMOVED_TAGS.has(element.tag)) return true;
  if (element.attrs['aria-hidden'] === 'true') return true;
  if (element.attrs['aria-busy'] === 'true') return true;
  if (element.attrs.id === 'hero-terminal') return true;
  if (element.attrs['aria-label'] === 'Contact on WhatsApp') return true;
  if (['script', 'style', 'noscript'].includes(element.tag)) return true;
  return classList(element).some((name) => REMOVED_CLASSES.has(name));
}

function findFirst(element, predicate) {
  if (element.type === 'element' && predicate(element)) return element;
  if (!element.children) return null;
  for (const child of element.children) {
    const found = findFirst(child, predicate);
    if (found) return found;
  }
  return null;
}

function findAll(element, predicate, results = []) {
  if (element.type === 'element' && predicate(element)) results.push(element);
  if (!element.children) return results;
  for (const child of element.children) findAll(child, predicate, results);
  return results;
}

function textContent(element) {
  if (element.type === 'text') return element.value;
  if (!element.children) return '';
  return element.children.map(textContent).join('');
}

function cleanText(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function escapeInline(value) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/([`*_[\]<>])/g, '\\$1')
    .replace(/\u00a0/g, ' ');
}

function absoluteUrl(href, pagePath, siteUrl) {
  if (!href) return '';
  if (/^(?:[a-z][a-z0-9+.-]*:|#)/i.test(href)) {
    if (href.startsWith('#')) return `${siteUrl}${pagePath}${href}`;
    return href;
  }
  if (href.startsWith('//')) return `https:${href}`;
  if (href.startsWith('/')) return `${siteUrl}${href}`;
  return `${siteUrl}${pagePath.replace(/\/$/, '')}/${href}`;
}

function renderInline(element, context) {
  if (element.type === 'text') {
    return escapeInline(element.value.replace(/\s+/g, ' ').replace(/\u00a0/g, ' '));
  }
  if (element.type !== 'element') return '';
  if (isRemoved(element)) return '';

  if (element.tag === 'br') return '\n';
  if (element.tag === 'strong' || element.tag === 'b') {
    const value = renderChildrenInline(element, context);
    return value ? `**${value}**` : '';
  }
  if (element.tag === 'em' || element.tag === 'i') {
    const value = renderChildrenInline(element, context);
    return value ? `*${value}*` : '';
  }
  if (element.tag === 'del' || element.tag === 's') {
    const value = renderChildrenInline(element, context);
    return value ? `~~${value}~~` : '';
  }
  if (element.tag === 'code') {
    const value = textContent(element);
    if (!value) return '';
    const fence = value.includes('`') ? '``' : '`';
    return `${fence}${value}${fence}`;
  }
  if (element.tag === 'a') {
    const value = renderChildrenInline(element, context);
    const href = absoluteUrl(element.attrs.href, context.pagePath, context.siteUrl);
    if (!href) return value;
    const label = value || cleanText(element.attrs['aria-label'] ?? element.attrs.title ?? '');
    if (!label) return '';
    return `[${label}](${href})`;
  }

  return renderChildrenInline(element, context);
}

function renderChildrenInline(element, context) {
  const value = (element.children ?? [])
    .map((child) => renderInline(child, context))
    .join('')
    .replace(/[ \t]+/g, ' ');
  return value.replace(/ *\n */g, '\n').trim();
}

function isBlockLike(element) {
  if (element.type !== 'element') return false;
  return !INLINE_TAGS.has(element.tag);
}

function renderBlocks(element, context) {
  const blocks = [];
  let inline = '';

  const flush = () => {
    const value = inline.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim();
    if (value) blocks.push(value);
    inline = '';
  };

  for (const child of element.children ?? []) {
    if (child.type === 'text') {
      inline += child.value.replace(/\s+/g, ' ');
      continue;
    }
    if (isRemoved(child)) continue;
    if (isBlockLike(child)) {
      flush();
      const block = renderBlock(child, context);
      if (block) blocks.push(block);
    } else {
      inline += renderInline(child, context);
    }
  }

  flush();
  return blocks.filter(Boolean).join('\n\n');
}

function renderList(element, context) {
  const ordered = element.tag === 'ol';
  const items = element.children.filter((child) => child.type === 'element' && child.tag === 'li');
  return items
    .map((item, index) => {
      const marker = ordered ? `${index + 1}.` : '-';
      const content = renderBlocks(item, context).trim();
      if (!content) return '';
      const lines = content.split('\n');
      const indent = ' '.repeat(marker.length + 1);
      return [
        `${marker} ${lines[0]}`,
        ...lines.slice(1).map((line) => (line ? `${indent}${line}` : '')),
      ].join('\n');
    })
    .filter(Boolean)
    .join('\n');
}

function escapeTableCell(value) {
  return value.replace(/\|/g, '\\|').replace(/\n/g, ' ').trim();
}

function renderTable(element, context) {
  const rows = findAll(element, (child) => child.tag === 'tr');
  if (rows.length === 0) return '';

  const cellsOf = (row) =>
    row.children.filter(
      (child) => child.type === 'element' && (child.tag === 'th' || child.tag === 'td'),
    );
  const headerCells = cellsOf(rows[0]);
  const width = headerCells.length;
  const header = headerCells.map((cell) => escapeTableCell(renderChildrenInline(cell, context)));
  const lines = [
    `| ${header.join(' | ')} |`,
    `| ${header.map(() => '---').join(' | ')} |`,
  ];

  for (const row of rows.slice(1)) {
    const cells = cellsOf(row);
    if (cells.length === 0) continue;
    const values = Array.from({ length: width }, (_, index) => {
      const cell = cells[index];
      return cell ? escapeTableCell(renderChildrenInline(cell, context)) : '';
    });
    lines.push(`| ${values.join(' | ')} |`);
  }

  return lines.join('\n');
}

function renderBlockquote(element, context) {
  const content = renderBlocks(element, context);
  if (!content) return '';
  return content
    .split('\n')
    .map((line) => (line ? `> ${line}` : '>'))
    .join('\n');
}

function renderPre(element) {
  const code = textContent(element).replace(/^\n+|\n+$/g, '');
  const language = element.children.find(
    (child) => child.type === 'element' && child.tag === 'code',
  )?.attrs.class;
  const match = language?.match(/language-([\w-]+)/);
  return `\`\`\`${match?.[1] ?? ''}\n${code}\n\`\`\``;
}

function renderBlock(element, context) {
  if (element.type !== 'element') return '';
  if (/^h[1-6]$/.test(element.tag)) {
    const value = renderChildrenInline(element, context);
    if (!value) return '';
    return `${'#'.repeat(Number(element.tag[1]))} ${value}`;
  }
  if (element.tag === 'p') {
    const value = renderChildrenInline(element, context);
    return value || '';
  }
  if (element.tag === 'ul' || element.tag === 'ol') return renderList(element, context);
  if (element.tag === 'table') return renderTable(element, context);
  if (element.tag === 'blockquote') return renderBlockquote(element, context);
  if (element.tag === 'pre') return renderPre(element);
  if (element.tag === 'hr') return '---';
  return renderBlocks(element, context);
}

function extractJsonLd(html) {
  const blocks = [];
  const pattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html))) {
    const value = match[1].trim();
    if (!value) continue;
    JSON.parse(value);
    blocks.push(value);
  }
  return blocks;
}

function resolveStreamedBoundaries(root) {
  const hidden = new Map();
  for (const element of findAll(
    root,
    (node) => node.type === 'element' && /^S:\d+$/.test(node.attrs.id ?? ''),
  )) {
    hidden.set(element.attrs.id.slice(2), element);
  }
  if (hidden.size === 0) return;

  const consumed = new Set();

  const walk = (node) => {
    if (!node.children) return;
    for (let i = 0; i < node.children.length; i += 1) {
      const child = node.children[i];
      if (child.type === 'element' && child.tag === 'template') {
        const match = /^B:(\d+)$/.exec(child.attrs.id ?? '');
        const segment = match ? hidden.get(match[1]) : null;
        if (segment) {
          let end = i + 1;
          while (end < node.children.length) {
            const candidate = node.children[end];
            if (candidate.type === 'comment' && candidate.value.trim() === '/$') break;
            end += 1;
          }
          const content = segment.children.filter((entry) => !isRemoved(entry));
          node.children.splice(i, end - i + 1, ...content);
          consumed.add(segment);
          i += Math.max(0, content.length - 1);
          continue;
        }
      }
      walk(child);
    }
  };

  walk(root);

  for (const segment of consumed) {
    const parent = findAll(root, (node) => node.children?.includes(segment))[0];
    if (parent) parent.children = parent.children.filter((entry) => entry !== segment);
  }
}

function toMarkdown(html, route) {
  const root = parseHtml(html);
  resolveStreamedBoundaries(root);
  const body = findFirst(root, (element) => element.tag === 'body') ?? root;
  const main = findFirst(body, (element) => element.tag === 'main');
  const contentRoot = main ?? body;
  const context = {
    pagePath: route.path,
    siteUrl: 'https://lanettix101.github.io/lanetting-web',
  };

  const content = renderBlocks(contentRoot, context).replace(/\n{3,}/g, '\n\n').trim();
  const jsonLd = extractJsonLd(html);

  const frontmatter = [
    '---',
    `title: ${JSON.stringify(route.title)}`,
    `description: ${JSON.stringify(route.description)}`,
    `canonical: ${JSON.stringify(`https://lanettix101.github.io/lanetting-web${route.path === '/' ? '/' : route.path}`)}`,
    `lang: ${JSON.stringify(route.lang)}`,
    '---',
  ].join('\n');

  const parts = [frontmatter, content].filter(Boolean);
  if (jsonLd.length > 0) parts.push(['```json', ...jsonLd, '```'].join('\n'));

  return `${parts.join('\n\n')}\n`;
}

function llmsTxt(routes) {
  const lines = [
    '# Lanetting — Web, Automation & AI Solutions',
    '',
    '> Professional portfolio of Eng. Luis Antonio Lanetti R., a full-stack software engineer and automation specialist. Web applications, custom software, infrastructure and AI pipelines.',
    '',
    'This site publishes a Markdown version of every indexable page for agents and language models.',
    '',
    '## Pages',
    '',
  ];

  for (const route of routes) {
    const md = route.markdown;
    if (!md) continue;
    const url = `https://lanettix101.github.io/lanetting-web/${md}`;
    lines.push(`- [${route.title}](${url}): ${route.description}`);
  }

  lines.push('', '## Contact', '', '- Email: lanettix101@gmail.com', '- WhatsApp: https://wa.me/573103032400');
  return `${lines.join('\n')}\n`;
}

if (!existsSync(MANIFEST)) {
  console.error('markdown: falta dist/seo-manifest.json. Ejecuta el build y el prerender antes.');
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
const generated = [];

for (const route of manifest.routes) {
  if (route.noindex || !route.markdown) continue;

  const source = join(DIST, route.html);
  if (!existsSync(source)) {
    console.error(`markdown: falta ${source}`);
    process.exitCode = 1;
    continue;
  }

  const markdown = toMarkdown(readFileSync(source, 'utf8'), route);
  writeFileSync(join(DIST, route.markdown), markdown);
  generated.push(route);

  const bytes = Buffer.byteLength(markdown, 'utf8');
  const words = markdown.split(/\s+/).filter(Boolean).length;
  console.log(`markdown: ${route.markdown} (${bytes} B, ${words} palabras, ~${Math.ceil(bytes / 4)} tokens)`);
}

writeFileSync(join(DIST, 'llms.txt'), llmsTxt(generated));
console.log(`markdown: llms.txt (${generated.length} rutas)`);
