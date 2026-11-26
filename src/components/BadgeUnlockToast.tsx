import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BadgeDefinition } from '../lib/achievements';
import { useLanguage } from '../context/LanguageContext';
import { BadgeEmblem } from './BadgeEmblem';

interface BadgeUnlockToastProps {
  badge: BadgeDefinition | null;
  onViewAll: () => void;
  onDismiss: () => void;
}

export const BadgeUnlockToast: React.FC<BadgeUnlockToastProps> = ({
  badge,
  onViewAll,
  onDismiss,
}) => {
  const { lang, t } = useLanguage();

  if (!badge) return null;

  const copy = badge.copy[lang];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-40 max-w-sm w-[calc(100vw-2.5rem)] rounded-lg border border-slate-300 bg-white shadow-lg p-4 flex items-start gap-3.5"
    >
      <BadgeEmblem icon={badge.icon} tier={badge.tier} unlocked={true} size="sm" />

      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-xs font-semibold text-emerald-700">
          {t.achievements.toastEyebrow}
        </p>
        <p className="text-sm font-semibold text-slate-900 truncate">{copy.title}</p>
        <p className="text-xs text-slate-600 leading-relaxed">{copy.description}</p>
        <button
          type="button"
          onClick={() => {
            onDismiss();
            onViewAll();
          }}
          className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
        >
          <span>{t.achievements.toastViewAll}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label={t.achievements.toastDismiss}
        className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
