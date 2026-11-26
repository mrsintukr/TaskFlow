import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { VisualizerTemplate } from '../types/curriculum';
import { clampVisualizerFrame } from '../lib/engine';
import { useLanguage } from '../context/LanguageContext';
import { CodeBlock } from './CodeBlock';

interface ArrayVisualizerProps {
  template: VisualizerTemplate;
  onStepsVisitedChange?: (visitedCount: number) => void;
  compact?: boolean;
}

const SPEED_OPTIONS = [
  { label: '0.5x', ms: 1800 },
  { label: '1x', ms: 1050 },
  { label: '2x', ms: 520 },
];

export const ArrayVisualizer: React.FC<ArrayVisualizerProps> = ({
  template,
  onStepsVisitedChange,
  compact = false,
}) => {
  const { t } = useLanguage();
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1050);
  const [visitedFrames, setVisitedFrames] = useState<Set<number>>(() => new Set([0]));

  // Reset when switching templates
  useEffect(() => {
    setFrameIndex(0);
    setIsPlaying(false);
    setVisitedFrames(new Set([0]));
  }, [template.id]);

  useEffect(() => {
    setVisitedFrames((prev) => {
      if (prev.has(frameIndex)) return prev;
      const next = new Set(prev);
      next.add(frameIndex);
      return next;
    });
  }, [frameIndex]);

  useEffect(() => {
    onStepsVisitedChange?.(visitedFrames.size);
  }, [visitedFrames.size, onStepsVisitedChange]);

  useEffect(() => {
    if (!isPlaying) return;
    if (frameIndex >= template.frames.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setFrameIndex((prev) => {
        const next = clampVisualizerFrame(prev, 1, template.frames.length);
        if (next >= template.frames.length - 1) {
          setIsPlaying(false);
        }
        return next;
      });
    }, speedMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, frameIndex, speedMs, template.frames.length]);

  const currentFrame = template.frames[frameIndex] ?? template.frames[0];
  const totalFrames = template.frames.length;
  const visualMode = template.visualMode ?? 'array';

  const traceRowsSoFar = useMemo(() => {
    return template.frames
      .slice(0, frameIndex + 1)
      .filter((f) => Boolean(f.traceRow))
      .map((f) => f.traceRow!);
  }, [template.frames, frameIndex]);

  const handlePrev = () => {
    setIsPlaying(false);
    setFrameIndex((prev) => clampVisualizerFrame(prev, -1, totalFrames));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setFrameIndex((prev) => clampVisualizerFrame(prev, 1, totalFrames));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setFrameIndex(0);
  };

  const handleTogglePlay = () => {
    if (frameIndex >= totalFrames - 1) {
      setFrameIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const isEliminated = (idx: number) =>
    Boolean(
      currentFrame.eliminatedRange?.some((r) => idx >= r.start && idx <= r.end)
    );

  return (
    <div
      className="space-y-5"
      data-testid="array-visualizer"
      data-frame-index={frameIndex}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          handlePrev();
        }
      }}
      tabIndex={0}
      aria-label={`Dry-run visualizer for ${template.title}`}
    >
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={frameIndex === 0}
            aria-label="Previous step"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
            <span>{t.visualizer.previous}</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={frameIndex >= totalFrames - 1}
            aria-label="Next step"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.visualizer.nextStep}</span>
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause playback' : 'Play dry run'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? t.visualizer.pause : t.visualizer.play}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset visualizer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">{t.visualizer.reset}</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100" role="group" aria-label="Playback speed">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSpeedMs(opt.ms)}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  speedMs === opt.ms
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
            {t.visualizer.stepOf(frameIndex + 1, totalFrames)}
          </span>
        </div>
      </div>

      {/* Interactive Data Structure Stage */}
      <div className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <p className="text-sm font-semibold text-slate-900">
            {currentFrame.operationLabel}
          </p>
          <p className="text-xs text-slate-500">
            {t.visualizer.keyboardHint}
          </p>
        </div>

        {/* Memory Cells / Nodes / Slots */}
        <div className="overflow-x-auto pb-1">
          <div className="flex items-end gap-2 min-w-max py-1">
            {currentFrame.arrayValues.map((val, idx) => {
              const isHighlighted = currentFrame.highlightedIndexes.includes(idx);
              const eliminated = isEliminated(idx);
              const cellPointers = currentFrame.pointers.filter((p) => p.index === idx);
              const valStr = String(val);
              const isEmptySlot = valStr === '—' || valStr === 'empty' || valStr === '';
              const labelText =
                currentFrame.cellLabels?.[idx] ??
                (visualMode === 'hash-table' ? `${t.visualizer.slotPrefix} ${idx}` : `[${idx}]`);

              return (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center gap-1.5 min-w-[68px]">
                    {/* Pointer labels above cell */}
                    <div className="min-h-[20px] flex items-center justify-center gap-1">
                      {cellPointers.map((ptr) => (
                        <span
                          key={ptr.name}
                          className={`font-mono text-xs font-semibold px-1.5 py-0.5 rounded ${
                            ptr.tone === 'primary'
                              ? 'text-[#1D4ED8] bg-[#EFF6FF]'
                              : ptr.tone === 'accent'
                                ? 'text-[#059669] bg-emerald-50'
                                : 'text-slate-700 bg-slate-100'
                          }`}
                        >
                          {ptr.name}
                        </span>
                      ))}
                    </div>

                    {/* Memory Box / Node */}
                    <div
                      className={`min-w-14 h-14 px-2.5 rounded-lg border flex items-center justify-center font-mono text-sm sm:text-base font-semibold tabular-nums transition-colors duration-150 ${
                        isHighlighted
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#0F172A] ring-2 ring-[#1D4ED8]/20'
                          : eliminated
                            ? 'border-slate-200 bg-slate-100/80 text-slate-400 line-through'
                            : isEmptySlot
                              ? 'border-dashed border-slate-300 bg-slate-50/40 text-slate-400 font-normal'
                              : 'border-slate-200 bg-slate-50/40 text-slate-900'
                      }`}
                    >
                      {valStr}
                    </div>

                    {/* Index / Address / Slot label underneath */}
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isHighlighted ? 'text-[#1D4ED8] font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {labelText}
                    </span>
                  </div>

                  {/* Pointer arrow for linked-list mode */}
                  {visualMode === 'linked-list' && (
                    <div className="flex items-center pb-6 text-slate-400" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {visualMode === 'linked-list' && (
              <div className="flex flex-col items-center gap-1.5 pb-6 pl-1">
                <span className="font-mono text-xs font-medium text-slate-500 border border-dashed border-slate-300 rounded px-2 py-1 bg-slate-50">
                  NULL
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Step Explanation */}
        <div className="mt-3.5 pt-3 border-t border-slate-100">
          <p className="text-sm leading-relaxed text-slate-700 max-w-2xl">
            {currentFrame.explanation}
          </p>
        </div>
      </div>

      {/* Two-column Synced Code & State Inspection */}
      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 items-start'}`}>
        <div className={compact ? '' : 'lg:col-span-7'}>
          <CodeBlock
            code={template.code}
            activeLine={currentFrame.activeLine}
            caption={t.visualizer.syncedCodeCaption(currentFrame.activeLine)}
          />
        </div>

        <div className={`space-y-4 ${compact ? '' : 'lg:col-span-5'}`}>
          {/* Live Variables */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h4 className="text-xs font-semibold text-slate-500 mb-3">
              {t.visualizer.currentVariables}
            </h4>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {Object.entries(currentFrame.variables).map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center justify-between py-1 border-b border-slate-100 last:border-b-0"
                >
                  <dt className="font-mono text-xs text-slate-500">{key}</dt>
                  <dd className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                    {String(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Output Console */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h4 className="text-xs font-semibold text-slate-500 mb-2">
              {t.visualizer.outputSoFar}
            </h4>
            {currentFrame.outputSoFar.length === 0 ? (
              <p className="text-xs font-mono text-slate-400">{t.visualizer.noOutputYet}</p>
            ) : (
              <div className="font-mono text-xs text-slate-800 space-y-1 tabular-nums">
                {currentFrame.outputSoFar.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trace Table */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
          <h4 className="text-xs font-semibold text-slate-600">
            {t.visualizer.traceTable}
          </h4>
          <span className="text-xs text-slate-500 tabular-nums">
            {t.visualizer.recordedRows(traceRowsSoFar.length)}
          </span>
        </div>
        {traceRowsSoFar.length === 0 ? (
          <p className="px-4 py-4 text-xs text-slate-500">
            {t.visualizer.stepForwardPrompt}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  {template.traceColumns.map((col) => (
                    <th key={col} className="px-4 py-2 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {traceRowsSoFar.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-slate-100 last:border-b-0 ${
                      idx === traceRowsSoFar.length - 1 ? 'bg-[#EFF6FF]/60 font-medium text-slate-900' : 'text-slate-700'
                    }`}
                  >
                    {template.traceColumns.map((col) => (
                      <td key={col} className="px-4 py-2">
                        {String(row.values[col] ?? '—')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
