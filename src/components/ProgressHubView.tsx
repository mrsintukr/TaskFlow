import React from 'react';
import { Award, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LearnerState, ReviewQuestion } from '../types/curriculum';
import { AchievementsView } from './AchievementsView';
import { ReviewQueueView } from './ReviewQueueView';

export type ProgressSubtab = 'review' | 'achievements';

interface ProgressHubViewProps {
  state: LearnerState;
  activeSubtab: ProgressSubtab;
  onChangeSubtab: (tab: ProgressSubtab) => void;
  onRecordReview: (question: ReviewQuestion, isCorrect: boolean) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenPyq?: () => void;
  onOpenMockExam?: () => void;
  onOpenCMastery?: () => void;
  onResetProgress: () => void;
  onImportProgress: (importedState: LearnerState) => void;
}

export const ProgressHubView: React.FC<ProgressHubViewProps> = ({
  state,
  activeSubtab,
  onChangeSubtab,
  onRecordReview,
  onOpenLesson,
  onOpenPyq,
  onOpenMockExam,
  onOpenCMastery,
  onResetProgress,
  onImportProgress,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div
        className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200/80"
        role="tablist"
        aria-label="Progress sections"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeSubtab === 'review'}
          onClick={() => onChangeSubtab('review')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            activeSubtab === 'review'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.progressHub.reviewSubtab}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeSubtab === 'achievements'}
          onClick={() => onChangeSubtab('achievements')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
            activeSubtab === 'achievements'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>{t.progressHub.achievementsSubtab}</span>
        </button>
      </div>

      {activeSubtab === 'review' ? (
        <ReviewQueueView
          state={state}
          onRecordReview={onRecordReview}
          onOpenLesson={onOpenLesson}
          onResetProgress={onResetProgress}
          onImportProgress={onImportProgress}
        />
      ) : (
        <AchievementsView
          state={state}
          onOpenLesson={onOpenLesson}
          onOpenReview={() => onChangeSubtab('review')}
          onOpenPyq={onOpenPyq}
          onOpenMockExam={onOpenMockExam}
          onOpenCMastery={onOpenCMastery}
        />
      )}
    </div>
  );
};
