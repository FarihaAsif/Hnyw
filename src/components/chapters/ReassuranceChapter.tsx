import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Feather, RotateCcw, Shuffle } from 'lucide-react';
import { REASSURANCE_CONTENT, REASSURANCE_NOTES } from '../../content/placeholders';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './ReassuranceChapter.module.css';

export function ReassuranceChapter() {
  const prefersReduced = useReducedMotion();
  const [isRevealed, setIsRevealed] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);

  const drawAnother = () => {
    setNoteIndex((prev) => {
      if (REASSURANCE_NOTES.length <= 1) return prev;
      return (prev + 1) % REASSURANCE_NOTES.length;
    });
  };

  const handleReset = () => {
    setIsRevealed(false);
    setNoteIndex(0);
  };

  const activeNote = REASSURANCE_NOTES[noteIndex];
  const activeParagraphs =
    activeNote.paragraphs ??
    (activeNote.placeholderToken ? [activeNote.placeholderToken] : []);
  const announcementText = activeNote.title
    ? `${activeNote.tag}: ${activeNote.title}. ${activeParagraphs.join(' ')}`
    : `${activeNote.tag}: ${activeParagraphs.join(' ')}`;

  return (
    <section className={styles.section} aria-label="When the World Feels Too Much">
      <SectionHeading
        eyebrow="Chapter V · A Quiet Corner"
        title="When the World Feels Too Much"
        scriptAccent={REASSURANCE_CONTENT.scriptAccent}
        intro={REASSURANCE_CONTENT.intro}
      />

      <div className={styles.srOnly} role="status" aria-live="polite">
        {isRevealed
          ? `Showing ${announcementText}`
          : 'Reassurance message is folded. Activate Read Quiet Note to reveal.'}
      </div>

      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.article
            key="sealed"
            className={styles.calmPanel}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.28 }}
          >
            <p className={styles.introNote}>{REASSURANCE_CONTENT.introNote}</p>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => setIsRevealed(true)}
            >
              <Feather size={15} aria-hidden="true" />
              <span>{REASSURANCE_CONTENT.revealLabel}</span>
            </button>
          </motion.article>
        ) : (
          <motion.article
            key="open"
            className={styles.calmPanel}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.32 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNote.id}
                className={styles.noteCard}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
              >
                <span className={styles.noteTag}>{activeNote.tag}</span>
                {activeNote.title && (
                  <h3 className={styles.noteTitle}>{activeNote.title}</h3>
                )}
                <div className={styles.noteBody}>
                  {activeParagraphs.map((paragraph, pIdx) => (
                    <p key={pIdx} className={styles.noteParagraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={drawAnother}
              >
                <Shuffle size={15} aria-hidden="true" />
                <span>Draw Another Note</span>
              </button>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={handleReset}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
