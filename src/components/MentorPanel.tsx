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
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
    <aside aria-label="Lesson context and mentor assistance">
      <Card className="py-0 gap-0">
        <Tabs
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as 'context' | 'tutor')}
          className="gap-0"
        >
          <CardHeader className="p-2.5 border-b border-border bg-muted/40">
            <TabsList className="w-full grid grid-cols-2">
              <TabsTrigger value="context" className="text-xs cursor-pointer">
                <BookOpen className="size-3.5" />
                <span>{t.mentor.tabContext}</span>
              </TabsTrigger>
              <TabsTrigger value="tutor" className="text-xs cursor-pointer">
                <HelpCircle className="size-3.5" />
                <span>{t.mentor.tabTutor}</span>
              </TabsTrigger>
            </TabsList>
          </CardHeader>

          <TabsContent value="context">
            <CardContent className="p-5 space-y-5">
              {/* Current Lesson Reference Code or Non-Spoiling Syntax Checklist */}
              {step.type === 'coding_exercise' ? (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold text-muted-foreground">
                    {t.mentor.cSyntaxReminder}
                  </h3>
                  <ul className="space-y-2 text-xs text-foreground/90 leading-relaxed">
                    <li>{t.mentor.syntaxRule1}</li>
                    <li>{t.mentor.syntaxRule2}</li>
                    <li>{t.mentor.syntaxRule3}</li>
                  </ul>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold text-muted-foreground">
                    {t.mentor.lessonRefCode}
                  </h3>
                  <CodeBlock code={lesson.referenceCode} compact />
                </div>
              )}

              <Separator />

              {/* Key Terms */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-muted-foreground">
                  {t.mentor.keyTermsTitle}
                </h3>
                <dl className="space-y-3">
                  {lesson.keyTerms.map((item) => (
                    <div key={item.term}>
                      <dt className="text-sm font-semibold text-foreground">{item.term}</dt>
                      <dd className="text-xs leading-relaxed text-muted-foreground mt-0.5">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </CardContent>
          </TabsContent>

          <TabsContent value="tutor">
            <CardContent className="p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-foreground">
                  {t.mentor.contextualMentor}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t.mentor.groundedPrefix}
                  <span className="font-medium text-foreground">
                    {stepOverlay?.title ?? step.title}
                  </span>
                  {t.mentor.groundedSuffix}
                </p>
              </div>

              {/* Quick Contextual Actions */}
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="xs"
                  disabled={loading}
                  onClick={() => requestTutor('explain_simpler')}
                  className="cursor-pointer"
                >
                  {t.mentor.explainSimpler}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="xs"
                  disabled={loading}
                  onClick={() => requestTutor('hint')}
                  className="cursor-pointer"
                >
                  {t.mentor.giveHint(hintLevel)}
                </Button>
                {lastWrongAnswer && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="xs"
                    disabled={loading}
                    onClick={() => requestTutor('explain_wrong')}
                    className="cursor-pointer"
                  >
                    {t.mentor.whyWrong}
                  </Button>
                )}
              </div>

              {/* Question Input */}
              <form onSubmit={handleSubmitQuestion} className="space-y-2">
                <Label htmlFor="mentor-question" className="sr-only">
                  {t.mentor.askPlaceholder}
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="mentor-question"
                    type="text"
                    value={questionInput}
                    onChange={(e) => setQuestionInput(e.target.value)}
                    placeholder={t.mentor.askPlaceholder}
                    maxLength={400}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={loading || !questionInput.trim()}
                    aria-label="Send question to mentor"
                    className="cursor-pointer"
                  >
                    {loading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Send className="size-4" />
                    )}
                  </Button>
                </div>
              </form>

              {/* Loading State */}
              {loading && (
                <Alert className="bg-muted/50">
                  <Loader2 className="size-4 animate-spin" />
                  <AlertDescription className="text-xs">{t.mentor.preparing}</AlertDescription>
                </Alert>
              )}

              {/* Error State with Honest Curriculum Fallback */}
              {errorMsg && !loading && (
                <Alert className="border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/20">
                  <AlertCircle className="size-4 text-amber-700 dark:text-amber-400" />
                  <AlertDescription className="space-y-2 text-xs text-foreground">
                    <p>{errorMsg}</p>
                    {builtInHint && (
                      <div className="pt-2 border-t border-border">
                        <span className="font-semibold">{t.mentor.builtInHint} </span>
                        {builtInHint}
                      </div>
                    )}
                  </AlertDescription>
                </Alert>
              )}

              {/* Structured Tutor Response */}
              {tutorReply && !loading && (
                <Card size="sm" className="bg-muted/40">
                  <CardContent className="space-y-3 text-sm">
                    <p className="text-foreground leading-relaxed">{tutorReply.message}</p>

                    {tutorReply.misconception && (
                      <div className="pt-2 border-t border-border text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          {t.mentor.likelyMixup}{' '}
                        </span>
                        {tutorReply.misconception}
                      </div>
                    )}

                    {tutorReply.hint && (
                      <div className="pt-2 border-t border-border text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">{t.mentor.nextHint} </span>
                        {tutorReply.hint}
                      </div>
                    )}

                    <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span>{t.mentor.actionLabels[tutorReply.next_action]}</span>
                      {tutorReply.next_action === 'REVIEW_PREREQUISITE' && (
                        <Button
                          type="button"
                          variant="link"
                          size="xs"
                          onClick={onOpenPrerequisite}
                          className="px-0 cursor-pointer"
                        >
                          {t.mentor.openLoopsRefresher}
                        </Button>
                      )}
                      {tutorReply.next_action === 'START_DRY_RUN' && (
                        <Button
                          type="button"
                          variant="link"
                          size="xs"
                          onClick={onOpenVisualizer}
                          className="px-0 cursor-pointer"
                        >
                          {t.mentor.openVisualizer}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </TabsContent>
        </Tabs>
      </Card>
    </aside>
  );
};
