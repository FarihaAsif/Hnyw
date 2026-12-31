import { useState } from 'react';
import { motion } from 'motion/react';
import { CHAPTERS } from '../../content/chapters';
import { ART_OF_LOVING_CONTENT, REASON_CARDS } from '../../content/placeholders';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './ArtOfLovingChapter.module.css';

const CHAPTER_META = CHAPTERS.find((chapter) => chapter.id === 'art-of-loving-you');

export function ArtOfLovingChapter() {
  const prefersReduced = useReducedMotion();
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const toggleCard = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const chapterTitle = CHAPTER_META?.title ?? "A List of My Favourite You's";
  const chapterEyebrow =
    CHAPTER_META?.eyebrow ?? 'Chapter IV · Notes & Little Things';

  return (
    <section className={styles.section} aria-label={chapterTitle}>
      <SectionHeading
        eyebrow={chapterEyebrow}
        title={chapterTitle}
        scriptAccent={ART_OF_LOVING_CONTENT.scriptAccent}
      />

      <div className={styles.grid}>
        {REASON_CARDS.map((card, idx) => {
          const isOpen = revealedIds.includes(card.id);
          const isPaper = idx % 3 === 1;
          const paragraphs =
            card.paragraphs ?? (card.placeholderToken ? [card.placeholderToken] : []);

          return (
            <button
              key={card.id}
              type="button"
              className={[
                styles.card,
                isPaper ? styles.cardPaper : '',
                isOpen ? styles.cardOpen : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-expanded={isOpen}
              onClick={() => toggleCard(card.id)}
            >
              <span className={styles.cardHeader}>
                <span className={styles.number}>{card.number}</span>
                <span className={styles.prompt}>{card.prompt}</span>
              </span>
              {isOpen && (
                <motion.span
                  key="content"
                  className={styles.revealedText}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                >
                  {paragraphs.map((paragraph, pIdx) => (
                    <span key={pIdx} className={styles.paragraph}>
                      {paragraph}
                    </span>
                  ))}
                </motion.span>
              )}
              <span className={styles.hint}>
                {isOpen ? 'Tap to close' : 'Tap to reveal'}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
