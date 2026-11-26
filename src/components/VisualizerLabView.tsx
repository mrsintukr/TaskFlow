import React, { useMemo, useState } from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { VISUALIZER_TEMPLATES, getVisualizerById } from '../content/visualizers';
import { getLocalizedVisualizer } from '../content/localizedContent';
import { useLanguage } from '../context/LanguageContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrayVisualizer } from './ArrayVisualizer';

interface VisualizerLabViewProps {
  selectedTemplateId: string;
  onSelectTemplate: (templateId: string) => void;
  onOpenCramSheet: (focusTemplateId?: string) => void;
}

export const VisualizerLabView: React.FC<VisualizerLabViewProps> = ({
  selectedTemplateId,
  onSelectTemplate,
  onOpenCramSheet,
}) => {
  const { lang, t } = useLanguage();
  const [unitFilter, setUnitFilter] = useState<number>(0);

  const visibleTemplates = useMemo(() => {
    if (unitFilter === 0) return VISUALIZER_TEMPLATES;
    return VISUALIZER_TEMPLATES.filter((tItem) => tItem.unitNumber === unitFilter);
  }, [unitFilter]);

  const activeTemplate = useMemo(() => {
    const found = getVisualizerById(selectedTemplateId);
    if (found && (unitFilter === 0 || found.unitNumber === unitFilter)) {
      return found;
    }
    return visibleTemplates[0] ?? VISUALIZER_TEMPLATES[0];
  }, [selectedTemplateId, unitFilter, visibleTemplates]);

  const activeLoc = getLocalizedVisualizer(activeTemplate, lang);

  const cramBtnLabel =
    lang === 'bn'
      ? 'কমপ্লেক্সিটি ও Cram Sheet'
      : lang === 'hinglish'
        ? 'Complexity & Cram Sheet'
        : 'Complexity & Cram Sheet';

  const handleSelectUnit = (unitNum: number) => {
    setUnitFilter(unitNum);
    if (unitNum > 0) {
      const firstInUnit = VISUALIZER_TEMPLATES.find((tItem) => tItem.unitNumber === unitNum);
      if (firstInUnit) {
        onSelectTemplate(firstInUnit.id);
      }
    }
  };

  return (
    <div className="space-y-5">
      <header className="space-y-1.5 max-w-2xl">
        <Badge variant="secondary">{t.visualizer.eyebrow}</Badge>
        <h1 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
          {t.visualizer.title}
        </h1>
        <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
          {t.visualizer.subtitle}
        </p>
      </header>

      {/* Unit Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-border pb-3"
        role="group"
        aria-label="Filter visualizers by unit"
      >
        {t.visualizer.unitFilters.map((u) => {
          const active = unitFilter === u.id;
          return (
            <Button
              key={u.id}
              type="button"
              size="sm"
              variant={active ? 'default' : 'outline'}
              onClick={() => handleSelectUnit(u.id)}
              aria-pressed={active}
              className="cursor-pointer"
            >
              {u.label}
            </Button>
          );
        })}
      </div>

      {/* Template Selector */}
      <Tabs
        value={activeTemplate.id}
        onValueChange={(val) => onSelectTemplate(String(val))}
      >
        <TabsList
          aria-label="Algorithm dry-run templates"
          className="h-auto flex-wrap justify-start"
        >
          {visibleTemplates.map((tpl) => {
            const tplLoc = getLocalizedVisualizer(tpl, lang);
            return (
              <TabsTrigger
                key={tpl.id}
                value={tpl.id}
                className="px-3 py-1.5 text-xs sm:text-sm flex-none cursor-pointer"
              >
                {tplLoc.title}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>

      {/* Selected Template Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground">{activeLoc.title}</h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mt-0.5">
            {activeLoc.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="secondary">{activeLoc.category}</Badge>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenCramSheet(activeTemplate.id)}
            className="cursor-pointer"
          >
            <FileSpreadsheet className="size-3.5" />
            <span>{cramBtnLabel}</span>
          </Button>
        </div>
      </div>

      {/* Main Dry-Run Visualizer */}
      <ArrayVisualizer template={activeTemplate} />
    </div>
  );
};
