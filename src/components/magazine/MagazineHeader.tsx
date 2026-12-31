import { BookOpen, RotateCcw } from 'lucide-react';
import { DecorativeStar } from '../shared/DecorativeStar';
import { ChapterProgress } from './ChapterProgress';
import styles from './MagazineHeader.module.css';

interface MagazineHeaderProps {
  currentChapter: number; // zero-based
  totalChapters: number;
  isIndexOpen: boolean;
  onGoToCover: () => void;
  onToggleIndex: () => void;
  onReplayOpening: () => void;
}

export function MagazineHeader({
  currentChapter,
  totalChapters,
  isIndexOpen,
  onGoToCover,
  onToggleIndex,
  onReplayOpening,
}: MagazineHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.group}>
          <button
            type="button"
            className={styles.brandBtn}
            onClick={onGoToCover}
            disabled={currentChapter === 0}
            aria-label="Return to magazine cover"
          >
            <DecorativeStar size={14} className={styles.star} />
            <span className={styles.brandText}>A Little Universe</span>
          </button>

          <button
            type="button"
            className={styles.navBtn}
            onClick={onToggleIndex}
            aria-expanded={isIndexOpen}
            aria-controls="chapter-index-dialog"
          >
            <BookOpen size={14} aria-hidden="true" />
            <span className={styles.labelText}>Contents</span>
          </button>
        </div>

        <div className={styles.group}>
          <ChapterProgress
            current={currentChapter + 1}
            total={totalChapters}
          />
          <button
            type="button"
            className={styles.navBtn}
            onClick={onReplayOpening}
            aria-label="Replay opening countdown"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span className={styles.replayLabel}>Opening</span>
          </button>
        </div>
      </div>
    </header>
  );
}
