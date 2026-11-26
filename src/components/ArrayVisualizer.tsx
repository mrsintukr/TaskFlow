import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { VisualizerTemplate } from '../types/curriculum';
import { clampVisualizerFrame } from '../lib/engine';
import { useLanguage } from '../context/LanguageContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
      className="space-y-5 outline-none"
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
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrev}
            disabled={frameIndex === 0}
            aria-label="Previous step"
            className="cursor-pointer"
          >
            <SkipBack className="size-4" />
            <span>{t.visualizer.previous}</span>
          </Button>

          <Button
            type="button"
            onClick={handleNext}
            disabled={frameIndex >= totalFrames - 1}
            aria-label="Next step"
            className="cursor-pointer"
          >
            <span>{t.visualizer.nextStep}</span>
            <SkipForward className="size-4" />
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause playback' : 'Play dry run'}
            className="cursor-pointer"
          >
            {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
            <span>{isPlaying ? t.visualizer.pause : t.visualizer.play}</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            aria-label="Reset visualizer"
            className="cursor-pointer"
          >
            <RotateCcw className="size-4" />
            <span className="hidden sm:inline">{t.visualizer.reset}</span>
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Tabs
            value={String(speedMs)}
            onValueChange={(val) => setSpeedMs(Number(val))}
          >
            <TabsList aria-label="Playback speed" className="h-8">
              {SPEED_OPTIONS.map((opt) => (
                <TabsTrigger
                  key={opt.label}
                  value={String(opt.ms)}
                  className="px-2.5 text-xs font-mono cursor-pointer"
                >
                  {opt.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Badge variant="outline" className="font-mono tabular-nums">
            {t.visualizer.stepOf(frameIndex + 1, totalFrames)}
          </Badge>
        </div>
      </div>

      {/* Interactive Data Structure Stage */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <CardTitle className="text-sm font-semibold">
              {currentFrame.operationLabel}
            </CardTitle>
            <span className="text-xs text-muted-foreground">
              {t.visualizer.keyboardHint}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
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
                          <Badge
                            key={ptr.name}
                            variant={
                              ptr.tone === 'primary'
                                ? 'default'
                                : ptr.tone === 'accent'
                                  ? 'secondary'
                                  : 'outline'
                            }
                            className="font-mono text-[11px]"
                          >
                            {ptr.name}
                          </Badge>
                        ))}
                      </div>

                      {/* Memory Box / Node */}
                      <div
                        className={`min-w-14 h-14 px-2.5 rounded-lg border flex items-center justify-center font-mono text-sm sm:text-base font-semibold tabular-nums transition-colors duration-150 ${
                          isHighlighted
                            ? 'border-primary bg-primary/10 text-foreground ring-2 ring-primary/25'
                            : eliminated
                              ? 'border-border bg-muted text-muted-foreground line-through'
                              : isEmptySlot
                                ? 'border-dashed border-border bg-muted/40 text-muted-foreground font-normal'
                                : 'border-border bg-muted/40 text-foreground'
                        }`}
                      >
                        {valStr}
                      </div>

                      {/* Index / Address / Slot label underneath */}
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isHighlighted ? 'text-primary font-semibold' : 'text-muted-foreground'
                        }`}
                      >
                        {labelText}
                      </span>
                    </div>

                    {/* Pointer arrow for linked-list mode */}
                    {visualMode === 'linked-list' && (
                      <div
                        className="flex items-center pb-6 text-muted-foreground"
                        aria-hidden="true"
                      >
                        <ArrowRight className="size-4" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}

              {visualMode === 'linked-list' && (
                <div className="flex flex-col items-center gap-1.5 pb-6 pl-1">
                  <Badge variant="outline" className="font-mono border-dashed">
                    NULL
                  </Badge>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Step Explanation */}
          <p className="text-sm leading-relaxed text-foreground/90 max-w-2xl">
            {currentFrame.explanation}
          </p>
        </CardContent>
      </Card>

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
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-xs font-semibold text-muted-foreground">
                {t.visualizer.currentVariables}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {Object.entries(currentFrame.variables).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between py-1 border-b border-border/60 last:border-b-0"
                  >
                    <dt className="font-mono text-xs text-muted-foreground">{key}</dt>
                    <dd className="font-mono text-xs font-semibold text-foreground tabular-nums">
                      {String(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          {/* Output Console */}
          <Card size="sm">
            <CardHeader>
              <CardTitle className="text-xs font-semibold text-muted-foreground">
                {t.visualizer.outputSoFar}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentFrame.outputSoFar.length === 0 ? (
                <p className="text-xs font-mono text-muted-foreground">
                  {t.visualizer.noOutputYet}
                </p>
              ) : (
                <div className="font-mono text-xs text-foreground space-y-1 tabular-nums">
                  {currentFrame.outputSoFar.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Trace Table */}
      <Card className="py-0">
        <div className="px-4 py-2.5 border-b border-border bg-muted/50 flex items-center justify-between">
          <h4 className="text-xs font-semibold text-foreground">
            {t.visualizer.traceTable}
          </h4>
          <span className="text-xs text-muted-foreground tabular-nums">
            {t.visualizer.recordedRows(traceRowsSoFar.length)}
          </span>
        </div>
        {traceRowsSoFar.length === 0 ? (
          <p className="px-4 py-4 text-xs text-muted-foreground">
            {t.visualizer.stepForwardPrompt}
          </p>
        ) : (
          <Table className="text-xs font-mono tabular-nums">
            <TableHeader>
              <TableRow>
                {template.traceColumns.map((col) => (
                  <TableHead key={col} className="px-4 h-9 text-xs text-muted-foreground">
                    {col}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {traceRowsSoFar.map((row, idx) => (
                <TableRow
                  key={idx}
                  data-state={idx === traceRowsSoFar.length - 1 ? 'selected' : undefined}
                >
                  {template.traceColumns.map((col) => (
                    <TableCell key={col} className="px-4 py-2">
                      {String(row.values[col] ?? '—')}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
};
