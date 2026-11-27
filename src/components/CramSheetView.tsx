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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';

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
      'Every high-yield complexity bound, bug-free MAKAUT C code template, derivation formula, and verified exam-guide answer-key correction on one A4-ready sheet.',
    printBtn: 'Print / Save PDF',
    printHeader: 'MAKAUT PCC-CS301 (Data Structure & Algorithm) — Exam Cram Sheet',
    jumpMatrix: 'Big-O Matrix',
    jumpTemplates: '7 C Templates',
    jumpFormulas: '8 Formulas',
    jumpMisprints: 'Answer-Key Fixes',
    allUnits: 'All Units',
    unitShort: (u) => `Unit ${u}`,
    searchPlaceholder: 'Search algorithm, formula, C template, or correction...',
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
    misprintsTitle: 'Verified Exam Guide Answer-Key Corrections',
    misprintsSubtitle: (count) =>
      `Live-synced from the PYQ bank: ${count} known answer-key errors in popular exam guides verified and corrected so you never lose easy Group A/B/C marks.`,
    colQuestion: 'Question & Source',
    colPrinted: 'Common Guide Answer (Wrong)',
    colVerified: 'Verified Exam Answer',
    practicePyq: 'Practice PYQ',
    noMatches: 'No cram-sheet items match your current search or unit filter.',
    clearFilters: 'Reset Filters',
  },
  bn: {
    title: 'পরীক্ষার আগের রাতের প্রিন্টেবল Cram Sheet ও Big-O তালিকা',
    subtitle:
      'একটি A4-প্রস্তুত পাতায় সব গুরুত্বপূর্ণ টাইম-স্পেস কমপ্লেক্সিটি, নির্ভুল C কোড টেমপ্লেট, সূত্রাবলি এবং যাচাইকৃত Exam Guide ভুল-উত্তর সংশোধনী।',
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
    misprintsTitle: 'যাচাইকৃত Exam Guide ভুল-উত্তর সংশোধনী',
    misprintsSubtitle: (count) =>
      `PYQ ব্যাংক থেকে সরাসরি সংযুক্ত: প্রচলিত গাইডের ${count}টি ভুল উত্তর প্রমাণসহ সংশোধন করা হয়েছে।`,
    colQuestion: 'প্রশ্ন ও সূত্র',
    colPrinted: 'প্রচলিত গাইডের ভুল উত্তর',
    colVerified: 'প্রমাণিত সঠিক উত্তর',
    practicePyq: 'প্রশ্ন অনুশীলন',
    noMatches: 'আপনার বর্তমান অনুসন্ধান বা ইউনিট ফিল্টারে কোনো তথ্য মেলেনি।',
    clearFilters: 'ফিল্টার রিসেট করুন',
  },
  hinglish: {
    title: 'Last-Night Printable Cram Sheet & Big-O Matrix',
    subtitle:
      'Ek hi A4-ready sheet mein saare high-yield Big-O bounds, bug-free MAKAUT C code templates, formulas aur verified exam-guide answer-key corrections.',
    printBtn: 'Print / Save PDF',
    printHeader: 'MAKAUT PCC-CS301 (Data Structure & Algorithm) — Last-Night Cram Sheet',
    jumpMatrix: 'Big-O Matrix',
    jumpTemplates: '7 C Templates',
    jumpFormulas: '8 Formulas',
    jumpMisprints: 'Answer-Key Fixes',
    allUnits: 'All Units',
    unitShort: (u) => `Unit ${u}`,
    searchPlaceholder: 'Algorithm, formula, C template ya correction search karo...',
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
    misprintsTitle: 'Verified Exam Guide Answer-Key Corrections',
    misprintsSubtitle: (count) =>
      `PYQ bank se live-synced: popular exam guides ki ${count} answer-key errors verify aur fix ki gayi hain.`,
    colQuestion: 'Question & Source',
    colPrinted: 'Common Guide Answer (Wrong)',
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
      <div className="print-only border-b-2 border-foreground pb-2 mb-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-base font-bold text-foreground">{c.printHeader}</h1>
          <span className="font-mono text-[10px] text-muted-foreground">
            {new Date().toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Screen Header & Controls Toolbar */}
      <Card className="no-print">
        <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <CardTitle className="text-xl font-semibold tracking-tight">{c.title}</CardTitle>
            <CardDescription className="text-sm leading-relaxed">{c.subtitle}</CardDescription>
          </div>
          <Button
            type="button"
            onClick={() => window.print()}
            className="whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            <span>{c.printBtn}</span>
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Section Jump Links */}
          <Separator />
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a href="#cram-matrix" className="text-primary hover:underline whitespace-nowrap">
              1. {c.jumpMatrix} ({COMPLEXITY_MATRIX.length})
            </a>
            <a href="#cram-templates" className="text-primary hover:underline whitespace-nowrap">
              2. {c.jumpTemplates}
            </a>
            <a href="#cram-formulas" className="text-primary hover:underline whitespace-nowrap">
              3. {c.jumpFormulas}
            </a>
            <a href="#cram-misprints" className="text-primary hover:underline whitespace-nowrap">
              4. {c.jumpMisprints} ({liveMisprints.length})
            </a>
          </div>

          {/* Unit Filter + Search */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by syllabus unit">
              {([0, 1, 2, 3, 4] as const).map((u) => {
                const active = unitFilter === u;
                return (
                  <Button
                    key={u}
                    type="button"
                    size="sm"
                    variant={active ? 'default' : 'outline'}
                    onClick={() => {
                      setUnitFilter(u);
                      onClearFocus?.();
                    }}
                    aria-pressed={active}
                    className="whitespace-nowrap"
                  >
                    {u === 0 ? c.allUnits : c.unitShort(u)}
                  </Button>
                );
              })}
            </div>

            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={c.searchPlaceholder}
                className="pl-9"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {totalMatches === 0 && (
        <Card>
          <CardContent className="p-8 text-center space-y-3">
            <p className="text-sm text-muted-foreground">{c.noMatches}</p>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setUnitFilter(0);
                setCategoryFilter('all');
                setSearch('');
                onClearFocus?.();
              }}
            >
              {c.clearFilters}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* SECTION 1: MASTER BIG-O COMPLEXITY MATRIX */}
      {filteredMatrix.length > 0 && (
        <Card id="cram-matrix" className="py-0 gap-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-foreground">
                {c.matrixTitle}
              </h3>
              <p className="no-print text-xs text-muted-foreground mt-0.5">{c.matrixSubtitle}</p>
            </div>

            <Tabs
              value={categoryFilter}
              onValueChange={(val) => setCategoryFilter(val as 'all' | ComplexityCategory)}
              className="no-print"
            >
              <TabsList>
                <TabsTrigger value="all">{c.catAll}</TabsTrigger>
                <TabsTrigger value="searching">{c.catSearching}</TabsTrigger>
                <TabsTrigger value="structures">{c.catStructures}</TabsTrigger>
                <TabsTrigger value="sorting">{c.catSorting}</TabsTrigger>
                <TabsTrigger value="graphs">{c.catGraphs}</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="px-4 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('name')}
                    className="inline-flex items-center gap-1 hover:text-foreground whitespace-nowrap cursor-pointer"
                  >
                    <span>{c.colAlgorithm}</span>
                    <ArrowUpDown className="w-3 h-3 no-print" />
                  </button>
                </TableHead>
                <TableHead className="px-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('unit')}
                    className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                  >
                    <span>{c.colUnit}</span>
                    <ArrowUpDown className="w-3 h-3 no-print" />
                  </button>
                </TableHead>
                <TableHead className="px-3 whitespace-nowrap">{c.colBest}</TableHead>
                <TableHead className="px-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('avgTime')}
                    className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                  >
                    <span>{c.colAvg}</span>
                    <ArrowUpDown className="w-3 h-3 no-print" />
                  </button>
                </TableHead>
                <TableHead className="px-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => handleSort('worstTime')}
                    className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                  >
                    <span>{c.colWorst}</span>
                    <ArrowUpDown className="w-3 h-3 no-print" />
                  </button>
                </TableHead>
                <TableHead className="px-3 whitespace-nowrap">{c.colSpace}</TableHead>
                <TableHead className="px-3 whitespace-nowrap">{c.colProps}</TableHead>
                <TableHead className="px-4 whitespace-nowrap">{c.colExamNote}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMatrix.map((row) => {
                const isFocused = Boolean(focusedRowId) && row.id === focusedRowId;

                return (
                  <TableRow
                    key={row.id}
                    id={`cram-row-${row.id}`}
                    className={`print-keep ${
                      isFocused
                        ? 'bg-primary/10 outline-2 -outline-offset-2 outline-primary'
                        : ''
                    }`}
                  >
                    <TableCell className="py-3 px-4 font-medium text-foreground">
                      <div>{row.name[lang]}</div>
                      <div className="no-print mt-1 flex flex-wrap items-center gap-3 text-[11px]">
                        {row.visualizerId && (
                          <button
                            type="button"
                            onClick={() => onOpenVisualizerTemplate(row.visualizerId!)}
                            className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
                          >
                            <PlayCircle className="w-3 h-3" />
                            <span>{c.traceBtn}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenLesson(row.lessonId)}
                          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline cursor-pointer"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>{c.lessonBtn}</span>
                        </button>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 px-3 font-mono text-xs text-muted-foreground tabular-nums whitespace-nowrap">
                      U{row.unit}
                    </TableCell>
                    <TableCell className="py-3 px-3 font-mono text-xs text-emerald-600 dark:text-emerald-400 tabular-nums whitespace-nowrap">
                      {row.bestTime}
                    </TableCell>
                    <TableCell className="py-3 px-3 font-mono text-xs font-semibold text-foreground tabular-nums whitespace-nowrap">
                      {row.avgTime}
                    </TableCell>
                    <TableCell
                      className={`py-3 px-3 font-mono text-xs tabular-nums whitespace-nowrap ${
                        row.worstTime.includes('²')
                          ? 'text-destructive font-medium'
                          : 'text-foreground/80'
                      }`}
                    >
                      {row.worstTime}
                    </TableCell>
                    <TableCell className="py-3 px-3 font-mono text-xs text-foreground/80 tabular-nums whitespace-nowrap">
                      {row.space}
                    </TableCell>
                    <TableCell className="py-3 px-3 text-xs text-muted-foreground whitespace-nowrap">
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
                    </TableCell>
                    <TableCell className="py-3 px-4 text-xs text-muted-foreground leading-relaxed min-w-[220px] whitespace-normal">
                      {row.examNote[lang]}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* SECTION 2: EXAM-READY C CODE TEMPLATES */}
      {filteredTemplates.length > 0 && (
        <section id="cram-templates" className="space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-foreground">
              {c.templatesTitle}
            </h3>
            <p className="no-print text-xs sm:text-sm text-muted-foreground mt-0.5">
              {c.templatesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredTemplates.map((tpl) => {
              const isCopied = copiedId === tpl.id;
              return (
                <Card
                  key={tpl.id}
                  className="print-keep py-0 gap-0 overflow-hidden flex flex-col"
                >
                  <div className="px-4 py-3 border-b border-border bg-muted/50 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground tabular-nums">
                        <Badge variant="secondary" className="font-mono text-[10px]">
                          U{tpl.unit}
                        </Badge>
                        <span>{tpl.complexity}</span>
                      </div>
                      <h4 className="mt-1 text-sm font-semibold text-foreground">
                        {tpl.title[lang]}
                      </h4>
                    </div>

                    <Button
                      type="button"
                      size="xs"
                      variant={isCopied ? 'secondary' : 'outline'}
                      onClick={() => void handleCopyCode(tpl.id, tpl.code)}
                      className={`no-print whitespace-nowrap shrink-0 ${
                        isCopied ? 'text-emerald-600 dark:text-emerald-400 border-emerald-500/30' : ''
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
                    </Button>
                  </div>

                  <pre className="p-4 text-xs font-mono leading-relaxed text-foreground bg-muted/20 overflow-x-auto flex-1">
                    <code>{tpl.code}</code>
                  </pre>

                  <CardFooter className="px-4 py-3 border-t border-border bg-card flex flex-wrap items-center justify-between gap-2 text-xs">
                    <p className="text-muted-foreground leading-relaxed flex-1">
                      <span className="font-semibold text-foreground">{c.examTipLabel}: </span>
                      {tpl.examTip[lang]}
                    </p>
                    <div className="no-print flex items-center gap-3 shrink-0">
                      {tpl.visualizerId && (
                        <button
                          type="button"
                          onClick={() => onOpenVisualizerTemplate(tpl.visualizerId!)}
                          className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          <span>{c.traceBtn}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenLesson(tpl.lessonId)}
                        className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{c.lessonBtn}</span>
                      </button>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 3: KEY FORMULAS & DERIVATIONS */}
      {filteredFormulas.length > 0 && (
        <section id="cram-formulas" className="space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-foreground">
              {c.formulasTitle}
            </h3>
            <p className="no-print text-xs sm:text-sm text-muted-foreground mt-0.5">
              {c.formulasSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFormulas.map((fm) => (
              <Card key={fm.id} className="print-keep" size="sm">
                <CardContent className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-foreground">{fm.title[lang]}</h4>
                    <Badge variant="outline" className="font-mono text-[10px] shrink-0">
                      U{fm.unit}
                    </Badge>
                  </div>

                  <pre className="rounded-md border border-border bg-muted/50 px-3 py-2.5 text-xs font-mono text-foreground leading-relaxed overflow-x-auto whitespace-pre-wrap">
                    {fm.formula}
                  </pre>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">{c.workedLabel}: </span>
                    {fm.workedExample[lang]}
                  </p>

                  <div className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                    <span className="font-semibold">{c.trapLabel}: </span>
                    {fm.examTrap[lang]}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: LIVE-SYNCED ORGANIZER MISPRINT WARNINGS */}
      {filteredMisprints.length > 0 && (
        <Card
          id="cram-misprints"
          className="py-0 gap-0 border-amber-500/40 overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-amber-500/30 bg-amber-500/10 flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-foreground">
                {c.misprintsTitle} ({filteredMisprints.length})
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                {c.misprintsSubtitle(liveMisprints.length)}
              </p>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="px-4">{c.colUnit}</TableHead>
                <TableHead className="px-4">{c.colQuestion}</TableHead>
                <TableHead className="px-4">{c.colPrinted}</TableHead>
                <TableHead className="px-4">{c.colVerified}</TableHead>
                <TableHead className="no-print px-4 text-right" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMisprints.map((item) => {
                const corr = item.organizerCorrection!;
                return (
                  <TableRow key={item.id} className="print-keep align-top">
                    <TableCell className="py-3 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap tabular-nums">
                      U{item.unit} · {item.group}
                    </TableCell>
                    <TableCell className="py-3 px-4 text-foreground max-w-sm whitespace-normal">
                      <p className="font-medium leading-snug line-clamp-2">
                        {item.prompt[lang]}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                        {corr.citation}
                      </p>
                    </TableCell>
                    <TableCell className="py-3 px-4 text-destructive line-through whitespace-normal">
                      {corr.printedAnswer[lang]}
                    </TableCell>
                    <TableCell className="py-3 px-4 text-emerald-700 dark:text-emerald-400 font-medium whitespace-normal">
                      {corr.verifiedAnswer[lang]}
                    </TableCell>
                    <TableCell className="no-print py-3 px-4 text-right whitespace-nowrap">
                      <Button
                        type="button"
                        variant="link"
                        size="xs"
                        onClick={() => onPracticePyq(item.id)}
                      >
                        {c.practicePyq}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
};
