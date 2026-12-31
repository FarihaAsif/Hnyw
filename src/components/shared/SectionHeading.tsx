import { DecorativeStar } from './DecorativeStar';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  scriptAccent?: string;
  intro?: string;
  align?: 'center' | 'left';
}

export function SectionHeading({
  eyebrow,
  title,
  scriptAccent,
  intro,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <header
      className={[styles.heading, align === 'left' ? styles.left : '']
        .filter(Boolean)
        .join(' ')}
    >
      <p className={styles.eyebrow}>
        <DecorativeStar size={11} />
        <span>{eyebrow}</span>
      </p>
      <h2 className={styles.title}>{title}</h2>
      {scriptAccent && <p className={styles.script}>{scriptAccent}</p>}
      {intro && <p className={styles.intro}>{intro}</p>}
    </header>
  );
}
