import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANGUAGE_OPTIONS,
  UI_STRINGS,
  localizeStageLabel,
  parseLanguage,
} from './i18n';
import {
  getLocalizedCourseMeta,
  getLocalizedLesson,
  getLocalizedStepOverlay,
  getLocalizedUnit,
  getLocalizedVisualizer,
} from '../content/localizedContent';
import { CURRICULUM_STAGES, LESSONS } from '../content/curriculum';
import { VISUALIZER_TEMPLATES } from '../content/visualizers';
import { AppLanguage, TutorRequestSchema } from '../types/curriculum';

const LANGUAGES: AppLanguage[] = ['en', 'bn', 'hinglish'];

test('parseLanguage resolves supported codes and safely falls back to en', () => {
  assert.equal(parseLanguage('en'), 'en');
  assert.equal(parseLanguage('bn'), 'bn');
  assert.equal(parseLanguage('hinglish'), 'hinglish');
  assert.equal(parseLanguage('fr'), 'en');
  assert.equal(parseLanguage(''), 'en');
  assert.equal(parseLanguage(null), 'en');
  assert.equal(parseLanguage(undefined), 'en');
});

test('LANGUAGE_OPTIONS exposes English, Bengali, and Hinglish with valid htmlLang', () => {
  assert.deepEqual(
    LANGUAGE_OPTIONS.map((o) => o.code),
    ['en', 'bn', 'hinglish']
  );
  const byCode = Object.fromEntries(LANGUAGE_OPTIONS.map((o) => [o.code, o]));
  assert.equal(byCode.en.htmlLang, 'en');
  assert.equal(byCode.bn.htmlLang, 'bn');
  assert.equal(byCode.hinglish.htmlLang, 'en-IN');
});

test('TutorRequestSchema accepts language field and rejects unknown language values', () => {
  const basePayload = {
    lessonId: 'unit1-basics-ops',
    stepId: 'u1-1-connect',
    mode: 'ask_question' as const,
    learnerQuestion: 'What is an ADT?',
  };

  for (const lang of LANGUAGES) {
    const res = TutorRequestSchema.safeParse({ ...basePayload, language: lang });
    assert.equal(res.success, true, `Expected TutorRequestSchema to accept language=${lang}`);
  }

  const omitted = TutorRequestSchema.safeParse(basePayload);
  assert.equal(omitted.success, true, 'Expected language to be optional');

  const invalid = TutorRequestSchema.safeParse({ ...basePayload, language: 'es' });
  assert.equal(invalid.success, false, 'Expected TutorRequestSchema to reject unsupported language');
});

test('UI_STRINGS has identical top-level sections and non-empty strings across en, bn, hinglish', () => {
  const enKeys = Object.keys(UI_STRINGS.en).sort();
  for (const lang of LANGUAGES) {
    assert.deepEqual(Object.keys(UI_STRINGS[lang]).sort(), enKeys);
    assert.ok(UI_STRINGS[lang].dashboard.heroTitle.trim().length > 0);
    assert.ok(UI_STRINGS[lang].nav.dashboard.trim().length > 0);
    assert.ok(UI_STRINGS[lang].mentor.askPlaceholder.trim().length > 0);
    assert.ok(UI_STRINGS[lang].review.title.trim().length > 0);
  }
  assert.notEqual(UI_STRINGS.bn.dashboard.heroTitle, UI_STRINGS.en.dashboard.heroTitle);
  assert.notEqual(UI_STRINGS.hinglish.dashboard.heroTitle, UI_STRINGS.en.dashboard.heroTitle);
});

test('localizeStageLabel translates core stage badges across languages', () => {
  for (const label of ['Explain', 'Demonstrate', 'Trace', 'Checkpoint']) {
    assert.ok(localizeStageLabel(label, 'en').length > 0);
    assert.ok(localizeStageLabel(label, 'bn').length > 0);
    assert.ok(localizeStageLabel(label, 'hinglish').length > 0);
  }
  assert.equal(localizeStageLabel('UnknownLabel', 'bn'), 'UnknownLabel');
});

test('localizedContent covers COURSE_META, all 5 curriculum stages, all 22 lessons, and all 10 visualizers in bn and hinglish', () => {
  assert.equal(CURRICULUM_STAGES.length, 5);
  assert.equal(LESSONS.length, 22);
  assert.equal(VISUALIZER_TEMPLATES.length, 10);

  for (const lang of ['bn', 'hinglish'] as const) {
    const meta = getLocalizedCourseMeta(lang);
    assert.equal(meta.code, 'PCC-CS301');
    assert.equal(meta.objectives.length, 3);
    assert.equal(meta.prerequisites.length, 2);

    for (const stage of CURRICULUM_STAGES) {
      const locUnit = getLocalizedUnit(stage, lang);
      assert.ok(locUnit.title.trim().length > 0, `Missing unit title for ${stage.id} in ${lang}`);
      assert.ok(
        locUnit.description.trim().length > 0,
        `Missing unit description for ${stage.id} in ${lang}`
      );
      assert.notEqual(
        locUnit.description,
        stage.description,
        `Unit ${stage.id} fell back to English in ${lang}`
      );
    }

    for (const lesson of LESSONS) {
      const locLesson = getLocalizedLesson(lesson, lang);
      assert.ok(locLesson.title.trim().length > 0, `Missing lesson title for ${lesson.id} in ${lang}`);
      assert.ok(
        locLesson.learningObjective.trim().length > 0,
        `Missing objective for ${lesson.id} in ${lang}`
      );
      assert.ok(
        locLesson.studyNote.trim().length > 15,
        `Missing studyNote for ${lesson.id} in ${lang}`
      );
      assert.notEqual(
        locLesson.learningObjective,
        lesson.learningObjective,
        `Lesson ${lesson.id} fell back to English in ${lang}`
      );
    }

    for (const tpl of VISUALIZER_TEMPLATES) {
      const locTpl = getLocalizedVisualizer(tpl, lang);
      assert.ok(locTpl.title.trim().length > 0, `Missing visualizer title for ${tpl.id} in ${lang}`);
      assert.notEqual(
        locTpl.description,
        tpl.description,
        `Visualizer ${tpl.id} fell back to English in ${lang}`
      );
    }
  }

  assert.equal(getLocalizedStepOverlay('u1-1-connect', 'en'), null);
  assert.ok(getLocalizedStepOverlay('u1-1-connect', 'bn')?.title);
  assert.ok(getLocalizedStepOverlay('u1-1-connect', 'hinglish')?.title);
});
