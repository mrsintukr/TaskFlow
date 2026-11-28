import type { CModuleMeta, CModuleNumber, CTopic } from '../types/cMastery.ts';
import { C_MASTERY_MOD_1 } from './cMasteryMod1.ts';
import { C_MASTERY_MOD_2 } from './cMasteryMod2.ts';
import { C_MASTERY_MOD_3 } from './cMasteryMod3.ts';
import { C_MASTERY_MOD4 } from './cMasteryMod4.ts';

export const C_MODULES: CModuleMeta[] = [
  {
    number: 1,
    title: {
      en: 'Foundations & Control Flow',
      bn: 'মৌলিক ভিত্তি ও কন্ট্রোল ফ্লো',
      hinglish: 'Foundations aur Control Flow',
    },
    subtitle: {
      en: 'Program anatomy, variables & printf/scanf, operators & branching, and loop dry-run tracing.',
      bn: 'প্রোগ্রামের গঠন, ভেরিয়েবল ও printf/scanf, অপারেটর ও ব্রাঞ্চিং, এবং লুপ ড্রাই-রান ট্রেসিং।',
      hinglish: 'Program anatomy, variables & printf/scanf, operators & branching, aur loop dry-run tracing.',
    },
  },
  {
    number: 2,
    title: {
      en: 'Modularity, Recursion & Contiguous Memory',
      bn: 'ফাংশন, রিকার্শন ও ধারাবাহিক মেমোরি',
      hinglish: 'Modularity, Recursion aur Contiguous Memory',
    },
    subtitle: {
      en: 'Functions & pass-by-value, Call Stack recursion, 1D/2D arrays in memory, and null-terminated C strings.',
      bn: 'ফাংশন ও pass-by-value, Call Stack রিকার্শন, মেমোরিতে অ্যারে এবং নাল-টার্মিনেটেড C স্ট্রিং।',
      hinglish: 'Functions & pass-by-value, Call Stack recursion, memory mein arrays aur null-terminated C strings.',
    },
  },
  {
    number: 3,
    title: {
      en: 'Pointers & Dynamic Heap Memory',
      bn: 'পয়েন্টার ও ডায়নামিক Heap মেমোরি',
      hinglish: 'Pointers aur Dynamic Heap Memory',
    },
    subtitle: {
      en: 'Addresses (&) and dereferencing (*), pointer arithmetic & double pointers, and malloc/free lifecycle.',
      bn: 'ঠিকানা (&) ও ডিরেফারেন্সিং (*), পয়েন্টার অ্যারিথমেটিক ও ডাবল পয়েন্টার, এবং malloc/free জীবনচক্র।',
      hinglish: 'Addresses (&) aur dereferencing (*), pointer arithmetic & double pointers, aur malloc/free lifecycle.',
    },
  },
  {
    number: 4,
    title: {
      en: 'Composite Types, Files & Preprocessor',
      bn: 'স্ট্রাক্ট, ফাইল I/O ও প্রিপ্রসেসর',
      hinglish: 'Composite Types, Files aur Preprocessor',
    },
    subtitle: {
      en: 'struct vs union, self-referential DSA nodes (. vs ->), FILE * I/O, and safe #define macros.',
      bn: 'struct বনাম union, স্ব-নির্দেশক DSA নোড (. বনাম ->), FILE * I/O এবং নিরাপদ #define ম্যাক্রো।',
      hinglish: 'struct vs union, self-referential DSA nodes (. vs ->), FILE * I/O aur safe #define macros.',
    },
  },
];

export const C_MASTERY_TOPICS: CTopic[] = [
  ...C_MASTERY_MOD_1,
  ...C_MASTERY_MOD_2,
  ...C_MASTERY_MOD_3,
  ...C_MASTERY_MOD4,
].sort((a, b) => a.sequence - b.sequence);

export function getCTopicById(id: string): CTopic | undefined {
  return C_MASTERY_TOPICS.find((t) => t.id === id);
}

export function getCTopicsByModule(moduleNumber: CModuleNumber): CTopic[] {
  return C_MASTERY_TOPICS.filter((t) => t.moduleNumber === moduleNumber);
}

export function getNextCTopic(currentId: string): CTopic | undefined {
  const idx = C_MASTERY_TOPICS.findIndex((t) => t.id === currentId);
  if (idx < 0 || idx >= C_MASTERY_TOPICS.length - 1) return undefined;
  return C_MASTERY_TOPICS[idx + 1];
}

export function getPrevCTopic(currentId: string): CTopic | undefined {
  const idx = C_MASTERY_TOPICS.findIndex((t) => t.id === currentId);
  if (idx <= 0) return undefined;
  return C_MASTERY_TOPICS[idx - 1];
}
