import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { MIDNIGHT_SURPRISE_CONTENT } from '../../content/midnightSurprise';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import { DecorativeStar } from '../shared/DecorativeStar';
import styles from './MidnightSurpriseChapter.module.css';

type RevealStage = 'keepsake' | 'opening' | 'surprise' | 'final-message';

const STAGE_INDEX: Record<RevealStage, number> = {
  keepsake: 0,
  opening: 0,
  surprise: 1,
  'final-message': 2,
};

interface MidnightSurpriseChapterProps {
  onBackToCover?: () => void;
}

export function MidnightSurpriseChapter({
  onBackToCover,
}: MidnightSurpriseChapterProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<RevealStage>('keepsake');
  const openTimerRef = useRef<number | null>(null);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearOpenTimer();
    };
  }, [clearOpenTimer]);

  const handleOpenKeepsake = useCallback(() => {
    setStage((current) => {
      if (current !== 'keepsake') {
        return current;
      }

      clearOpenTimer();
      openTimerRef.current = window.setTimeout(
        () => {
          openTimerRef.current = null;
          setStage('surprise');
        },
        prefersReduced ? 80 : 680
      );

      return 'opening';
    });
  }, [clearOpenTimer, prefersReduced]);

  const handleRevealFinalMessage = useCallback(() => {
    setStage((current) => (current === 'surprise' ? 'final-message' : current));
  }, []);

  const isOpening = stage === 'opening';
  const progressIdx = STAGE_INDEX[stage];

  const announcement = (() => {
    switch (stage) {
      case 'keepsake':
        return 'Midnight keepsake is sealed and ready to open.';
      case 'opening':
        return 'Opening the midnight keepsake.';
      case 'surprise':
        return 'Surprise revealed. Continue when ready to view the final message.';
      case 'final-message':
        return 'Final message revealed. End of Issue No. 01.';
    }
  })();

  return (
    <section className={styles.section} aria-label="Midnight Surprise">
      <SectionHeading
        eyebrow="Chapter IX · Final Reveal"
        title="Midnight Surprise"
        scriptAccent="the closing chapter"
      />

      <div className={styles.stageDots} aria-hidden="true">
        {[0, 1, 2].map((idx) => (
          <span
            key={idx}
            className={[
              styles.dot,
              idx === progressIdx ? styles.dotActive : '',
              idx < progressIdx ? styles.dotDone : '',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        ))}
      </div>

      <div className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <AnimatePresence mode="wait">
        {(stage === 'keepsake' || stage === 'opening') && (
          <motion.div
            key="keepsake-stage"
            className={styles.keepsakeStage}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.03, y: -10 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <button
              type="button"
              className={styles.keepsakeButton}
              onClick={handleOpenKeepsake}
              disabled={isOpening}
              aria-label={
                isOpening
                  ? MIDNIGHT_SURPRISE_CONTENT.openingLabel
                  : `${MIDNIGHT_SURPRISE_CONTENT.openKeepsakeLabel}: ${MIDNIGHT_SURPRISE_CONTENT.keepsakeTitle}`
              }
            >
              <div className={styles.envelope}>
                <motion.div
                  className={styles.flap}
                  animate={
                    isOpening && !prefersReduced
                      ? { rotateX: 165, opacity: 0.35 }
                      : { rotateX: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                />

                <motion.div
                  className={styles.innerGlow}
                  animate={isOpening ? { opacity: 0.9, scale: 1.08 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.55 }}
                  aria-hidden="true"
                />

                <motion.div
                  className={styles.seal}
                  animate={
                    isOpening && !prefersReduced
                      ? { scale: 1.22, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  <DecorativeStar size={22} />
                </motion.div>

                <div className={styles.keepsakeMeta}>
                  <span className={styles.keepsakeEyebrow}>
                    {MIDNIGHT_SURPRISE_CONTENT.keepsakeEyebrow}
                  </span>
                  <h3 className={styles.keepsakeTitle}>
                    {MIDNIGHT_SURPRISE_CONTENT.keepsakeTitle}
                  </h3>
                </div>
              </div>
            </button>

            <p className={styles.instruction}>
              {isOpening
                ? MIDNIGHT_SURPRISE_CONTENT.openingLabel
                : MIDNIGHT_SURPRISE_CONTENT.keepsakeInstruction}
            </p>

            <button
              type="button"
              className={styles.primaryBtn}
              onClick={handleOpenKeepsake}
              disabled={isOpening}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {isOpening
                  ? MIDNIGHT_SURPRISE_CONTENT.openingLabel
                  : MIDNIGHT_SURPRISE_CONTENT.openKeepsakeLabel}
              </span>
            </button>
          </motion.div>
        )}

        {stage === 'surprise' && (
          <motion.article
            key="surprise-stage"
            className={styles.surprisePanel}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.44,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <figure className={styles.surprisePhotoFrame}>
              <img
                src={MIDNIGHT_SURPRISE_CONTENT.surprisePhotoSrc}
                alt={MIDNIGHT_SURPRISE_CONTENT.surprisePhotoAlt}
                className={styles.surprisePhoto}
              />
            </figure>

            <div className={styles.surpriseTextCol}>
              <span className={styles.badge}>
                <Sparkles size={12} aria-hidden="true" />
                <span>{MIDNIGHT_SURPRISE_CONTENT.surpriseBadge}</span>
              </span>

              <div className={styles.surpriseCaptionBlock}>
                <p className={styles.surpriseCaptionLine}>
                  {MIDNIGHT_SURPRISE_CONTENT.surpriseCaptionLine1}
                </p>
                <p className={styles.surpriseCaptionLine}>
                  {MIDNIGHT_SURPRISE_CONTENT.surpriseCaptionLine2}
                </p>
              </div>

              <button
                type="button"
                className={styles.primaryBtn}
                onClick={handleRevealFinalMessage}
              >
                <span>{MIDNIGHT_SURPRISE_CONTENT.revealFinalLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        )}

        {stage === 'final-message' && (
          <motion.article
            key="final-message-stage"
            className={styles.finalMessageCard}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className={styles.finalTop}>
              <span className={styles.finalBadge}>
                {MIDNIGHT_SURPRISE_CONTENT.finalMessageBadge}
              </span>
              <span className={styles.finalDate}>
                {MIDNIGHT_SURPRISE_CONTENT.finalMessageDate}
              </span>
            </div>

            <div className={styles.finalBody}>
              {MIDNIGHT_SURPRISE_CONTENT.finalMessageParagraphs.map(
                (paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 2 ? styles.duaParagraph : styles.finalParagraph
                    }
                  >
                    {paragraph}
                  </p>
                )
              )}

              <p className={styles.finalGreeting}>
                {MIDNIGHT_SURPRISE_CONTENT.finalMessageGreeting}
              </p>
            </div>

            <div className={styles.finalFooterRow}>
              <span className={styles.signature}>
                {MIDNIGHT_SURPRISE_CONTENT.finalMessageSignature}
              </span>

              {onBackToCover && (
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={onBackToCover}
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>{MIDNIGHT_SURPRISE_CONTENT.returnToCoverLabel}</span>
                </button>
              )}
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
