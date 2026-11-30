import test from 'node:test';
import assert from 'node:assert/strict';
import { getInitialView, getHomeStats, shouldUse3d, fillTemplate } from './home';
import { HOME_COPY } from '../content/homeCopy';
import { STAGE_IDS } from './homeScene';
import { buildPageSeoMetadata } from './seo';
import { LANGUAGE_OPTIONS } from './i18n';
import { LESSONS } from '../content/curriculum';

test('getInitialView sends new learners to home and returning learners to the dashboard', () => {
  assert.equal(getInitialView('', false), 'home');
  assert.equal(getInitialView('', true), 'dashboard');
  assert.equal(getInitialView('?view=home', true), 'home');
  assert.equal(getInitialView('?view=dashboard', false), 'dashboard');
  assert.equal(getInitialView('?view=unknown', false), 'home');
  assert.equal(getInitialView('?view=unknown', true), 'dashboard');
});

test('getInitialView keeps autostart=1 opening a lesson over everything else', () => {
  assert.equal(getInitialView('?autostart=1', false), 'lesson');
  assert.equal(getInitialView('?autostart=1&view=home', true), 'lesson');
  assert.equal(getInitialView('?autostart=0', false), 'home');
});

test('shouldUse3d requires WebGL and respects motion, data saver and low memory', () => {
  const base = { hasWebGL: true, prefersReducedMotion: false, saveData: false };
  assert.equal(shouldUse3d(base), true);
  assert.equal(shouldUse3d({ ...base, deviceMemory: 8 }), true);
  assert.equal(shouldUse3d({ ...base, hasWebGL: false }), false);
  assert.equal(shouldUse3d({ ...base, prefersReducedMotion: true }), false);
  assert.equal(shouldUse3d({ ...base, saveData: true }), false);
  assert.equal(shouldUse3d({ ...base, deviceMemory: 2 }), false);
});

test('fillTemplate replaces known placeholders and leaves unknown ones', () => {
  assert.equal(fillTemplate('{a} of {b}', { a: 1, b: 'x' }), '1 of x');
  assert.equal(fillTemplate('{a} {missing}', { a: 2 }), '2 {missing}');
  assert.equal(fillTemplate('no placeholders', { a: 1 }), 'no placeholders');
});

test('getHomeStats reads real counts from the content modules', () => {
  const stats = getHomeStats();
  assert.equal(stats.lessons, LESSONS.length - 1);
  assert.equal(stats.units, 4);
  assert.ok(stats.cTopics > 0);
  assert.ok(stats.visualizers > 0);
  assert.ok(stats.pyqs > 0);
});

function collectStrings(value: unknown, path: string, out: { path: string; text: string }[]): void {
  if (typeof value === 'string') {
    out.push({ path, text: value });
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => collectStrings(item, `${path}[${i}]`, out));
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => collectStrings(item, `${path}.${key}`, out));
  }
}

test('home copy has the same shape in every language and no empty strings', () => {
  const shape = (lang: 'en' | 'bn' | 'hinglish') => {
    const out: { path: string; text: string }[] = [];
    collectStrings(HOME_COPY[lang], 'copy', out);
    return out;
  };
  const en = shape('en');
  for (const lang of ['bn', 'hinglish'] as const) {
    const other = shape(lang);
    assert.deepEqual(
      other.map((s) => s.path),
      en.map((s) => s.path),
      `${lang} has a different shape`
    );
    other.forEach((s) => assert.ok(s.text.trim().length > 0, `${lang} ${s.path} is empty`));
  }
});

test('home copy translates the headline and every stage, and keeps placeholders intact', () => {
  for (const lang of ['bn', 'hinglish'] as const) {
    assert.notEqual(HOME_COPY[lang].heroTitle, HOME_COPY.en.heroTitle);
    for (const id of STAGE_IDS) {
      assert.notEqual(HOME_COPY[lang].stages[id].body, HOME_COPY.en.stages[id].body);
    }
  }
  for (const lang of ['en', 'bn', 'hinglish'] as const) {
    const copy = HOME_COPY[lang];
    assert.ok(copy.heroLead.includes('{lessons}') && copy.heroLead.includes('{units}'));
    assert.ok(copy.figLabel.includes('{n}'));
    assert.ok(copy.readouts.stack.includes('{value}'));
    assert.ok(copy.readouts.list.includes('{next}'));
    assert.ok(copy.readouts.tree.includes('{left}') && copy.readouts.tree.includes('{right}'));
    assert.equal(copy.stages.stack.kicker.length > 0, true);
    assert.equal(copy.loop.steps.length, 4);
    assert.equal(copy.inside.rows.length, 5);
    assert.equal(copy.notes.items.length, 3);
  }
  assert.equal(LANGUAGE_OPTIONS.length, Object.keys(HOME_COPY).length);
});

test('home SEO metadata fits title and description limits', () => {
  const meta = buildPageSeoMetadata({
    view: 'home',
    lang: 'en',
    origin: 'https://example.com',
    pathname: '/',
  });
  assert.ok(meta.title.length <= 60, `title length ${meta.title.length}`);
  assert.ok(meta.description.length >= 120 && meta.description.length <= 160);
});
