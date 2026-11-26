import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, HelpCircle, Play, RotateCcw, XCircle } from 'lucide-react';
import { CodingExerciseStep } from '../types/curriculum';
import { evaluateCExercise, EvaluationResult } from '../lib/cEvaluator';
import { useLanguage } from '../context/LanguageContext';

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
        <p className="text-[15.5px] leading-relaxed text-slate-700">
          {localizedProblemStatement ?? step.problemStatement}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg p-3.5">
          <div>
            <span className="font-sans text-slate-500 block mb-1">
              {t.coding.exampleInput}
            </span>
            <span className="text-slate-900">{step.exampleInput}</span>
          </div>
          <div>
            <span className="font-sans text-slate-500 block mb-1">
              {t.coding.expectedReturn}
            </span>
            <span className="text-slate-900 font-semibold">{step.exampleOutput}</span>
          </div>
        </div>
      </div>

      {/* Code Editor */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 bg-slate-50/70">
          <span className="text-xs font-mono text-slate-600">
            {step.functionName}.c
          </span>
          <button
            type="button"
            onClick={handleResetCode}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.coding.resetStarter}</span>
          </button>
        </div>

        <div className="flex bg-white">
          <div
            aria-hidden="true"
            className="select-none py-3.5 px-3 text-right font-mono text-xs leading-6 text-slate-400 bg-slate-50/60 border-r border-slate-100 tabular-nums"
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <label htmlFor={`code-editor-${step.exerciseId}`} className="sr-only">
            C code editor for {step.functionName}
          </label>
          <textarea
            id={`code-editor-${step.exerciseId}`}
            value={code}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            rows={Math.max(8, code.split('\n').length + 1)}
            className="w-full p-3.5 font-mono text-[13.5px] leading-6 text-slate-900 bg-white focus:outline-none resize-y"
          />
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{t.coding.runTests}</span>
          </button>

          <button
            type="button"
            onClick={handleShowHint}
            disabled={hintLevel >= step.hints.length}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            <span>
              {hintLevel === 0
                ? t.coding.getHint
                : hintLevel < step.hints.length
                  ? t.coding.nextHint(hintLevel, step.hints.length)
                  : t.coding.allHintsShown}
            </span>
          </button>
        </div>

        {/* Intentional Solution Reveal */}
        {!solutionVisible && !confirmReveal && (
          <button
            type="button"
            onClick={() => setConfirmReveal(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t.coding.showSolution}</span>
          </button>
        )}
      </div>

      {/* Intentional Solution Confirmation */}
      {confirmReveal && !solutionVisible && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-700">{t.coding.confirmSolutionMsg}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReveal(false)}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {t.coding.keepTrying}
            </button>
            <button
              type="button"
              onClick={() => {
                setSolutionVisible(true);
                setConfirmReveal(false);
              }}
              className="px-3 py-1.5 text-xs font-medium rounded-md bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
            >
              {t.coding.revealSolution}
            </button>
          </div>
        </div>
      )}

      {/* Progressive Hints */}
      {hintLevel > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 space-y-2">
          <p className="text-xs font-semibold text-amber-900">
            {t.coding.guidedHints(hintLevel, step.hints.length)}
          </p>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-800">
            {step.hints.slice(0, hintLevel).map((h, i) => (
              <li key={i} className="leading-relaxed">
                {h}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Revealed Reference Solution */}
      {solutionVisible && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-700">
              {t.coding.referenceSolution}
            </p>
            <button
              type="button"
              onClick={() => handleChange(step.solutionCode)}
              className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              {t.coding.copyIntoEditor}
            </button>
          </div>
          <pre className="text-xs font-mono text-slate-800 bg-white border border-slate-200 rounded p-3 overflow-x-auto leading-6">
            {step.solutionCode}
          </pre>
        </div>
      )}

      {/* Deterministic Test Results */}
      {evaluation && (
        <div
          className="rounded-lg border border-slate-200 bg-white overflow-hidden"
          aria-live="polite"
        >
          <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50/60">
            <div className="flex items-center gap-2">
              {evaluation.compileError ? (
                <>
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <span className="text-sm font-semibold text-red-700">
                    {t.coding.syntaxIssue}
                  </span>
                </>
              ) : evaluation.allPassed ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-emerald-800">
                    {t.coding.allTestsPassed(evaluation.totalCount)}
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-amber-700" />
                  <span className="text-sm font-semibold text-slate-900">
                    {t.coding.someTestsPassed(evaluation.passedCount, evaluation.totalCount)}
                  </span>
                </>
              )}
            </div>
            <span className="text-xs text-slate-500">{t.coding.deterministicRunner}</span>
          </div>

          {evaluation.compileError ? (
            <div className="p-4 text-sm text-red-700 font-mono bg-red-50/40">
              {evaluation.compileError}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {evaluation.results.map((r) => (
                <div key={r.testCaseId} className="px-4 py-3 text-sm space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-900">{r.label}</span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        r.passed ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {r.passed ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      <span>{r.passed ? t.coding.passed : t.coding.failed}</span>
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-500">{r.inputDisplay}</p>
                  {r.error ? (
                    <p className="text-xs font-mono text-red-700 pt-0.5">{r.error}</p>
                  ) : !r.passed && !r.isHidden ? (
                    <p className="text-xs font-mono text-slate-700 pt-0.5 tabular-nums">
                      {t.coding.expectedWord}{' '}
                      <span className="font-semibold text-emerald-800">{r.expected}</span> ·{' '}
                      {t.coding.gotWord}{' '}
                      <span className="font-semibold text-red-700">{r.actual}</span>
                    </p>
                  ) : !r.passed && r.isHidden ? (
                    <p className="text-xs text-slate-600 pt-0.5">
                      {t.coding.hiddenEdgeFail}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
