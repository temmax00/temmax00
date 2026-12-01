import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPair, normalizeLink } from './check-readmes.mjs';

const pair = (en, th, opts = {}) => checkPair(en, th, { exists: () => true, ...opts });

test('identical structure passes', () => {
  const en = '# A\n\n## About me\n\n<img src="https://img.shields.io/x.svg" alt="x">\n';
  assert.equal(pair(en, en).ok, true);
});

test('heading missing in TH fails', () => {
  const en = '# A\n\n## About me\n\n## Connect\n';
  const th = '# A\n\n## เชื่อมต่อ\n';
  const r = pair(en, th);
  assert.equal(r.ok, false);
  assert.match(r.problems.join('\n'), /heading/);
});

test('image count differs fails', () => {
  const en = '# A\n\n## X\n\n<img src="https://a/1.svg" alt="1"><img src="https://a/2.svg" alt="2">\n';
  const th = '# A\n\n## X\n\n<img src="https://a/1.svg" alt="1">\n';
  assert.equal(pair(en, th).ok, false);
});

test('link only in EN fails', () => {
  const en = '# A\n\n## X\n\n<a href="https://gitlab.com/me"><img src="https://i/1.svg" alt="GitLab"></a>\n';
  const th = '# A\n\n## X\n\n<img src="https://i/1.svg" alt="GitLab">\n';
  const r = pair(en, th);
  assert.equal(r.ok, false);
  assert.match(r.problems.join('\n'), /gitlab\.com/);
});

test('typing svg with different query text is the same link', () => {
  const en = '# A\n\n## X\n\n<img src="https://readme-typing-svg.demolab.com?lines=hello" alt="hi">\n';
  const th = '# A\n\n## X\n\n<img src="https://readme-typing-svg.demolab.com?lines=สวัสดี&font=Kanit" alt="hi">\n';
  assert.equal(pair(en, th).ok, true);
});

test('language switcher pair is exempt', () => {
  const en = '# A\n\n<a href="README.th.md">ภาษาไทย</a>\n';
  const th = '# A\n\n<a href="README.md">English</a>\n';
  assert.equal(pair(en, th).ok, true);
});

test('missing relative target fails', () => {
  const en = '# A\n\n<a href="gone.md">x</a>\n';
  const r = pair(en, en, { exists: () => false });
  assert.equal(r.ok, false);
  assert.match(r.problems.join('\n'), /gone\.md/);
});

test('placeholder without checklist entry fails, with entry passes', () => {
  const en = '# A\n\n<a href="#" aria-label="GitLab"><img src="https://i/1.svg" alt="GitLab"></a>\n';
  assert.equal(pair(en, en, { checklistText: '' }).ok, false);
  const checklist = '| 1 | GitLab | Connect | ⬜ |\n';
  assert.equal(pair(en, en, { checklistText: checklist }).ok, true);
});

test('image without alt fails', () => {
  const en = '# A\n\n<img src="https://i/1.svg">\n';
  assert.equal(pair(en, en).ok, false);
});

test('normalizeLink strips query and resolves relative', () => {
  assert.equal(normalizeLink('https://A.example/x.svg?a=1#b'), 'a.example/x.svg');
  assert.equal(normalizeLink('README.th.md'), 'github.com/temmax00/temmax00/blob/main/README.th.md');
  assert.equal(normalizeLink('#anchor'), null);
});

test('markdown image counts toward structure', () => {
  const en = '# A\n\n## X\n\n![shot](https://a/1.svg)\n';
  const th = '# A\n\n## X\n\n';
  assert.equal(pair(en, th).ok, false);
});

test('markdown image without alt fails, with alt passes', () => {
  const bare = '# A\n\n## X\n\n![](https://a/1.svg)\n';
  assert.equal(pair(bare, bare).ok, false);
  const withAlt = '# A\n\n## X\n\n![screenshot](https://a/1.svg)\n';
  assert.equal(pair(withAlt, withAlt).ok, true);
});

test('reference-style links are rejected, not ignored', () => {
  const en = '# A\n\n## X\n\n[docs][ref]\n\n[ref]: https://docs.example.org/guide\n';
  const r = pair(en, en);
  assert.equal(r.ok, false);
  assert.match(r.problems.join('\n'), /reference/);
});

test('srcset keeps every descriptor url', () => {
  const en = '# A\n\n## X\n\n<img src="https://a/1.svg" srcset="https://a/1.svg 1x, https://a/2.svg 2x" alt="shot">\n';
  const th = '# A\n\n## X\n\n<img src="https://a/1.svg" alt="shot">\n';
  assert.equal(pair(en, th).ok, false);
});

test('single-quoted attributes are parsed', () => {
  const en = "# A\n\n## X\n\n<img src='https://a/1.svg' alt='shot'>\n";
  assert.equal(pair(en, en).ok, true);
  const th = '# A\n\n## X\n\n<img src="https://a/1.svg" alt="shot">\n';
  assert.equal(pair(en, th).ok, true);
});

test('anchor-only links are ignored but empty # is not', () => {
  const en = '# A\n\n## X\n\n[top](#install)\n';
  assert.equal(pair(en, en).ok, true);
  const bad = '# A\n\n## X\n\n<a href="#">x</a>\n';
  assert.equal(pair(bad, bad).ok, false);
});

test('example.com links are rejected', () => {
  const en = '# A\n\n## X\n\n<a href="https://www.example.com/page">x</a>\n';
  assert.equal(pair(en, en).ok, false);
});

test('table count mismatch fails', () => {
  const en = '# A\n\n## X\n\n| a | b |\n|---|---|\n| 1 | 2 |\n';
  const th = '# A\n\n## X\n\n';
  assert.equal(pair(en, th).ok, false);
});

test('empty alt allowed only for decorative capsule-render images', () => {
  const wave = '# A\n\n## X\n\n<img src="https://capsule-render.vercel.app/api?type=waving" alt="">\n';
  assert.equal(pair(wave, wave).ok, true);
  const other = '# A\n\n## X\n\n<img src="https://a/1.svg" alt="">\n';
  assert.equal(pair(other, other).ok, false);
});

test('heading directly after an HTML block is swallowed and fails', () => {
  const bad = '# A\n\n<p>intro</p>\n---\n## X\n';
  const r = pair(bad, bad);
  assert.equal(r.ok, false);
  assert.match(r.problems.join('\n'), /HTML block/);
  const good = '# A\n\n<p>intro</p>\n\n---\n\n## X\n';
  assert.equal(pair(good, good).ok, true);
});
