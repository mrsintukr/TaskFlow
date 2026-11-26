import React, { useMemo, useState } from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { VISUALIZER_TEMPLATES, getVisualizerById } from '../content/visualizers';
import { getLocalizedVisualizer } from '../content/localizedContent';
import { useLanguage } from '../context/LanguageContext';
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
        <p className="text-xs font-medium text-slate-500">
          {t.visualizer.eyebrow}
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
          {t.visualizer.title}
        </h1>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
          {t.visualizer.subtitle}
        </p>
      </header>

      {/* Unit Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3"
        role="group"
        aria-label="Filter visualizers by unit"
      >
        {t.visualizer.unitFilters.map((u) => {
          const active = unitFilter === u.id;
          return (
            <button
              key={u.id}
              type="button"
              onClick={() => handleSelectUnit(u.id)}
              aria-pressed={active}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#0F172A] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {u.label}
            </button>
          );
        })}
      </div>

      {/* Template Selector */}
      <div
        className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-slate-100 border border-slate-200/80"
        role="tablist"
        aria-label="Algorithm dry-run templates"
      >
        {visibleTemplates.map((tpl) => {
          const isSelected = tpl.id === activeTemplate.id;
          const tplLoc = getLocalizedVisualizer(tpl, lang);
          return (
            <button
              key={tpl.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectTemplate(tpl.id)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                isSelected
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tplLoc.title}
            </button>
          );
        })}
      </div>

      {/* Selected Template Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{activeLoc.title}</h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mt-0.5">
            {activeLoc.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-[#1D4ED8]">{activeLoc.category}</span>
          <button
            type="button"
            onClick={() => onOpenCramSheet(activeTemplate.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>{cramBtnLabel}</span>
          </button>
        </div>
      </div>

      {/* Main Dry-Run Visualizer */}
      <ArrayVisualizer template={activeTemplate} />
    </div>
  );
};
