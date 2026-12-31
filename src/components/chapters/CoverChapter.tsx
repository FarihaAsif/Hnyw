import { ArrowRight, BookOpen } from 'lucide-react';
import { COVER_PHOTO } from '../../content/placeholders';
import { DecorativeStar } from '../shared/DecorativeStar';
import { ImageFrame } from '../shared/ImageFrame';
import styles from './CoverChapter.module.css';

interface CoverChapterProps {
  onOpenMagazine: () => void;
  onOpenIndex: () => void;
}

export function CoverChapter({ onOpenMagazine, onOpenIndex }: CoverChapterProps) {
  return (
    <article className={styles.cover} aria-labelledby="cover-title">
      <div className={styles.masthead}>
        <p className={styles.issueTag}>
          <DecorativeStar size={12} />
          <span>New Year 2027 &middot; Issue No. 01</span>
        </p>

        <h1 id="cover-title" className={styles.title}>
          A Little Universe
        </h1>

        <p className={styles.forLine}>
          <span>for</span>
          <span className={styles.scriptName}>Zuv</span>
        </p>

        <p className={styles.subtitle}>{COVER_PHOTO.intro}</p>

        <div className={styles.metaRow}>
          <span>By: {COVER_PHOTO.creatorCredit}</span>
          <span>Edition: 01.01.2027</span>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={onOpenMagazine}
          >
            <span>Open Magazine</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={onOpenIndex}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>Contents</span>
          </button>
        </div>
      </div>

      <div className={styles.photoColumn}>
        <div className={styles.photoTilt}>
          <span className={styles.tape} aria-hidden="true" />
          <ImageFrame
            src={COVER_PHOTO.src}
            alt={COVER_PHOTO.alt}
            placeholderToken={COVER_PHOTO.placeholderToken}
            label={COVER_PHOTO.label}
            caption={COVER_PHOTO.caption}
            aspect={COVER_PHOTO.aspect}
            objectPosition={COVER_PHOTO.objectPosition}
            eager
          />
        </div>
      </div>
    </article>
  );
}
