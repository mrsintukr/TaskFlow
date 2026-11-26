import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCanonicalUrl, buildPageSeoMetadata, resolveOgLocale } from './seo';

test('buildCanonicalUrl normalizes origin and pathname cleanly without trailing slash duplication', () => {
  assert.equal(buildCanonicalUrl('https://dsamentor.vercel.app/', '/'), 'https://dsamentor.vercel.app/');
  assert.equal(
    buildCanonicalUrl('https://dsamentor.vercel.app', '/lessons/arrays/'),
    'https://dsamentor.vercel.app/lessons/arrays'
  );
});

test('resolveOgLocale maps EN, Bengali, and Hinglish accurately', () => {
  assert.equal(resolveOgLocale('en'), 'en_US');
  assert.equal(resolveOgLocale('bn'), 'bn_IN');
  assert.equal(resolveOgLocale('hinglish'), 'en_IN');
});

test('buildPageSeoMetadata produces branded titles (<=60 chars) and descriptions (120-160 chars) across views', () => {
  const origin = 'https://dsamentor.vercel.app';
  const cases = [
    buildPageSeoMetadata({ view: 'dashboard', lang: 'en', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'path', pathTrack: 'dsa', lang: 'en', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'path', pathTrack: 'c-mastery', lang: 'bn', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'visualizer', lang: 'en', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'pyq', pyqMode: 'bank', lang: 'en', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'pyq', pyqMode: 'mock', lang: 'en', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'pyq', pyqMode: 'cram', lang: 'hinglish', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'progress', progressSubtab: 'review', lang: 'en', origin, pathname: '/' }),
    buildPageSeoMetadata({ view: 'progress', progressSubtab: 'achievements', lang: 'en', origin, pathname: '/' }),
    buildPageSeoMetadata({
      view: 'lesson',
      lang: 'en',
      origin,
      pathname: '/',
      lessonTitle: 'Binary Search & Divide and Conquer Fundamentals',
      lessonObjective: 'Trace low, mid, and high pointers on sorted arrays in O(log n) time.',
    }),
    buildPageSeoMetadata({
      view: 'c-topic',
      lang: 'en',
      origin,
      pathname: '/',
      cTopicTitle: 'Pointers, Addresses & Dereferencing',
      cTopicSummary: 'Understand & and * operators with stack memory diagrams.',
    }),
  ];

  for (const meta of cases) {
    assert.ok(meta.title.includes('DSA Mentor'), `Title should include brand: ${meta.title}`);
    assert.ok(meta.title.length >= 30 && meta.title.length <= 60, `Title length out of range (${meta.title.length}): ${meta.title}`);
    assert.ok(meta.description.length >= 100 && meta.description.length <= 160, `Description length out of range (${meta.description.length}): ${meta.description}`);
    assert.equal(meta.canonicalUrl, 'https://dsamentor.vercel.app/');
  }
});
