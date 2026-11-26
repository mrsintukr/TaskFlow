import React from 'react';
import { Award, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LearnerState, ReviewQuestion } from '../types/curriculum';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
    <Tabs
      value={activeSubtab}
      onValueChange={(val) => onChangeSubtab(val as ProgressSubtab)}
      className="space-y-6"
    >
      <TabsList aria-label="Progress sections" className="h-9">
        <TabsTrigger value="review" className="px-3.5 text-xs cursor-pointer">
          <RotateCcw className="size-3.5" />
          <span>{t.progressHub.reviewSubtab}</span>
        </TabsTrigger>
        <TabsTrigger value="achievements" className="px-3.5 text-xs cursor-pointer">
          <Award className="size-3.5" />
          <span>{t.progressHub.achievementsSubtab}</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="review">
        <ReviewQueueView
          state={state}
          onRecordReview={onRecordReview}
          onOpenLesson={onOpenLesson}
          onResetProgress={onResetProgress}
          onImportProgress={onImportProgress}
        />
      </TabsContent>

      <TabsContent value="achievements">
        <AchievementsView
          state={state}
          onOpenLesson={onOpenLesson}
          onOpenReview={() => onChangeSubtab('review')}
          onOpenPyq={onOpenPyq}
          onOpenMockExam={onOpenMockExam}
          onOpenCMastery={onOpenCMastery}
        />
      </TabsContent>
    </Tabs>
  );
};
