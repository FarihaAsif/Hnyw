import type { ExperiencePhase, ExperienceState } from '../types/content';

export const TOTAL_CHAPTERS = 9;
export const MAX_CHAPTER_INDEX = TOTAL_CHAPTERS - 1;

export const initialExperienceState: ExperienceState = {
  phase: 'intro',
  currentChapter: 0,
  isMusicPlaying: false,
  isMusicMuted: false,
  isMusicReady: false,
};

export type ExperienceAction =
  | { type: 'SET_PHASE'; phase: ExperiencePhase }
  | { type: 'SET_CHAPTER'; chapter: number }
  | { type: 'NEXT_CHAPTER' }
  | { type: 'PREV_CHAPTER' }
  | { type: 'SET_MUSIC_PLAYING'; isPlaying: boolean }
  | { type: 'SET_MUSIC_MUTED'; isMuted: boolean }
  | { type: 'SET_MUSIC_READY'; isReady: boolean };

export function experienceReducer(
  state: ExperienceState,
  action: ExperienceAction
): ExperienceState {
  switch (action.type) {
    case 'SET_PHASE':
      return { ...state, phase: action.phase };
    case 'SET_CHAPTER': {
      const clamped = Math.max(0, Math.min(MAX_CHAPTER_INDEX, action.chapter));
      return { ...state, currentChapter: clamped };
    }
    case 'NEXT_CHAPTER':
      return {
        ...state,
        currentChapter: Math.min(MAX_CHAPTER_INDEX, state.currentChapter + 1),
      };
    case 'PREV_CHAPTER':
      return {
        ...state,
        currentChapter: Math.max(0, state.currentChapter - 1),
      };
    case 'SET_MUSIC_PLAYING':
      return { ...state, isMusicPlaying: action.isPlaying };
    case 'SET_MUSIC_MUTED':
      return { ...state, isMusicMuted: action.isMuted };
    case 'SET_MUSIC_READY':
      return { ...state, isMusicReady: action.isReady };
    default:
      return state;
  }
}
