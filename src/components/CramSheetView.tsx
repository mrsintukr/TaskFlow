import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BookOpen,
  Check,
  Copy,
  PlayCircle,
  Printer,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  COMPLEXITY_MATRIX,
  ComplexityCategory,
  ComplexityRow,
  EXAM_C_TEMPLATES,
  EXAM_FORMULAS,
  getLiveOrganizerMisprints,
} from '../content/cramSheet';
import { useLanguage } from '../context/LanguageContext';
import { AppLanguage } from '../types/curriculum';
import { PyqUnit } from '../types/pyq';

interface CramSheetViewProps {
  focusId?: string | null;
  onClearFocus?: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenVisualizerTemplate: (templateId: string) => void;
  onPracticePyq: (pyqId: string) => void;
}

type SortKey = 'default' | 'name' | 'unit' | 'avgTime' | 'worstTime';

const COPY: Record<
  AppLanguage,
  {
    title: string;
    subtitle: string;
    printBtn: string;
    printHeader: string;
    jumpMatrix: string;
    jumpTemplates: string;
    jumpFormulas: string;
    jumpMisprints: string;
    allUnits: string;
    unitShort: (u: number) => string;
    searchPlaceholder: string;
    catAll: string;
    catSearching: string;
    catStructures: string;
    catSorting: string;
    catGraphs: string;
    matrixTitle: string;
    matrixSubtitle: string;
    colAlgorithm: string;
    colUnit: string;
    colBest: string;
    colAvg: string;
    colWorst: string;
    colSpace: string;
    colProps: string;
    colExamNote: string;
    stableYes: string;
    stableNo: string;
    inPlaceYes: string;
    inPlaceNo: string;
    traceBtn: string;
    lessonBtn: string;
    templatesTitle: string;
    templatesSubtitle: string;
    copyCode: string;
    copied: string;
    examTipLabel: string;
    formulasTitle: string;
    formulasSubtitle: string;
    workedLabel: string;
    trapLabel: string;
    misprintsTitle: string;
    misprintsSubtitle: (count: number) => string;
    colQuestion: string;
    colPrinted: string;
    colVerified: string;
    practicePyq: string;
    noMatches: string;
    clearFilters: string;
  }
> = {
  en: {
    title: 'Last-Night Printable Cram Sheet & Big-O Matrix',
    subtitle:
      'Every high-yield complexity bound, bug-free MAKAUT C code template, derivation formula, and verified Organizer misprint correction on one A4-ready sheet.',
    printBtn: 'Print / Save PDF',
    printHeader: 'MAKAUT PCC-CS301 (Data Structure & Algorithm) — Exam Cram Sheet',
    jumpMatrix: 'Big-O Matrix',
    jumpTemplates: '7 C Templates',
    jumpFormulas: '8 Formulas',
    jumpMisprints: 'Misprint Guard',
    allUnits: 'All Units',
    unitShort: (u) => `Unit ${u}`,
    searchPlaceholder: 'Search algorithm, formula, C template, or misprint...',
    catAll: 'All Topics',
    catSearching: 'Searching',
    catStructures: 'Data Structures',
    catSorting: 'Sorting (All 7)',
    catGraphs: 'Graphs',
    matrixTitle: 'Master Big-O Complexity Matrix',
    matrixSubtitle: 'Click column headers to sort. Trace any supported algorithm live in the Dry-Run Visualizer.',
    colAlgorithm: 'Algorithm / Structure',
    colUnit: 'Unit',
    colBest: 'Best',
    colAvg: 'Average',
    colWorst: 'Worst',
    colSpace: 'Space',
    colProps: 'Stable / In-Place',
    colExamNote: 'MAKAUT Exam Note',
    stableYes: 'Stable',
    stableNo: 'Unstable',
    inPlaceYes: 'In-place',
    inPlaceNo: 'Aux space',
    traceBtn: 'Trace',
    lessonBtn: 'Lesson',
    templatesTitle: 'Exam-Ready C Code Templates',
    templatesSubtitle: 'Clean, bug-free C implementations for the highest-repeat MAKAUT Group B & C coding questions.',
    copyCode: 'Copy C Code',
    copied: 'Copied',
    examTipLabel: 'Exam Tip',
    formulasTitle: 'Must-Know Formulas & Derivations',
    formulasSubtitle: 'High-frequency numerical & recurrence formulas tested across Units 1–4.',
    workedLabel: 'Quick Check',
    trapLabel: 'Exam Trap',
    misprintsTitle: 'Verified MAKAUT Organizer Misprint Warnings',
    misprintsSubtitle: (count) =>
      `Live-synced from the PYQ bank: ${count} known printed Organizer errors verified and corrected so you never lose easy Group A/B/C marks.`,
    colQuestion: 'Question & Source',
    colPrinted: 'Printed Organizer (Wrong)',
    colVerified: 'Verified Exam Answer',
    practicePyq: 'Practice PYQ',
    noMatches: 'No cram-sheet items match your current search or unit filter.',
    clearFilters: 'Reset Filters',
  },
  bn: {
    title: 'পরীক্ষার আগের রাতের প্রিন্টেবল Cram Sheet ও Big-O তালিকা',
    subtitle:
      'একটি A4-প্রস্তুত পাতায় সব গুরুত্বপূর্ণ টাইম-স্পেস কমপ্লেক্সিটি, নির্ভুল C কোড টেমপ্লেট, সূত্রাবলি এবং Organizer ভুল-উত্তর সংশোধনী।',
    printBtn: 'প্রিন্ট / PDF সংরক্ষণ',
    printHeader: 'MAKAUT PCC-CS301 (Data Structure & Algorithm) — পরীক্ষার শেষ মুহূর্তের Cram Sheet',
    jumpMatrix: 'Big-O তালিকা',
    jumpTemplates: '৭টি C কোড',
    jumpFormulas: '৮টি সূত্র',
    jumpMisprints: 'ভুল-সংশোধনী',
    allUnits: 'সব ইউনিট',
    unitShort: (u) => `ইউনিট ${u}`,
    searchPlaceholder: 'অ্যালগরিদম, সূত্র, C কোড বা ভুল-সংশোধনী খুঁজুন...',
    catAll: 'সব বিষয়',
    catSearching: 'সার্চিং',
    catStructures: 'ডেটা স্ট্রাকচার',
    catSorting: 'সর্টিং (৭টি)',
    catGraphs: 'গ্রাফ',
    matrixTitle: 'মাস্টার Big-O কমপ্লেক্সিটি ম্যাট্রিক্স',
    matrixSubtitle: 'সাজানোর জন্য কলাম শিরোনামে ক্লিক করুন। যেকোনো অ্যালগরিদম Visualizer-এ ট্রেস করুন।',
    colAlgorithm: 'অ্যালগরিদম / স্ট্রাকচার',
    colUnit: 'ইউনিট',
    colBest: 'সেরা',
    colAvg: 'গড়',
    colWorst: 'সবচেয়ে খারাপ',
    colSpace: 'মেমোরি',
    colProps: 'স্টেবল / ইন-প্লেস',
    colExamNote: 'MAKAUT পরীক্ষার নোট',
    stableYes: 'স্টেবল',
    stableNo: 'আনস্টেবল',
    inPlaceYes: 'ইন-প্লেস',
    inPlaceNo: 'অতিরিক্ত স্পেস',
    traceBtn: 'ট্রেস করুন',
    lessonBtn: 'পাঠ',
    templatesTitle: 'পরীক্ষার জন্য প্রস্তুত C কোড টেমপ্লেট',
    templatesSubtitle: 'MAKAUT গ্রুপ B ও C-তে সবচেয়ে বেশি আসা প্রশ্নের নির্ভুল ও পরিচ্ছন্ন C কোড।',
    copyCode: 'কোড কপি করুন',
    copied: 'কপি হয়েছে',
    examTipLabel: 'পরীক্ষার টিপস',
    formulasTitle: 'গুরুত্বপূর্ণ সূত্র ও প্রমাণ',
    formulasSubtitle: 'ইউনিট ১–৪ জুড়ে নিয়মিত আসা গাণিতিক ও রেকারেন্স সূত্রসমূহ।',
    workedLabel: 'দ্রুত উদাহরণ',
    trapLabel: 'পরীক্ষার ফাঁদ',
    misprintsTitle: 'যাচাইকৃত MAKAUT Organizer ভুল-উত্তর সতর্কতা',
    misprintsSubtitle: (count) =>
      `PYQ ব্যাংক থেকে সরাসরি সংযুক্ত: ${count}টি বইয়ে ছাপা ভুল উত্তর প্রমাণসহ সংশোধন করা হয়েছে।`,
    colQuestion: 'প্রশ্ন ও সূত্র',
    colPrinted: 'বইয়ে ছাপা ভুল উত্তর',
    colVerified: 'প্রমাণিত সঠিক উত্তর',
    practicePyq: 'প্রশ্ন অনুশীলন',
    noMatches: 'আপনার বর্তমান অনুসন্ধান বা ইউনিট ফিল্টারে কোনো তথ্য মেলেনি।',
    clearFilters: 'ফিল্টার রিসেট করুন',
  },
  hinglish: {
    title: 'Last-Night Printable Cram Sheet & Big-O Matrix',
    subtitle:
      'Ek hi A4-ready sheet mein saare high-yield Big-O bounds, bug-free MAKAUT C code templates, formulas aur verified Organizer misprint fixes.',
    printBtn: 'Print / Save PDF',
    printHeader: 'MAKAUT PCC-CS301 (Data Structure & Algorithm) — Last-Night Cram Sheet',
    jumpMatrix: 'Big-O Matrix',
    jumpTemplates: '7 C Templates',
    jumpFormulas: '8 Formulas',
    jumpMisprints: 'Misprint Guard',
    allUnits: 'All Units',
    unitShort: (u) => `Unit ${u}`,
    searchPlaceholder: 'Algorithm, formula, C template ya misprint search karo...',
    catAll: 'All Topics',
    catSearching: 'Searching',
    catStructures: 'Data Structures',
    catSorting: 'Sorting (All 7)',
    catGraphs: 'Graphs',
    matrixTitle: 'Master Big-O Complexity Matrix',
    matrixSubtitle: 'Sort karne ke liye column headers par click karo. Supported algorithms ko Visualizer mein live trace karo.',
    colAlgorithm: 'Algorithm / Structure',
    colUnit: 'Unit',
    colBest: 'Best',
    colAvg: 'Average',
    colWorst: 'Worst',
    colSpace: 'Space',
    colProps: 'Stable / In-Place',
    colExamNote: 'MAKAUT Exam Note',
    stableYes: 'Stable',
    stableNo: 'Unstable',
    inPlaceYes: 'In-place',
    inPlaceNo: 'Aux space',
    traceBtn: 'Trace',
    lessonBtn: 'Lesson',
    templatesTitle: 'Exam-Ready C Code Templates',
    templatesSubtitle: 'MAKAUT Group B aur C ke sabse repeated coding questions ke clean, bug-free C templates.',
    copyCode: 'Copy C Code',
    copied: 'Copied',
    examTipLabel: 'Exam Tip',
    formulasTitle: 'Must-Know Formulas & Derivations',
    formulasSubtitle: 'Units 1–4 ke most-tested numerical aur recurrence formulas.',
    workedLabel: 'Quick Check',
    trapLabel: 'Exam Trap',
    misprintsTitle: 'Verified MAKAUT Organizer Misprint Warnings',
    misprintsSubtitle: (count) =>
      `PYQ bank se live-synced: ${count} printed Organizer answer-key errors verify aur fix kiye gaye hain.`,
    colQuestion: 'Question & Source',
    colPrinted: 'Printed Organizer (Wrong)',
    colVerified: 'Verified Exam Answer',
    practicePyq: 'Practice PYQ',
    noMatches: 'Current search ya unit filter se koi cram-sheet item match nahi hua.',
    clearFilters: 'Filters Reset Karo',
  },
};

function complexityRank(expr: string): number {
  const s = expr.toLowerCase();
  if (s.includes('o(1)')) return 1;
  if (s.includes('log log')) return 2;
  if (s.includes('log_m') || s.includes('o(log n)')) return 3;
  if (s.includes('v + e')) return 4;
  if (s.includes('o(n)') && !s.includes('log') && !s.includes('²')) return 5;
  if (s.includes('d(n+k)')) return 6;
  if (s.includes('e log v')) return 7;
  if (s.includes('n log n')) return 8;
  if (s.includes('²')) return 9;
  return 10;
}

export const CramSheetView: React.FC<CramSheetViewProps> = ({
  focusId,
  onClearFocus,
  onOpenLesson,
  onOpenVisualizerTemplate,
  onPracticePyq,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [unitFilter, setUnitFilter] = useState<0 | PyqUnit>(0);
  const [categoryFilter, setCategoryFilter] = useState<'all' | ComplexityCategory>('all');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('default');
  const [sortAsc, setSortAsc] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const liveMisprints = useMemo(() => getLiveOrganizerMisprints(), []);

  const focusedRowId = useMemo(() => {
    if (!focusId) return null;
    const exact = COMPLEXITY_MATRIX.find((row) => row.id === focusId);
    if (exact) return exact.id;
    const byViz = COMPLEXITY_MATRIX.find((row) => row.visualizerId === focusId);
    return byViz?.id ?? null;
  }, [focusId]);

  // Scroll & highlight focused row when bridged from Visualizer Lab
  useEffect(() => {
    if (!focusedRowId) return;
    setUnitFilter(0);
    setCategoryFilter('all');
    setSearch('');
    const raf = window.requestAnimationFrame(() => {
      const target = document.getElementById(`cram-row-${focusedRowId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [focusedRowId]);

  const q = search.trim().toLowerCase();

  const filteredMatrix = useMemo(() => {
    const base = COMPLEXITY_MATRIX.filter((row) => {
      if (unitFilter !== 0 && row.unit !== unitFilter) return false;
      if (categoryFilter !== 'all' && row.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        row.name[lang].toLowerCase().includes(q) ||
        row.name.en.toLowerCase().includes(q) ||
        row.examNote[lang].toLowerCase().includes(q) ||
        row.avgTime.toLowerCase().includes(q) ||
        row.worstTime.toLowerCase().includes(q)
      );
    });

    if (sortKey === 'default') return base;

    const sorted = [...base].sort((a: ComplexityRow, b: ComplexityRow) => {
      let cmp = 0;
      if (sortKey === 'name') cmp = a.name.en.localeCompare(b.name.en);
      else if (sortKey === 'unit') cmp = a.unit - b.unit;
      else if (sortKey === 'avgTime') cmp = complexityRank(a.avgTime) - complexityRank(b.avgTime);
      else if (sortKey === 'worstTime') cmp = complexityRank(a.worstTime) - complexityRank(b.worstTime);
      return sortAsc ? cmp : -cmp;
    });
    return sorted;
  }, [unitFilter, categoryFilter, q, lang, sortKey, sortAsc]);

  const filteredTemplates = useMemo(() => {
    return EXAM_C_TEMPLATES.filter((tpl) => {
      if (unitFilter !== 0 && tpl.unit !== unitFilter) return false;
      if (!q) return true;
      return (
        tpl.title[lang].toLowerCase().includes(q) ||
        tpl.title.en.toLowerCase().includes(q) ||
        tpl.examTip[lang].toLowerCase().includes(q) ||
        tpl.code.toLowerCase().includes(q)
      );
    });
  }, [unitFilter, q, lang]);

  const filteredFormulas = useMemo(() => {
    return EXAM_FORMULAS.filter((fm) => {
      if (unitFilter !== 0 && fm.unit !== unitFilter) return false;
      if (!q) return true;
      return (
        fm.title[lang].toLowerCase().includes(q) ||
        fm.title.en.toLowerCase().includes(q) ||
        fm.formula.toLowerCase().includes(q) ||
        fm.workedExample[lang].toLowerCase().includes(q) ||
        fm.examTrap[lang].toLowerCase().includes(q)
      );
    });
  }, [unitFilter, q, lang]);

  const filteredMisprints = useMemo(() => {
    return liveMisprints.filter((item) => {
      if (unitFilter !== 0 && item.unit !== unitFilter) return false;
      if (!q) return true;
      return (
        item.prompt[lang].toLowerCase().includes(q) ||
        item.prompt.en.toLowerCase().includes(q) ||
        (item.organizerCorrection?.printedAnswer[lang].toLowerCase().includes(q) ?? false) ||
        (item.organizerCorrection?.verifiedAnswer[lang].toLowerCase().includes(q) ?? false)
      );
    });
  }, [liveMisprints, unitFilter, q, lang]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((a) => !a);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const handleCopyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in non-secure context; degrade silently
    }
  };

  const totalMatches =
    filteredMatrix.length +
    filteredTemplates.length +
    filteredFormulas.length +
    filteredMisprints.length;

  return (
    <div className="space-y-7">
      {/* Print-Only Formal Academic Header */}
      <div className="print-only border-b-2 border-slate-900 pb-2 mb-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-base font-bold text-slate-900">{c.printHeader}</h1>
          <span className="font-mono text-[10px] text-slate-600">
            {new Date().toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Screen Header & Controls Toolbar */}
      <section className="no-print rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <h2 className="text-xl font-semibold text-slate-900 tracking-tight">{c.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{c.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#0F172A] text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{c.printBtn}</span>
          </button>
        </div>

        {/* Section Jump Links */}
        <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-slate-100 text-xs font-medium">
          <a href="#cram-matrix" className="text-[#1D4ED8] hover:underline whitespace-nowrap">
            1. {c.jumpMatrix} ({COMPLEXITY_MATRIX.length})
          </a>
          <a href="#cram-templates" className="text-[#1D4ED8] hover:underline whitespace-nowrap">
            2. {c.jumpTemplates}
          </a>
          <a href="#cram-formulas" className="text-[#1D4ED8] hover:underline whitespace-nowrap">
            3. {c.jumpFormulas}
          </a>
          <a href="#cram-misprints" className="text-[#1D4ED8] hover:underline whitespace-nowrap">
            4. {c.jumpMisprints} ({liveMisprints.length})
          </a>
        </div>

        {/* Unit Filter + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by syllabus unit">
            {([0, 1, 2, 3, 4] as const).map((u) => {
              const active = unitFilter === u;
              return (
                <button
                  key={u}
                  type="button"
                  onClick={() => {
                    setUnitFilter(u);
                    onClearFocus?.();
                  }}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {u === 0 ? c.allUnits : c.unitShort(u)}
                </button>
              );
            })}
          </div>

          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={c.searchPlaceholder}
              className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
            />
          </div>
        </div>
      </section>

      {totalMatches === 0 && (
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-sm text-slate-600">{c.noMatches}</p>
          <button
            type="button"
            onClick={() => {
              setUnitFilter(0);
              setCategoryFilter('all');
              setSearch('');
              onClearFocus?.();
            }}
            className="px-3.5 py-1.5 text-xs font-medium rounded-md bg-[#0F172A] text-white hover:bg-slate-800 cursor-pointer"
          >
            {c.clearFilters}
          </button>
        </div>
      )}

      {/* SECTION 1: MASTER BIG-O COMPLEXITY MATRIX */}
      {filteredMatrix.length > 0 && (
        <section
          id="cram-matrix"
          className="rounded-lg border border-slate-200 bg-white overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                {c.matrixTitle}
              </h3>
              <p className="no-print text-xs text-slate-500 mt-0.5">{c.matrixSubtitle}</p>
            </div>

            <div
              className="no-print inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200/80"
              role="group"
              aria-label="Filter matrix by topic"
            >
              {(
                [
                  { id: 'all', label: c.catAll },
                  { id: 'searching', label: c.catSearching },
                  { id: 'structures', label: c.catStructures },
                  { id: 'sorting', label: c.catSorting },
                  { id: 'graphs', label: c.catGraphs },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  aria-pressed={categoryFilter === cat.id}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    categoryFilter === cat.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="py-2.5 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('name')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 whitespace-nowrap cursor-pointer"
                    >
                      <span>{c.colAlgorithm}</span>
                      <ArrowUpDown className="w-3 h-3 no-print" />
                    </button>
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('unit')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>{c.colUnit}</span>
                      <ArrowUpDown className="w-3 h-3 no-print" />
                    </button>
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">{c.colBest}</th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('avgTime')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>{c.colAvg}</span>
                      <ArrowUpDown className="w-3 h-3 no-print" />
                    </button>
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('worstTime')}
                      className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                    >
                      <span>{c.colWorst}</span>
                      <ArrowUpDown className="w-3 h-3 no-print" />
                    </button>
                  </th>
                  <th className="py-2.5 px-3 whitespace-nowrap">{c.colSpace}</th>
                  <th className="py-2.5 px-3 whitespace-nowrap">{c.colProps}</th>
                  <th className="py-2.5 px-4 whitespace-nowrap">{c.colExamNote}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMatrix.map((row) => {
                  const isFocused = Boolean(focusedRowId) && row.id === focusedRowId;

                  return (
                    <tr
                      key={row.id}
                      id={`cram-row-${row.id}`}
                      className={`print-keep transition-colors ${
                        isFocused
                          ? 'bg-[#EFF6FF]/75 outline-2 -outline-offset-2 outline-[#1D4ED8]'
                          : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="py-3 px-4 font-medium text-slate-900">
                        <div>{row.name[lang]}</div>
                        <div className="no-print mt-1 flex flex-wrap items-center gap-3 text-[11px]">
                          {row.visualizerId && (
                            <button
                              type="button"
                              onClick={() => onOpenVisualizerTemplate(row.visualizerId!)}
                              className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline cursor-pointer"
                            >
                              <PlayCircle className="w-3 h-3" />
                              <span>{c.traceBtn}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenLesson(row.lessonId)}
                            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 hover:underline cursor-pointer"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>{c.lessonBtn}</span>
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        U{row.unit}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-emerald-700 tabular-nums whitespace-nowrap">
                        {row.bestTime}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {row.avgTime}
                      </td>
                      <td
                        className={`py-3 px-3 font-mono text-xs tabular-nums whitespace-nowrap ${
                          row.worstTime.includes('²') ? 'text-rose-700 font-medium' : 'text-slate-700'
                        }`}
                      >
                        {row.worstTime}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        {row.space}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-600 whitespace-nowrap">
                        {row.stable !== 'na' || row.inPlace !== 'na' ? (
                          <span>
                            {row.stable === 'yes'
                              ? c.stableYes
                              : row.stable === 'no'
                                ? c.stableNo
                                : '—'}{' '}
                            ·{' '}
                            {row.inPlace === 'yes'
                              ? c.inPlaceYes
                              : row.inPlace === 'no'
                                ? c.inPlaceNo
                                : '—'}
                          </span>
                        ) : (
                          '—'
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 leading-relaxed min-w-[220px]">
                        {row.examNote[lang]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION 2: EXAM-READY C CODE TEMPLATES */}
      {filteredTemplates.length > 0 && (
        <section id="cram-templates" className="space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              {c.templatesTitle}
            </h3>
            <p className="no-print text-xs sm:text-sm text-slate-500 mt-0.5">
              {c.templatesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredTemplates.map((tpl) => {
              const isCopied = copiedId === tpl.id;
              return (
                <article
                  key={tpl.id}
                  className="print-keep rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col"
                >
                  <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 tabular-nums">
                        <span className="font-semibold text-[#1D4ED8]">U{tpl.unit}</span>
                        <span>·</span>
                        <span>{tpl.complexity}</span>
                      </div>
                      <h4 className="mt-0.5 text-sm font-semibold text-slate-900">
                        {tpl.title[lang]}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopyCode(tpl.id, tpl.code)}
                      className={`no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isCopied
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{c.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{c.copyCode}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-4 text-xs font-mono leading-relaxed text-slate-900 bg-slate-50/30 overflow-x-auto flex-1">
                    <code>{tpl.code}</code>
                  </pre>

                  <div className="px-4 py-3 border-t border-slate-100 bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
                    <p className="text-slate-600 leading-relaxed flex-1">
                      <span className="font-semibold text-slate-900">{c.examTipLabel}: </span>
                      {tpl.examTip[lang]}
                    </p>
                    <div className="no-print flex items-center gap-3 shrink-0">
                      {tpl.visualizerId && (
                        <button
                          type="button"
                          onClick={() => onOpenVisualizerTemplate(tpl.visualizerId!)}
                          className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          <span>{c.traceBtn}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenLesson(tpl.lessonId)}
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{c.lessonBtn}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 3: KEY FORMULAS & DERIVATIONS */}
      {filteredFormulas.length > 0 && (
        <section id="cram-formulas" className="space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              {c.formulasTitle}
            </h3>
            <p className="no-print text-xs sm:text-sm text-slate-500 mt-0.5">
              {c.formulasSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFormulas.map((fm) => (
              <article
                key={fm.id}
                className="print-keep rounded-lg border border-slate-200 bg-white p-4 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">{fm.title[lang]}</h4>
                  <span className="font-mono text-xs text-slate-500 shrink-0">U{fm.unit}</span>
                </div>

                <pre className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-mono text-slate-900 leading-relaxed overflow-x-auto whitespace-pre-wrap">
                  {fm.formula}
                </pre>

                <p className="text-xs text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">{c.workedLabel}: </span>
                  {fm.workedExample[lang]}
                </p>

                <div className="rounded-md border border-amber-200 bg-amber-50/60 px-3 py-2 text-xs text-amber-950 leading-relaxed">
                  <span className="font-semibold">{c.trapLabel}: </span>
                  {fm.examTrap[lang]}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: LIVE-SYNCED ORGANIZER MISPRINT WARNINGS */}
      {filteredMisprints.length > 0 && (
        <section
          id="cram-misprints"
          className="rounded-lg border border-amber-200/90 bg-white overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-amber-200/80 bg-amber-50/40 flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                {c.misprintsTitle} ({filteredMisprints.length})
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {c.misprintsSubtitle(liveMisprints.length)}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="py-2.5 px-4">{c.colUnit}</th>
                  <th className="py-2.5 px-4">{c.colQuestion}</th>
                  <th className="py-2.5 px-4">{c.colPrinted}</th>
                  <th className="py-2.5 px-4">{c.colVerified}</th>
                  <th className="no-print py-2.5 px-4 text-right" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMisprints.map((item) => {
                  const corr = item.organizerCorrection!;
                  return (
                    <tr key={item.id} className="print-keep hover:bg-slate-50/60 align-top">
                      <td className="py-3 px-4 font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                        U{item.unit} · {item.group}
                      </td>
                      <td className="py-3 px-4 text-slate-800 max-w-sm">
                        <p className="font-medium leading-snug line-clamp-2">
                          {item.prompt[lang]}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                          {corr.citation}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-rose-800 line-through">
                        {corr.printedAnswer[lang]}
                      </td>
                      <td className="py-3 px-4 text-emerald-900 font-medium">
                        {corr.verifiedAnswer[lang]}
                      </td>
                      <td className="no-print py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onPracticePyq(item.id)}
                          className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          {c.practicePyq}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
