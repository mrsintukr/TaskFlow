import React, { useEffect, useState } from 'react';
import { AlertCircle, BookOpen, HelpCircle, Loader2, Send } from 'lucide-react';
import {
  AttemptRecord,
  Lesson,
  LessonStep,
  TutorResponse,
} from '../types/curriculum';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedStepOverlay } from '../content/localizedContent';
import { CodeBlock } from './CodeBlock';

interface MentorPanelProps {
  lesson: Lesson;
  step: LessonStep;
  recentAttempts: AttemptRecord[];
  lastWrongAnswer?: string;
  currentCode?: string;
  onHintUsed: () => void;
  onOpenPrerequisite: () => void;
  onOpenVisualizer: () => void;
}

export const MentorPanel: React.FC<MentorPanelProps> = ({
  lesson,
  step,
  recentAttempts,
  lastWrongAnswer,
  currentCode,
  onHintUsed,
  onOpenPrerequisite,
  onOpenVisualizer,
}) => {
  const { lang, t } = useLanguage();
  const stepOverlay = getLocalizedStepOverlay(step.id, lang);

  const [activeTab, setActiveTab] = useState<'context' | 'tutor'>('context');
  const [questionInput, setQuestionInput] = useState('');
  const [hintLevel, setHintLevel] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [tutorReply, setTutorReply] = useState<TutorResponse | null>(null);

  useEffect(() => {
    setTutorReply(null);
    setErrorMsg(null);
    setHintLevel(1);
    setQuestionInput('');
  }, [lesson.id, step.id]);

  const builtInHint =
    stepOverlay?.hint ??
    ('hint' in step
      ? step.hint
      : 'hints' in step
        ? step.hints[Math.min(hintLevel - 1, step.hints.length - 1)]
        : null);

  async function requestTutor(
    mode: 'hint' | 'explain_simpler' | 'explain_wrong' | 'ask_question',
    customQuestion?: string
  ) {
    setLoading(true);
    setErrorMsg(null);
    if (mode === 'hint') {
      onHintUsed();
    }

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: lesson.id,
          stepId: step.id,
          mode,
          language: lang,
          hintLevel: mode === 'hint' ? hintLevel : undefined,
          learnerQuestion: customQuestion?.trim() || undefined,
          learnerAnswer: lastWrongAnswer || undefined,
          learnerCode: currentCode || undefined,
          recentAttempts: recentAttempts.slice(-5).map((a) => ({
            stepId: a.stepId,
            answer: a.answer,
            isCorrect: a.isCorrect,
          })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrorMsg(
          typeof data.error === 'string'
            ? data.error
            : t.mentor.unavailableError
        );
        return;
      }

      setTutorReply(data as TutorResponse);
      if (mode === 'hint' && hintLevel < 3) {
        setHintLevel((h) => h + 1);
      }
      if (mode === 'ask_question') {
        setQuestionInput('');
      }
    } catch {
      setErrorMsg(t.mentor.networkError);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionInput.trim() || loading) return;
    requestTutor('ask_question', questionInput);
  };

  return (
    <aside
      className="rounded-lg border border-slate-200 bg-white overflow-hidden"
      aria-label="Lesson context and mentor assistance"
    >
      {/* Segmented Tab Header */}
      <div className="p-2 border-b border-slate-200 bg-slate-50/70">
        <div className="grid grid-cols-2 gap-1 p-0.5 rounded-md bg-slate-200/60" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'context'}
            onClick={() => setActiveTab('context')}
            className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'context'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t.mentor.tabContext}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tutor'}
            onClick={() => setActiveTab('tutor')}
            className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'tutor'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.mentor.tabTutor}</span>
          </button>
        </div>
      </div>

      {activeTab === 'context' ? (
        <div className="p-5 space-y-6">
          {/* Current Lesson Reference Code or Non-Spoiling Syntax Checklist */}
          {step.type === 'coding_exercise' ? (
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold text-slate-500">
                {t.mentor.cSyntaxReminder}
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                <li>{t.mentor.syntaxRule1}</li>
                <li>{t.mentor.syntaxRule2}</li>
                <li>{t.mentor.syntaxRule3}</li>
              </ul>
            </div>
          ) : (
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold text-slate-500">
                {t.mentor.lessonRefCode}
              </h3>
              <CodeBlock code={lesson.referenceCode} compact />
            </div>
          )}

          {/* Key Terms */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-500">
              {t.mentor.keyTermsTitle}
            </h3>
            <dl className="space-y-3">
              {lesson.keyTerms.map((item) => (
                <div key={item.term}>
                  <dt className="text-sm font-semibold text-slate-900">{item.term}</dt>
                  <dd className="text-xs leading-relaxed text-slate-600 mt-0.5">
                    {item.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      ) : (
        <div className="p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">
              {t.mentor.contextualMentor}
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              {t.mentor.groundedPrefix}
              <span className="font-medium text-slate-800">
                {stepOverlay?.title ?? step.title}
              </span>
              {t.mentor.groundedSuffix}
            </p>
          </div>

          {/* Quick Contextual Actions */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => requestTutor('explain_simpler')}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {t.mentor.explainSimpler}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => requestTutor('hint')}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {t.mentor.giveHint(hintLevel)}
            </button>
            {lastWrongAnswer && (
              <button
                type="button"
                disabled={loading}
                onClick={() => requestTutor('explain_wrong')}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {t.mentor.whyWrong}
              </button>
            )}
          </div>

          {/* Question Input */}
          <form onSubmit={handleSubmitQuestion} className="space-y-2">
            <label htmlFor="mentor-question" className="sr-only">
              {t.mentor.askPlaceholder}
            </label>
            <div className="flex gap-2">
              <input
                id="mentor-question"
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder={t.mentor.askPlaceholder}
                maxLength={400}
                className="flex-1 min-w-0 px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8]"
              />
              <button
                type="submit"
                disabled={loading || !questionInput.trim()}
                aria-label="Send question to mentor"
                className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </form>

          {/* Loading State */}
          {loading && (
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600 flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-500" />
              <span>{t.mentor.preparing}</span>
            </div>
          )}

          {/* Error State with Honest Curriculum Fallback */}
          {errorMsg && !loading && (
            <div className="p-3.5 rounded-lg border border-amber-200 bg-amber-50/60 space-y-2">
              <div className="flex items-start gap-2 text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                <p>{errorMsg}</p>
              </div>
              {builtInHint && (
                <div className="pt-2 border-t border-amber-200/70 text-xs text-slate-800">
                  <span className="font-semibold">{t.mentor.builtInHint} </span>
                  {builtInHint}
                </div>
              )}
            </div>
          )}

          {/* Structured Tutor Response */}
          {tutorReply && !loading && (
            <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-3 text-sm">
              <p className="text-slate-800 leading-relaxed">{tutorReply.message}</p>

              {tutorReply.misconception && (
                <div className="pt-2 border-t border-slate-200/80 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">{t.mentor.likelyMixup} </span>
                  {tutorReply.misconception}
                </div>
              )}

              {tutorReply.hint && (
                <div className="pt-2 border-t border-slate-200/80 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">{t.mentor.nextHint} </span>
                  {tutorReply.hint}
                </div>
              )}

              <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>{t.mentor.actionLabels[tutorReply.next_action]}</span>
                {tutorReply.next_action === 'REVIEW_PREREQUISITE' && (
                  <button
                    type="button"
                    onClick={onOpenPrerequisite}
                    className="font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    {t.mentor.openLoopsRefresher}
                  </button>
                )}
                {tutorReply.next_action === 'START_DRY_RUN' && (
                  <button
                    type="button"
                    onClick={onOpenVisualizer}
                    className="font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    {t.mentor.openVisualizer}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
