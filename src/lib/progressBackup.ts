import { z } from 'zod';
import { LearnerState, LearnerStateSchema } from '../types/curriculum';
import { syncUnlockedBadges } from './achievements';

export const MAX_BACKUP_BYTES = 512 * 1024; // 512 KB strict safety cap

export const ProgressBackupEnvelopeSchema = z.object({
  format: z.literal('dsa-mentor-backup'),
  version: z.literal(1),
  exportedAt: z.string(),
  state: LearnerStateSchema,
});

export type ProgressBackupEnvelope = z.infer<typeof ProgressBackupEnvelopeSchema>;

export interface BackupSummary {
  completedLessons: number;
  masteredCTopics: number;
  solvedPyqs: number;
  mockExamsCount: number;
  unlockedBadgesCount: number;
  exportedAt: string | null;
}

export type BackupParseResult =
  | {
      ok: true;
      state: LearnerState;
      summary: BackupSummary;
    }
  | {
      ok: false;
      reason: 'size_exceeded' | 'invalid_json' | 'invalid_schema';
    };

export function buildBackupFilename(date: Date = new Date()): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `dsa-mentor-backup-${yyyy}-${mm}-${dd}.json`;
}

export function summarizeLearnerState(
  state: LearnerState,
  exportedAt: string | null = null
): BackupSummary {
  const completedLessons = Object.values(state.lessons).filter(
    (l) => l.status === 'completed' || l.status === 'needs_review'
  ).length;
  const masteredCTopics = Object.values(state.cMastery ?? {}).filter(
    (c) => Boolean(c.masteredAt)
  ).length;
  const solvedPyqs = Object.values(state.pyqProgress ?? {}).filter(
    (p) => p.status === 'mastered' || p.attempts > 0
  ).length;
  const mockExamsCount = (state.mockExamHistory ?? []).length;
  const unlockedBadgesCount = Object.keys(state.unlockedBadges ?? {}).length;

  return {
    completedLessons,
    masteredCTopics,
    solvedPyqs,
    mockExamsCount,
    unlockedBadgesCount,
    exportedAt,
  };
}

export function serializeProgressBackup(
  state: LearnerState,
  exportedAt: string = new Date().toISOString()
): string {
  const envelope: ProgressBackupEnvelope = {
    format: 'dsa-mentor-backup',
    version: 1,
    exportedAt,
    state,
  };
  return JSON.stringify(envelope, null, 2);
}

export function parseProgressBackup(
  rawText: string,
  declaredByteSize?: number
): BackupParseResult {
  const byteSize =
    typeof declaredByteSize === 'number'
      ? declaredByteSize
      : new TextEncoder().encode(rawText).byteLength;

  if (byteSize > MAX_BACKUP_BYTES || rawText.length > MAX_BACKUP_BYTES) {
    return { ok: false, reason: 'size_exceeded' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, reason: 'invalid_json' };
  }

  const envelopeResult = ProgressBackupEnvelopeSchema.safeParse(parsed);
  if (envelopeResult.success) {
    const { nextState } = syncUnlockedBadges(envelopeResult.data.state);
    return {
      ok: true,
      state: nextState,
      summary: summarizeLearnerState(nextState, envelopeResult.data.exportedAt),
    };
  }

  // Backward compatibility: allow importing a raw LearnerState JSON object
  const rawStateResult = LearnerStateSchema.safeParse(parsed);
  if (rawStateResult.success) {
    const { nextState } = syncUnlockedBadges(rawStateResult.data);
    return {
      ok: true,
      state: nextState,
      summary: summarizeLearnerState(nextState, null),
    };
  }

  return { ok: false, reason: 'invalid_schema' };
}
