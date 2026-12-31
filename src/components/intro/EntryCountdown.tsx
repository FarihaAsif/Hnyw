import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, FastForward } from 'lucide-react';
import { DecorativeStar } from '../shared/DecorativeStar';
import styles from './EntryCountdown.module.css';

const COUNTDOWN_SECONDS = 10;

interface EntryCountdownProps {
  onComplete: () => void;
  onCancel: () => void;
}

export function EntryCountdown({ onComplete, onCancel }: EntryCountdownProps) {
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    completedRef.current = false;
    setSecondsLeft(COUNTDOWN_SECONDS);

    const endAt = Date.now() + COUNTDOWN_SECONDS * 1000;

    const finishOnce = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    };

    const intervalId = window.setInterval(() => {
      const remainingMs = endAt - Date.now();
      const nextSeconds = Math.ceil(remainingMs / 1000);

      if (nextSeconds <= 0) {
        window.clearInterval(intervalId);
        finishOnce();
        return;
      }

      setSecondsLeft(nextSeconds);
    }, 100);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onCompleteRef.current();
  };

  const progress = (COUNTDOWN_SECONDS - secondsLeft + 1) / COUNTDOWN_SECONDS;

  const caption =
    secondsLeft > 7
      ? 'Take a breath, Zuv...'
      : secondsLeft > 4
        ? 'Turning on the little stars...'
        : 'Opening our magazine...';

  return (
    <motion.section
      className={styles.screen}
      aria-label="Ten-second countdown into the magazine"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className={styles.topBar}>
        <button
          type="button"
          className={styles.backButton}
          onClick={onCancel}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back</span>
        </button>
      </header>

      <div className={styles.center}>
        <p className={styles.eyebrow}>
          <DecorativeStar size={12} />
          <span>Entering Our World</span>
          <DecorativeStar size={12} />
        </p>

        <div className={styles.ring}>
          <AnimatePresence mode="wait">
            <motion.span
              key={secondsLeft}
              className={styles.numeral}
              aria-live="polite"
              aria-atomic="true"
              initial={{ opacity: 0, scale: 0.72, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.18, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {secondsLeft}
            </motion.span>
          </AnimatePresence>
        </div>

        <p className={styles.message}>{caption}</p>

        <div className={styles.progressTrack} aria-hidden="true">
          <motion.div
            className={styles.progressFill}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: Math.min(1, progress) }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      <footer className={styles.footer}>
        <button
          type="button"
          className={styles.skipButton}
          onClick={handleSkip}
        >
          <span>Skip Countdown</span>
          <FastForward size={14} aria-hidden="true" />
        </button>
      </footer>
    </motion.section>
  );
}
