import { AppLanguage } from '../types/curriculum';

export interface PageSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogLocale: string;
  siteName: string;
}

export interface SeoContextInput {
  view: 'home' | 'dashboard' | 'path' | 'lesson' | 'c-topic' | 'visualizer' | 'pyq' | 'progress';
  lang: AppLanguage;
  origin: string;
  pathname: string;
  pathTrack?: 'dsa' | 'c-mastery';
  pyqMode?: 'bank' | 'mock' | 'cram';
  progressSubtab?: 'review' | 'achievements';
  lessonTitle?: string;
  lessonObjective?: string;
  cTopicTitle?: string;
  cTopicSummary?: string;
}

const SITE_NAME = 'DSA Mentor';
const DEFAULT_TITLE = 'DSA Mentor — Understand, Trace, and Code Algorithms';
const DEFAULT_DESCRIPTION =
  'A step-by-step Data Structures & Algorithms mentor that helps beginners understand algorithms by predicting, tracing, and coding them.';

export function resolveOgLocale(lang: AppLanguage): string {
  if (lang === 'bn') return 'bn_IN';
  if (lang === 'hinglish') return 'en_IN';
  return 'en_US';
}

export function buildCanonicalUrl(origin: string, pathname: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalizedPath = cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') : '/';
  return `${cleanOrigin}${normalizedPath}`;
}

function clampMetaText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

export function buildPageSeoMetadata(input: SeoContextInput): PageSeoMetadata {
  const canonicalUrl = buildCanonicalUrl(input.origin, input.pathname);
  const ogLocale = resolveOgLocale(input.lang);

  switch (input.view) {
    case 'path':
      if (input.pathTrack === 'c-mastery') {
        return {
          title: 'Core C Programming Mastery Track — DSA Mentor',
          description:
            'Master C programming from variables to pointers and files with line-by-line dry runs, memory trace quizzes, and concept checks.',
          canonicalUrl,
          ogType: 'website',
          ogLocale,
          siteName: SITE_NAME,
        };
      }
      return {
        title: 'PCC-CS301 DSA Learning Path & Syllabus — DSA Mentor',
        description:
          'Follow all 4 units of the MAKAUT PCC-CS301 Data Structures & Algorithms syllabus with guided traces, coding labs, and recall checks.',
        canonicalUrl,
        ogType: 'website',
        ogLocale,
        siteName: SITE_NAME,
      };

    case 'lesson': {
      const title = input.lessonTitle
        ? clampMetaText(`${input.lessonTitle} — DSA Mentor`, 60)
        : DEFAULT_TITLE;
      const description = input.lessonObjective
        ? clampMetaText(
            `Learn ${input.lessonTitle ?? 'this DSA topic'} with interactive traces and C coding practice. ${input.lessonObjective}`,
            160
          )
        : DEFAULT_DESCRIPTION;
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        ogLocale,
        siteName: SITE_NAME,
      };
    }

    case 'c-topic': {
      const title = input.cTopicTitle
        ? clampMetaText(`${input.cTopicTitle} | Core C — DSA Mentor`, 60)
        : 'Core C Programming Mastery — DSA Mentor';
      const description = input.cTopicSummary
        ? clampMetaText(
            `Line-by-line C program walkthrough, memory dry-run lab, and mastery verification for ${input.cTopicTitle ?? 'Core C'}. ${input.cTopicSummary}`,
            160
          )
        : 'Master Core C programming through line-by-line code explanations, interactive memory dry runs, trace quizzes, and concept checks.';
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        ogLocale,
        siteName: SITE_NAME,
      };
    }

    case 'visualizer':
      return {
        title: 'Interactive DSA Dry-Run Visualizer Lab — DSA Mentor',
        description:
          'Step through arrays, linked lists, sorting, searching, and hashing frame by frame with live pointers, variables, and trace tables.',
        canonicalUrl,
        ogType: 'website',
        ogLocale,
        siteName: SITE_NAME,
      };

    case 'pyq':
      if (input.pyqMode === 'mock') {
        return {
          title: 'MAKAUT 70-Mark DSA Mock Exam Simulator — DSA Mentor',
          description:
            'Practice timed 70-mark and 35-mark MAKAUT PCC-CS301 mock papers with auto-graded Group A MCQs and rubric feedback for Groups B & C.',
          canonicalUrl,
          ogType: 'website',
          ogLocale,
          siteName: SITE_NAME,
        };
      }
      if (input.pyqMode === 'cram') {
        return {
          title: 'Last-Night DSA Cram Sheet & Big-O Matrix — DSA Mentor',
          description:
            'Revise Big-O complexity tables, core C templates, and verified exam-guide answer-key corrections on a clean printable MAKAUT cram sheet.',
          canonicalUrl,
          ogType: 'website',
          ogLocale,
          siteName: SITE_NAME,
        };
      }
      return {
        title: 'MAKAUT PCC-CS301 PYQ Bank & Solutions — DSA Mentor',
        description:
          'Study curated MAKAUT DSA previous-year questions with step-by-step solutions, exam-guide answer-key corrections, and AI rubric grading.',
        canonicalUrl,
        ogType: 'website',
        ogLocale,
        siteName: SITE_NAME,
      };

    case 'progress':
      if (input.progressSubtab === 'achievements') {
        return {
          title: 'Study Streaks & Mastery Badges — DSA Mentor',
          description:
            'Track your daily practice streaks and earn verifiable DSA, MAKAUT PYQ, mock exam, and Core C programming mastery badges.',
          canonicalUrl,
          ogType: 'website',
          ogLocale,
          siteName: SITE_NAME,
        };
      }
      return {
        title: 'Spaced Review Queue & Progress Backup — DSA Mentor',
        description:
          'Reinforce concepts with delayed recall questions, track first-attempt accuracy, and export or import your local study backup.',
        canonicalUrl,
        ogType: 'website',
        ogLocale,
        siteName: SITE_NAME,
      };

    case 'home':
      return {
        title: 'DSA Mentor: Learn Data Structures by Predicting the Code',
        description:
          'Learn PCC-CS301 data structures in C by predicting, tracing and then writing code. Stacks, queues, linked lists, trees and more, with no account needed.',
        canonicalUrl,
        ogType: 'website',
        ogLocale,
        siteName: SITE_NAME,
      };

    case 'dashboard':
    default:
      return {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        canonicalUrl,
        ogType: 'website',
        ogLocale,
        siteName: SITE_NAME,
      };
  }
}

function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function updateStructuredData(meta: PageSeoMetadata): void {
  const scriptEl = document.getElementById('dsa-mentor-jsonld');
  if (!scriptEl) return;

  const payload = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: meta.siteName,
    url: meta.canonicalUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All',
    inLanguage: ['en', 'bn', 'hi-Latn'],
    description: meta.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
  scriptEl.textContent = JSON.stringify(payload);
}

export function applyDocumentSeo(meta: PageSeoMetadata): void {
  if (typeof document === 'undefined') return;

  document.title = meta.title;
  upsertCanonicalLink(meta.canonicalUrl);
  upsertMetaTag('name', 'description', meta.description);

  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:site_name', meta.siteName);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', meta.canonicalUrl);
  upsertMetaTag('property', 'og:locale', meta.ogLocale);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);

  updateStructuredData(meta);
}
