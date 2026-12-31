import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, RotateCcw, Sparkles } from 'lucide-react';
import { YEAR_AHEAD_CONTENT, YEAR_AHEAD_WISHES } from '../../content/placeholders';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import styles from './YearAheadChapter.module.css';

export function YearAheadChapter() {
  const prefersReduced = useReducedMotion();
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const allRevealed = revealedIds.length === YEAR_AHEAD_WISHES.length;

  const toggleWish = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setRevealedIds(allRevealed ? [] : YEAR_AHEAD_WISHES.map((w) => w.id));
  };

  return (
    <section className={styles.section} aria-label="365 Days of Us">
      <SectionHeading
        eyebrow="Chapter VIII · Looking Toward 2027"
        title="365 Days of Us"
        scriptAccent={YEAR_AHEAD_CONTENT.scriptAccent}
      />

      <div className={styles.srOnly} role="status" aria-live="polite">
        {allRevealed
          ? `All ${YEAR_AHEAD_WISHES.length} New Year wish cards are open.`
          : `${revealedIds.length} of ${YEAR_AHEAD_WISHES.length} wishes opened.`}
      </div>

      <div
        className={[styles.banner, allRevealed ? styles.bannerComplete : '']
          .filter(Boolean)
          .join(' ')}
      >
        <span className={styles.yearNumeral}>2027</span>
        <span className={styles.bannerLabel}>
          {revealedIds.length} of {YEAR_AHEAD_WISHES.length} wishes opened
        </span>
        {allRevealed && (
          <span className={styles.completeBadge}>
            <Sparkles size={11} aria-hidden="true" />
            <span>All wishes opened</span>
          </span>
        )}
        <button type="button" className={styles.toggleAllBtn} onClick={toggleAll}>
          {allRevealed ? (
            <>
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset All</span>
            </>
          ) : (
            <>
              <Eye size={14} aria-hidden="true" />
              <span>Reveal All</span>
            </>
          )}
        </button>
      </div>

      <div className={styles.grid}>
        {YEAR_AHEAD_WISHES.map((wish) => {
          const isOpen = revealedIds.includes(wish.id);
          const isBucketListOpen = Boolean(isOpen && wish.bucketList);
          const isPromiseOpen = Boolean(isOpen && wish.id === 'w4');

          return (
            <button
              key={wish.id}
              type="button"
              className={[
                styles.card,
                isOpen ? styles.cardRevealed : '',
                isBucketListOpen ? styles.cardWide : '',
                isPromiseOpen ? styles.cardPromiseWide : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-expanded={isOpen}
              onClick={() => toggleWish(wish.id)}
            >
              <span className={styles.cardHeader}>
                <span className={styles.season}>{wish.season}</span>
                <span className={styles.cardTitle}>{wish.title}</span>
              </span>

              {isOpen ? (
                <motion.span
                  key="content"
                  className={styles.cardContent}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.24 }}
                >
                  {wish.paragraphs && (
                    <span className={styles.paragraphGroup}>
                      {wish.paragraphs.map((paragraph, pIdx) => (
                        <span key={pIdx} className={styles.bodyText}>
                          {paragraph}
                        </span>
                      ))}
                    </span>
                  )}

                  {wish.bucketList && (
                    <span className={styles.bucketWrap}>
                      {wish.bucketList.heading && (
                        <span className={styles.bucketHeading}>
                          {wish.bucketList.heading}
                        </span>
                      )}
                      <span className={styles.bodyText}>
                        {wish.bucketList.intro}
                      </span>
                      <span className={styles.bucketGrid}>
                        {wish.bucketList.items.map((item) => (
                          <span key={item.number} className={styles.bucketItem}>
                            <span className={styles.bucketItemTitle}>
                              {item.number}. {item.title}
                            </span>
                            <span className={styles.bucketItemDesc}>
                              {item.description}
                            </span>
                          </span>
                        ))}
                      </span>
                      <span className={styles.bodyText}>
                        {wish.bucketList.outro}
                      </span>
                      <span className={styles.missionLine}>
                        {wish.bucketList.mission}
                      </span>
                    </span>
                  )}

                  {!wish.paragraphs && !wish.bucketList && wish.placeholderToken && (
                    <span className={styles.token}>{wish.placeholderToken}</span>
                  )}
                </motion.span>
              ) : (
                <span className={styles.hint}>Sealed &mdash; tap to open</span>
              )}

              {isOpen && <span className={styles.hint}>Tap to fold back</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
