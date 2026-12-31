import { useEffect } from 'react';
import type { ChapterId } from '../../types/content';
import { PageTurn } from './PageTurn';
import { CoverChapter } from '../chapters/CoverChapter';
import { LetterChapter } from '../chapters/LetterChapter';
import { UniverseChapter } from '../chapters/UniverseChapter';
import { ArtOfLovingChapter } from '../chapters/ArtOfLovingChapter';
import { ReassuranceChapter } from '../chapters/ReassuranceChapter';
import { TimelineChapter } from '../chapters/TimelineChapter';
import { FindYourWayChapter } from '../chapters/FindYourWayChapter';
import { YearAheadChapter } from '../chapters/YearAheadChapter';
import { MidnightSurpriseChapter } from '../chapters/MidnightSurpriseChapter';
import styles from './ChapterViewport.module.css';

interface ChapterViewportProps {
  chapterId: ChapterId;
  direction: 1 | -1;
  onOpenMagazine: () => void;
  onOpenIndex: () => void;
  onBackToCover: () => void;
  onContinueToYearAhead: () => void;
}

export function ChapterViewport({
  chapterId,
  direction,
  onOpenMagazine,
  onOpenIndex,
  onBackToCover,
  onContinueToYearAhead,
}: ChapterViewportProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [chapterId]);

  const renderChapter = () => {
    switch (chapterId) {
      case 'cover':
        return (
          <CoverChapter
            onOpenMagazine={onOpenMagazine}
            onOpenIndex={onOpenIndex}
          />
        );
      case 'letter':
        return <LetterChapter />;
      case 'universe':
        return <UniverseChapter />;
      case 'art-of-loving-you':
        return <ArtOfLovingChapter />;
      case 'reassurance':
        return <ReassuranceChapter />;
      case 'timeline':
        return <TimelineChapter />;
      case 'find-your-way':
        return <FindYourWayChapter onContinueToNext={onContinueToYearAhead} />;
      case 'year-ahead':
        return <YearAheadChapter />;
      case 'midnight-surprise':
        return <MidnightSurpriseChapter onBackToCover={onBackToCover} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.viewport}>
      <div className={styles.inner}>
        <PageTurn pageKey={chapterId} direction={direction}>
          {renderChapter()}
        </PageTurn>
      </div>
    </div>
  );
}
