import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, HelpCircle, Play, RotateCcw, XCircle } from 'lucide-react';
import { CodingExerciseStep } from '../types/curriculum';
import { evaluateCExercise, EvaluationResult } from '../lib/cEvaluator';
import { useLanguage } from '../context/LanguageContext';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

interface CodingPracticeProps {
  step: CodingExerciseStep;
  localizedProblemStatement?: string;
  savedCode?: string;
  onCodeChange: (code: string) => void;
  onAllTestsPassed: () => void;
  onHintUsed: () => void;
}

export const CodingPractice: React.FC<CodingPracticeProps> = ({
  step,
  localizedProblemStatement,
  savedCode,
  onCodeChange,
  onAllTestsPassed,
  onHintUsed,
}) => {
  const { t } = useLanguage();
  const [code, setCode] = useState(savedCode ?? step.starterCode);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [confirmReveal, setConfirmReveal] = useState(false);
  const [solutionVisible, setSolutionVisible] = useState(false);

  useEffect(() => {
    setCode(savedCode ?? step.starterCode);
    setEvaluation(null);
    setHintLevel(0);
    setConfirmReveal(false);
    setSolutionVisible(false);
  }, [step.exerciseId]);

  const lineCount = Math.max(code.split('\n').length, 8);

  const handleChange = (next: string) => {
    setCode(next);
    onCodeChange(next);
  };

  const handleRun = () => {
    const result = evaluateCExercise(code, step.functionName, step.testCases);
    setEvaluation(result);
    if (result.allPassed) {
      onAllTestsPassed();
    }
  };

  const handleShowHint = () => {
    if (hintLevel < step.hints.length) {
      setHintLevel((h) => h + 1);
      onHintUsed();
    }
  };

  const handleResetCode = () => {
    handleChange(step.starterCode);
    setEvaluation(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.slice(0, start) + '    ' + code.slice(end);
      handleChange(updated);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  return (
    <div className="space-y-5">
      {/* Problem Statement & Example */}
      <div className="space-y-3">
        <p className="text-[15.5px] leading-relaxed text-foreground/90">
          {localizedProblemStatement ?? step.problemStatement}
        </p>
        <Card size="sm" className="bg-muted/40">
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div>
              <span className="font-sans text-muted-foreground block mb-1">
                {t.coding.exampleInput}
              </span>
              <span className="text-foreground">{step.exampleInput}</span>
            </div>
            <div>
              <span className="font-sans text-muted-foreground block mb-1">
                {t.coding.expectedReturn}
              </span>
              <span className="text-foreground font-semibold">{step.exampleOutput}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Code Editor */}
      <Card className="py-0 gap-0">
        <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/50">
          <span className="text-xs font-mono text-muted-foreground">
            {step.functionName}.c
          </span>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleResetCode}
            className="cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
            <span>{t.coding.resetStarter}</span>
          </Button>
        </div>

        <div className="flex bg-card">
          <div
            aria-hidden="true"
            className="select-none py-3.5 px-3 text-right font-mono text-xs leading-6 text-muted-foreground bg-muted/30 border-r border-border tabular-nums"
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <Label htmlFor={`code-editor-${step.exerciseId}`} className="sr-only">
            C code editor for {step.functionName}
          </Label>
          <textarea
            id={`code-editor-${step.exerciseId}`}
            value={code}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            rows={Math.max(8, code.split('\n').length + 1)}
            className="w-full p-3.5 font-mono text-[13.5px] leading-6 text-foreground bg-card focus:outline-none resize-y"
          />
        </div>
      </Card>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button type="button" onClick={handleRun} className="cursor-pointer">
            <Play className="size-4" />
            <span>{t.coding.runTests}</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleShowHint}
            disabled={hintLevel >= step.hints.length}
            className="cursor-pointer"
          >
            <HelpCircle className="size-4" />
            <span>
              {hintLevel === 0
                ? t.coding.getHint
                : hintLevel < step.hints.length
                  ? t.coding.nextHint(hintLevel, step.hints.length)
                  : t.coding.allHintsShown}
            </span>
          </Button>
        </div>

        {/* Intentional Solution Reveal */}
        {!solutionVisible && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setConfirmReveal(true)}
            className="cursor-pointer"
          >
            <Eye className="size-3.5" />
            <span>{t.coding.showSolution}</span>
          </Button>
        )}
      </div>

      {/* Confirm Solution Reveal Dialog */}
      <Dialog open={confirmReveal} onOpenChange={setConfirmReveal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.coding.showSolution}</DialogTitle>
            <DialogDescription>{t.coding.confirmSolutionMsg}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmReveal(false)}
              className="cursor-pointer"
            >
              {t.coding.keepTrying}
            </Button>
            <Button
              type="button"
              onClick={() => {
                setSolutionVisible(true);
                setConfirmReveal(false);
              }}
              className="cursor-pointer"
            >
              {t.coding.revealSolution}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Progressive Hints */}
      {hintLevel > 0 && (
        <Alert className="border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/20">
          <HelpCircle className="size-4 text-amber-700 dark:text-amber-400" />
          <AlertTitle className="text-amber-900 dark:text-amber-200">
            {t.coding.guidedHints(hintLevel, step.hints.length)}
          </AlertTitle>
          <AlertDescription>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-foreground">
              {step.hints.slice(0, hintLevel).map((h, i) => (
                <li key={i} className="leading-relaxed">
                  {h}
                </li>
              ))}
            </ol>
          </AlertDescription>
        </Alert>
      )}

      {/* Revealed Reference Solution */}
      {solutionVisible && (
        <Card size="sm" className="bg-muted/40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xs font-semibold">
              {t.coding.referenceSolution}
            </CardTitle>
            <Button
              type="button"
              variant="link"
              size="xs"
              onClick={() => handleChange(step.solutionCode)}
              className="px-0 cursor-pointer"
            >
              {t.coding.copyIntoEditor}
            </Button>
          </CardHeader>
          <CardContent>
            <pre className="text-xs font-mono text-foreground bg-card border border-border rounded-lg p-3 overflow-x-auto leading-6">
              {step.solutionCode}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Deterministic Test Results */}
      {evaluation && (
        <Card className="py-0 gap-0" aria-live="polite">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-muted/50">
            <div className="flex items-center gap-2">
              {evaluation.compileError ? (
                <>
                  <AlertCircle className="size-4 text-destructive" />
                  <span className="text-sm font-semibold text-destructive">
                    {t.coding.syntaxIssue}
                  </span>
                </>
              ) : evaluation.allPassed ? (
                <>
                  <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {t.coding.allTestsPassed(evaluation.totalCount)}
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="size-4 text-amber-700 dark:text-amber-400" />
                  <span className="text-sm font-semibold text-foreground">
                    {t.coding.someTestsPassed(evaluation.passedCount, evaluation.totalCount)}
                  </span>
                </>
              )}
            </div>
            <Badge variant="outline" className="text-[11px]">
              {t.coding.deterministicRunner}
            </Badge>
          </div>

          {evaluation.compileError ? (
            <div className="p-4 text-sm text-destructive font-mono bg-destructive/5">
              {evaluation.compileError}
            </div>
          ) : (
            <div className="divide-y divide-border">
              {evaluation.results.map((r) => (
                <div key={r.testCaseId} className="px-4 py-3 text-sm space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-foreground">{r.label}</span>
                    <Badge variant={r.passed ? 'default' : 'destructive'}>
                      {r.passed ? (
                        <CheckCircle2 className="size-3" />
                      ) : (
                        <XCircle className="size-3" />
                      )}
                      <span>{r.passed ? t.coding.passed : t.coding.failed}</span>
                    </Badge>
                  </div>
                  <p className="text-xs font-mono text-muted-foreground">{r.inputDisplay}</p>
                  {r.error ? (
                    <p className="text-xs font-mono text-destructive pt-0.5">{r.error}</p>
                  ) : !r.passed && !r.isHidden ? (
                    <p className="text-xs font-mono text-foreground pt-0.5 tabular-nums">
                      {t.coding.expectedWord}{' '}
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {r.expected}
                      </span>{' '}
                      · {t.coding.gotWord}{' '}
                      <span className="font-semibold text-destructive">{r.actual}</span>
                    </p>
                  ) : !r.passed && r.isHidden ? (
                    <p className="text-xs text-muted-foreground pt-0.5">
                      {t.coding.hiddenEdgeFail}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
