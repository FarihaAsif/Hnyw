import { useNewYearCountdown } from '../../hooks/useNewYearCountdown';
import styles from './NewYearCountdown.module.css';

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function NewYearCountdown() {
  const { days, hours, minutes, seconds, isComplete } = useNewYearCountdown();

  if (isComplete) {
    return (
      <div className={styles.celebration} role="status" aria-live="polite">
        <p className={styles.celebrationTitle}>Happy New Year, 2027</p>
        <p className={styles.celebrationNote}>
          Midnight has arrived — our little universe is open.
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: padTwo(days) },
    { label: 'Hours', value: padTwo(hours) },
    { label: 'Min', value: padTwo(minutes) },
    { label: 'Sec', value: padTwo(seconds) },
  ];

  return (
    <div
      className={styles.wrapper}
      role="timer"
      aria-label={`Countdown to New Year 2027: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`}
    >
      <p className={styles.caption}>Until January 1, 2027</p>
      <div className={styles.grid}>
        {units.map((unit) => (
          <div key={unit.label} className={styles.unit}>
            <span className={styles.value}>{unit.value}</span>
            <span className={styles.label}>{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
