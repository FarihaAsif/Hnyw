import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { ChapterMeta } from '../../types/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './ChapterIndex.module.css';

interface ChapterIndexProps {
  isOpen: boolean;
  chapters: ChapterMeta[];
  currentChapter: number;
  visitedChapters: number[];
  onSelectChapter: (index: number) => void;
  onClose: () => void;
}

export function ChapterIndex({
  isOpen,
  chapters,
  currentChapter,
  visitedChapters,
  onSelectChapter,
  onClose,
}: ChapterIndexProps) {
  const prefersReduced = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            id="chapter-index-dialog"
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contents-heading"
            initial={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.top}>
              <div>
                <p className={styles.kicker}>Issue No. 01 &middot; New Year 2027</p>
                <h2 id="contents-heading" className={styles.heading}>
                  Table of Contents
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close contents panel"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Chapters">
              <ol className={styles.list}>
                {chapters.map((chapter, index) => {
                  const isCurrent = index === currentChapter;
                  const isVisited = visitedChapters.includes(index);
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        className={[
                          styles.itemBtn,
                          isCurrent ? styles.active : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={() => onSelectChapter(index)}
                      >
                        <span className={styles.num}>
                          {String(chapter.number).padStart(2, '0')}
                        </span>
                        <span className={styles.title}>{chapter.title}</span>
                        {isCurrent ? (
                          <span className={styles.badge}>Now</span>
                        ) : isVisited ? (
                          <span
                            className={styles.visitedDot}
                            aria-label="Visited"
                          />
                        ) : (
                          <span aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <p className={styles.footerNote}>
              Use the arrow keys, contents panel, or Previous and Next buttons
              to move through all nine chapters.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
