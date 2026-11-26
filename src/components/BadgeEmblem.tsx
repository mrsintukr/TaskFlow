import React from 'react';
import { BadgeIconId } from '../lib/achievements';

interface BadgeEmblemProps {
  icon: BadgeIconId;
  tier: 'core' | 'milestone' | 'mastery';
  unlocked: boolean;
  size?: 'sm' | 'md';
}

export const BadgeEmblem: React.FC<BadgeEmblemProps> = ({
  icon,
  tier,
  unlocked,
  size = 'md',
}) => {
  const boxSize = size === 'sm' ? 'w-10 h-10 rounded-lg' : 'w-12 h-12 rounded-xl';
  const svgSize = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';

  const palette = !unlocked
    ? 'bg-muted border-border text-muted-foreground'
    : tier === 'mastery'
      ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
      : tier === 'milestone'
        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
        : 'bg-primary/10 border-primary/25 text-primary';

  const renderGlyph = () => {
    switch (icon) {
      case 'first-step':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M5 19V5" />
            <path d="M5 6h10l-2 3.5L15 13H5" />
          </svg>
        );
      case 'momentum':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M4 17l5-5 4 4 7-8" />
            <path d="M15 8h5v5" />
          </svg>
        );
      case 'scholar':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            <path d="M9 7h6M9 11h4" />
          </svg>
        );
      case 'champion':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M6 4h12v6a6 6 0 0 1-12 0V4z" />
            <path d="M12 16v4M8 20h8" />
          </svg>
        );
      case 'streak-3':
      case 'streak-7':
      case 'streak-14':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M12 2c.5 3.5 4 5.2 4 9.2A5.5 5.5 0 0 1 12 21a5.5 5.5 0 0 1-4.5-8.7c0-2.1 1-3.8 2.2-5.1.2 1.4 1 2.2 1.8 2.6C11.1 7.6 11.4 4.5 12 2z" />
          </svg>
        );
      case 'arrays':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <rect x="3" y="8" width="18" height="8" rx="1.5" />
            <path d="M9 8v8M15 8v8" />
            <path d="M12 4v2M12 18v2" />
          </svg>
        );
      case 'stacks':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M5 19h14" />
            <rect x="6" y="14" width="12" height="3" rx="0.8" />
            <rect x="6" y="9.5" width="12" height="3" rx="0.8" />
            <rect x="6" y="5" width="12" height="3" rx="0.8" />
          </svg>
        );
      case 'queues':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <rect x="4" y="8" width="4" height="8" rx="1" />
            <rect x="10" y="8" width="4" height="8" rx="1" />
            <rect x="16" y="8" width="4" height="8" rx="1" />
            <path d="M4 5h16M18 3l2 2-2 2" />
          </svg>
        );
      case 'linked-lists':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <rect x="2.5" y="9" width="5.5" height="6" rx="1" />
            <rect x="10.5" y="9" width="5.5" height="6" rx="1" />
            <path d="M8 12h2.5M16 12h5M19 10l2 2-2 2" />
          </svg>
        );
      case 'trees':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <circle cx="12" cy="5.5" r="2.2" />
            <circle cx="6.5" cy="14" r="2.2" />
            <circle cx="17.5" cy="14" r="2.2" />
            <circle cx="4" cy="20" r="1.5" />
            <circle cx="9" cy="20" r="1.5" />
            <path d="M10.8 7.4L7.7 12.1M13.2 7.4l3.1 4.7M5.7 16l-1 2.6M7.3 16l1 2.6" />
          </svg>
        );
      case 'graphs':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <circle cx="6" cy="6.5" r="2.2" />
            <circle cx="18" cy="6.5" r="2.2" />
            <circle cx="18" cy="17.5" r="2.2" />
            <circle cx="6" cy="17.5" r="2.2" />
            <path d="M8.2 6.5h7.6M18 8.7v6.6M8.2 17.5h7.6M7.6 8.1l8.8 7.8" />
          </svg>
        );
      case 'c-coder':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M8 7L3.5 12 8 17" />
            <path d="M16 7l4.5 5-4.5 5" />
            <path d="M13.5 5l-3 14" />
          </svg>
        );
      case 'recall':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <path d="M21 4v5h-5" />
            <path d="M9.5 12.5l1.8 1.8 3.7-4" />
          </svg>
        );
      case 'pyq-hunter':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M6 3h9l4 4v14H6z" />
            <path d="M15 3v4h4" />
            <path d="M9 12l2 2 4-4" />
            <path d="M9 17h6" />
          </svg>
        );
      case 'misprint-spotter':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
            <path d="M9.5 12.5l1.8 1.8 3.7-4" />
          </svg>
        );
      case 'mock-finisher':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M10 2h4" />
            <path d="M12 14l3-3" />
            <circle cx="12" cy="14" r="8" />
            <path d="M12 2v3" />
          </svg>
        );
      case 'pointer-architect':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <rect x="3" y="8" width="6" height="8" rx="1" />
            <rect x="15" y="8" width="6" height="8" rx="1" />
            <path d="M9 12h6" />
            <path d="M13 9.5L15.5 12 13 14.5" />
          </svg>
        );
      case 'c-foundation-master':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={svgSize} aria-hidden="true">
            <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
            <path d="M14.5 9.5a3.5 3.5 0 1 0 0 5" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`${boxSize} border flex items-center justify-center shrink-0 transition-colors ${palette}`}
    >
      {renderGlyph()}
    </div>
  );
};
