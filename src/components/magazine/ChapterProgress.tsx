import styles from './ChapterProgress.module.css';

interface ChapterProgressProps {
  current: number; // 1-based display number
  total: number;
}

export function ChapterProgress({ current, total }: ChapterProgressProps) {
  const ratio = Math.max(0, Math.min(1, current / total));

  return (
    <div
      className={styles.progress}
      aria-label={`Chapter ${current} of ${total}`}
    >
      <span>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
      <span className={styles.track} aria-hidden="true">
        <span
          className={styles.fill}
          style={{ display: 'block', transform: `scaleX(${ratio})` }}
        />
      </span>
    </div>
  );
}
