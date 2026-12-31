import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ChapterMeta } from '../../types/content';
import styles from './ChapterNavigation.module.css';

interface ChapterNavigationProps {
  chapter: ChapterMeta;
  totalChapters: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export function ChapterNavigation({
  chapter,
  totalChapters,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: ChapterNavigationProps) {
  return (
    <nav className={styles.nav} aria-label="Chapter navigation">
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.stepBtn}
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label="Previous chapter"
        >
          <ChevronLeft size={16} aria-hidden="true" />
          <span>Previous</span>
        </button>

        <div className={styles.centerLabel}>
          <span className={styles.chapterNum}>
            {chapter.number} of {totalChapters}
          </span>
          <span className={styles.chapterTitle}>{chapter.title}</span>
        </div>

        <button
          type="button"
          className={styles.stepBtn}
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Next chapter"
        >
          <span>Next</span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
