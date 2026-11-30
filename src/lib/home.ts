import { SYLLABUS_LESSONS, CURRICULUM_STAGES } from '../content/curriculum';
import { C_MASTERY_TOPICS } from '../content/cMasteryBank';
import { VISUALIZER_TEMPLATES } from '../content/visualizers';
import { MAKAUT_PYQS } from '../content/pyqBank';

export type HomeInitialView = 'home' | 'dashboard' | 'lesson';

/**
 * Decides which screen to show on first load.
 * - `?autostart=1` keeps its existing meaning and opens a lesson.
 * - `?view=home` and `?view=dashboard` force that screen.
 * - Otherwise learners with no started lessons see the home page.
 */
export function getInitialView(search: string, hasStartedAnyLesson: boolean): HomeInitialView {
  const params = new URLSearchParams(search);
  if (params.get('autostart') === '1') return 'lesson';
  const requested = params.get('view');
  if (requested === 'home') return 'home';
  if (requested === 'dashboard') return 'dashboard';
  return hasStartedAnyLesson ? 'dashboard' : 'home';
}

export interface Render3dEnvironment {
  hasWebGL: boolean;
  prefersReducedMotion: boolean;
  saveData: boolean;
  /** `navigator.deviceMemory` in GB, or undefined when unavailable. */
  deviceMemory?: number;
}

/** The 3D scene is skipped when it could not run well or the user asked for less motion. */
export function shouldUse3d(env: Render3dEnvironment): boolean {
  if (!env.hasWebGL) return false;
  if (env.prefersReducedMotion) return false;
  if (env.saveData) return false;
  if (env.deviceMemory !== undefined && env.deviceMemory <= 2) return false;
  return true;
}

export function detectRender3dEnvironment(): Render3dEnvironment {
  if (typeof window === 'undefined') {
    return { hasWebGL: false, prefersReducedMotion: true, saveData: false };
  }
  let hasWebGL = false;
  try {
    const canvas = document.createElement('canvas');
    hasWebGL = Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    hasWebGL = false;
  }
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  return {
    hasWebGL,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    saveData: Boolean(nav.connection?.saveData),
    deviceMemory: nav.deviceMemory,
  };
}

/** Replaces `{name}` placeholders. Unknown placeholders are left untouched. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
  );
}

export interface HomeStats {
  lessons: number;
  units: number;
  cTopics: number;
  visualizers: number;
  pyqs: number;
}

/** Counts read from the content modules, so the page never shows stale numbers. */
export function getHomeStats(): HomeStats {
  return {
    lessons: SYLLABUS_LESSONS.length,
    units: CURRICULUM_STAGES.filter((stage) => stage.id.startsWith('unit')).length,
    cTopics: C_MASTERY_TOPICS.length,
    visualizers: VISUALIZER_TEMPLATES.length,
    pyqs: MAKAUT_PYQS.length,
  };
}
