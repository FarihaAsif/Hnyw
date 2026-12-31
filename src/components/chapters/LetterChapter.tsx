import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { LETTER_CONTENT } from '../../content/placeholders';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './LetterChapter.module.css';

export function LetterChapter() {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles.section} aria-label="A Letter to You">
      <SectionHeading
        eyebrow="Chapter II · Personal Correspondence"
        title="A Letter to You"
        scriptAccent={LETTER_CONTENT.scriptAccent}
        intro={LETTER_CONTENT.intro}
      />

      <div className={styles.srOnly} role="status" aria-live="polite">
        {isOpen
          ? 'Letter opened.'
          : 'Letter envelope is sealed. Activate Open Letter to read.'}
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            className={styles.envelope}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h3 className={styles.envelopeTitle}>
              {LETTER_CONTENT.envelopeTitle}
            </h3>
            <button
              type="button"
              className={styles.sealBtn}
              onClick={() => setIsOpen(true)}
            >
              <MailOpen size={16} aria-hidden="true" />
              <span>Open Letter</span>
            </button>
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            className={styles.paper}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className={styles.paperTop}>
              <button
                type="button"
                className={styles.foldBtn}
                onClick={() => setIsOpen(false)}
              >
                Fold Envelope
              </button>
            </div>

            <div className={styles.body}>
              {LETTER_CONTENT.blocks.map((block, index) => (
                <p
                  key={index}
                  className={
                    index === 0 ? styles.openingLine : styles.paragraph
                  }
                >
                  {block}
                </p>
              ))}
            </div>

            <div className={styles.signOff}>
              <span className={styles.signature}>{LETTER_CONTENT.signature}</span>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
