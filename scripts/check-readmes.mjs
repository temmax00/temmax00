#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const SLUG = 'temmax00/temmax00';
export const BASE = `github.com/${SLUG}/blob/main/`;
export const EXEMPT = new Set([`${BASE}README.md`, `${BASE}README.th.md`]);

const HEADING = /^(#{1,6})\s+(.*\S)\s*$/;
const TABLE_SEP = /^\s*\|[\s:|-]+\|\s*$/;
const ABSOLUTE = /^[a-z][a-z0-9+.-]*:/i;
const DECORATIVE = /capsule-render\.vercel\.app/i;

export function normalizeLink(raw, slug = SLUG) {
  const value = String(raw ?? '').trim();
  if (!value) return null;
  if (value === '#') return 'placeholder';
  if (value.startsWith('#')) return null;
  if (/^mailto:/i.test(value)) return 'mailto:' + value.slice(7).toLowerCase();
  if (ABSOLUTE.test(value)) {
    try {
      const url = new URL(value);
      const host = url.host.toLowerCase();
      return `${host}${url.pathname}`.replace(/\/+$/, '') || host;
    } catch {
      return value;
    }
  }
  const clean = value
    .replace(/^\.?\//, '')
    .replace(/^\/+/, '')
    .split('#')[0]
    .split('?')[0];
  return `${BASE}${clean}`;
}

function getAttr(attrs, name) {
  const quoted = new RegExp(`(?:^|\\s)${name}\\s*=\\s*"([^"]*)"`, 'i');
  const single = new RegExp(`(?:^|\\s)${name}\\s*=\\s*'([^']*)'`, 'i');
  const m = attrs.match(quoted) || attrs.match(single);
  return m ? m[1] : null;
}

export function parseReadme(text) {
  const headings = [{ level: 0, imgs: 0, sources: 0, tables: 0 }];
  const links = [];
  const images = [];
  const unsupported = [];
  // An HTML block ends only at a blank line; a heading inside one is rendered
  // as literal text, not as a heading (GitHub markdown behaves this way).
  const HTML_BLOCK =
    /^\s{0,3}<(p|div|h[1-6]|img|a|table|ul|ol|pre|blockquote|section|article|center|picture|source|span|br|hr)\b/i;
  let inHtmlBlock = false;

  for (const line of String(text).split('\n')) {
    if (line.trim() === '') inHtmlBlock = false;

    const h = line.match(HEADING);
    if (h) {
      if (inHtmlBlock) {
        unsupported.push(`heading swallowed into HTML block: ${line.trim()}`);
      }
      headings.push({ level: h[1].length, imgs: 0, sources: 0, tables: 0 });
      continue;
    }

    if (HTML_BLOCK.test(line)) inHtmlBlock = true;

    const section = headings[headings.length - 1];
    section.imgs += (line.match(/<img\b/gi) || []).length;
    section.sources += (line.match(/<source\b/gi) || []).length;
    if (TABLE_SEP.test(line)) section.tables += 1;

    // Reference-style links/images cannot be resolved without a definition
    // pass, so they are rejected loudly instead of being silently skipped.
    if (/^\s{0,3}\[[^\]]+\]:\s*\S+/.test(line)) {
      unsupported.push(`reference-style definition: ${line.trim()}`);
    } else if (/\[[^\]]*\]\[[^\]]*\]/.test(line)) {
      unsupported.push(`reference-style link: ${line.trim()}`);
    }

    for (const m of line.matchAll(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g)) {
      const isImage = m[1] === '!';
      const label = m[2] || null;
      if (isImage) {
        section.imgs += 1;
        images.push({ alt: m[2], src: m[3] });
      }
      links.push({ raw: m[3], key: normalizeLink(m[3]), label });
    }

    for (const m of line.matchAll(/<(a|img|source)\b([^>]*)>/gi)) {
      const tag = m[1].toLowerCase();
      const attrs = m[2];
      const label = getAttr(attrs, 'aria-label') || getAttr(attrs, 'alt');

      if (tag === 'a') {
        const href = getAttr(attrs, 'href');
        if (href !== null) links.push({ raw: href, key: normalizeLink(href), label });
      }

      if (tag === 'img') {
        const src = getAttr(attrs, 'src');
        images.push({ alt: getAttr(attrs, 'alt'), src });
        if (src !== null) links.push({ raw: src, key: normalizeLink(src), label });
      }

      const srcset = getAttr(attrs, 'srcset');
      if (srcset) {
        for (const part of srcset.split(',')) {
          const url = part.trim().split(/\s+/)[0];
          if (url) links.push({ raw: url, key: normalizeLink(url), label });
        }
      }
    }
  }

  return { headings, links, images, unsupported };
}

export function checkPair(enText, thText, opts = {}) {
  const { checklistText = '', exists = () => true } = opts;
  const en = parseReadme(enText);
  const th = parseReadme(thText);
  const problems = [];

  const signature = (doc) =>
    doc.headings.map((h) => `${h.level}/${h.imgs}/${h.sources}/${h.tables}`);
  const enSig = signature(en);
  const thSig = signature(th);
  const sections = Math.max(enSig.length, thSig.length);
  for (let i = 0; i < sections; i += 1) {
    if (enSig[i] !== thSig[i]) {
      problems.push(
        `heading #${i} differs: EN=${enSig[i] ?? 'missing'} TH=${thSig[i] ?? 'missing'}`,
      );
    }
  }

  const kept = (doc) => doc.links.filter((l) => l.key && !EXEMPT.has(l.key));
  const enLinks = kept(en);
  const thLinks = kept(th);
  const links = Math.max(enLinks.length, thLinks.length);
  for (let i = 0; i < links; i += 1) {
    const x = enLinks[i]?.key;
    const y = thLinks[i]?.key;
    if (x !== y) {
      problems.push(`link #${i} differs: EN=${x ?? 'missing'} TH=${y ?? 'missing'}`);
    }
  }

  const platforms = new Set(
    [...String(checklistText).matchAll(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/gm)].map((m) => m[1]),
  );

  for (const [name, doc] of [
    ['EN', en],
    ['TH', th],
  ]) {
    for (const item of doc.unsupported) {
      problems.push(`${name}: unsupported markdown ${item}`);
    }

    for (const link of doc.links) {
      const raw = link.raw ?? '';
      if (raw === '#' || raw.startsWith('#') || ABSOLUTE.test(raw)) continue;
      const target = raw.split('#')[0].split('?')[0];
      if (!exists(target)) problems.push(`${name}: missing relative link target: ${target}`);
    }

    for (const link of doc.links) {
      if (link.key !== 'placeholder') continue;
      if (!link.label) {
        problems.push(`${name}: placeholder # without aria-label`);
      } else if (!platforms.has(link.label)) {
        problems.push(`${name}: placeholder # (${link.label}) not listed in checklist.md`);
      }
    }

    for (const image of doc.images) {
      if (image.alt === null) {
        problems.push(`${name}: image without alt: ${image.src ?? '(no src)'}`);
      } else if (image.alt.trim() === '' && !DECORATIVE.test(image.src ?? '')) {
        problems.push(`${name}: image with empty alt: ${image.src ?? '(no src)'}`);
      }
    }
  }

  for (const link of [...en.links, ...th.links]) {
    if (link.key && /(^|\.)example\.com/.test(link.key)) {
      problems.push(`link uses example.com: ${link.raw}`);
    }
  }

  return { ok: problems.length === 0, problems, links: enLinks.length };
}

function main() {
  const root = process.cwd();
  const read = (file) => {
    try {
      return fs.readFileSync(path.join(root, file), 'utf8');
    } catch {
      return null;
    }
  };

  const en = read('README.md');
  const th = read('README.th.md');
  if (en === null || th === null) {
    console.error('✗ README.md or README.th.md not found');
    process.exit(1);
  }

  const result = checkPair(en, th, {
    checklistText: read('checklist.md') ?? '',
    exists: (target) => fs.existsSync(path.join(root, decodeURIComponent(target))),
  });

  if (result.ok) {
    console.log(`parity: OK (${result.links} links)`);
    return;
  }

  for (const problem of result.problems) console.error(`✗ ${problem}`);
  console.error(`parity: FAIL (${result.problems.length} problems)`);
  process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
