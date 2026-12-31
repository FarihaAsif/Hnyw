import { useCallback, useEffect, useReducer } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  experienceReducer,
  initialExperienceState,
} from './experienceState';
import { SOUNDTRACK_SRC, useAudio } from '../hooks/useAudio';
import { CelestialSky, type SkyMood } from '../components/intro/CelestialSky';
import { IntroScreen } from '../components/intro/IntroScreen';
import { EntryCountdown } from '../components/intro/EntryCountdown';
import { MagazineShell } from '../components/magazine/MagazineShell';
import styles from './App.module.css';

export function App() {
  const [state, dispatch] = useReducer(experienceReducer, initialExperienceState);
  const audio = useAudio(SOUNDTRACK_SRC);

  // Keep experienceReducer synchronized with real audio element state
  useEffect(() => {
    dispatch({ type: 'SET_MUSIC_PLAYING', isPlaying: audio.isPlaying });
  }, [audio.isPlaying]);

  useEffect(() => {
    dispatch({ type: 'SET_MUSIC_MUTED', isMuted: audio.isMuted });
  }, [audio.isMuted]);

  useEffect(() => {
    dispatch({ type: 'SET_MUSIC_READY', isReady: audio.isReady });
  }, [audio.isReady]);

  const handleEnter = useCallback(() => {
    if (state.phase !== 'intro') {
      return;
    }

    // Start soundtrack on explicit user gesture without delaying the countdown
    if (!audio.isPlaying && audio.status !== 'error') {
      void audio.play();
    }

    dispatch({ type: 'SET_PHASE', phase: 'entry-countdown' });
  }, [audio, state.phase]);

  const handleCountdownComplete = useCallback(() => {
    dispatch({ type: 'SET_CHAPTER', chapter: 0 });
    dispatch({ type: 'SET_PHASE', phase: 'magazine' });
  }, []);

  const handleBackToIntro = useCallback(() => {
    dispatch({ type: 'SET_PHASE', phase: 'intro' });
  }, []);

  const handleChangeChapter = useCallback((chapterIndex: number) => {
    dispatch({ type: 'SET_CHAPTER', chapter: chapterIndex });
  }, []);

  const handleNextChapter = useCallback(() => {
    dispatch({ type: 'NEXT_CHAPTER' });
  }, []);

  const handlePrevChapter = useCallback(() => {
    dispatch({ type: 'PREV_CHAPTER' });
  }, []);

  const skyMood: SkyMood =
    state.phase !== 'magazine'
      ? 'opening'
      : state.currentChapter === 4
        ? 'calm'
        : state.currentChapter === 8
          ? 'surprise'
          : 'editorial';

  return (
    <MotionConfig reducedMotion="user">
      <main className={styles.app}>
        {/* Single persistent audio element mounted above all phases & chapters */}
        <audio
          ref={audio.audioRef}
          src={SOUNDTRACK_SRC}
          loop
          preload="metadata"
        />

        <CelestialSky
          intensified={state.phase === 'entry-countdown'}
          mood={skyMood}
        />

        <AnimatePresence mode="wait">
          {state.phase === 'intro' && (
            <IntroScreen key="intro" onEnter={handleEnter} />
          )}

          {state.phase === 'entry-countdown' && (
            <EntryCountdown
              key="entry-countdown"
              onComplete={handleCountdownComplete}
              onCancel={handleBackToIntro}
            />
          )}

          {state.phase === 'magazine' && (
            <motion.div
              key="magazine"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagazineShell
                currentChapter={state.currentChapter}
                audio={audio}
                onChangeChapter={handleChangeChapter}
                onNextChapter={handleNextChapter}
                onPrevChapter={handlePrevChapter}
                onReplayOpening={handleBackToIntro}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

export default App;
