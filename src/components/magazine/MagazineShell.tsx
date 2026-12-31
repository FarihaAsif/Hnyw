import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../../content/chapters';
import type { AudioControls } from '../../hooks/useAudio';
import { MusicPlayer } from '../audio/MusicPlayer';
import { MagazineHeader } from './MagazineHeader';
import { ChapterViewport } from './ChapterViewport';
import { ChapterNavigation } from './ChapterNavigation';
import { ChapterIndex } from './ChapterIndex';
import styles from './MagazineShell.module.css';

interface MagazineShellProps {
  currentChapter: number; // zero-based index: 0 to 8
  audio: AudioControls;
  onChangeChapter: (index: number) => void;
  onNextChapter: () => void;
  onPrevChapter: () => void;
  onReplayOpening: () => void;
}

export function MagazineShell({
  currentChapter,
  audio,
  onChangeChapter,
  onNextChapter,
  onPrevChapter,
  onReplayOpening,
}: MagazineShellProps) {
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [visitedChapters, setVisitedChapters] = useState<number[]>([
    currentChapter,
  ]);
  const lastFocusBeforeIndexRef = useRef<HTMLElement | null>(null);

  const openIndex = useCallback(() => {
    lastFocusBeforeIndexRef.current = document.activeElement as HTMLElement | null;
    setIsIndexOpen(true);
  }, []);

  const closeIndex = useCallback(() => {
    setIsIndexOpen(false);
    window.setTimeout(() => {
      lastFocusBeforeIndexRef.current?.focus();
    }, 0);
  }, []);

  const totalChapters = CHAPTERS.length;
  const activeChapter = CHAPTERS[currentChapter] ?? CHAPTERS[0];

  useEffect(() => {
    setVisitedChapters((prev) =>
      prev.includes(currentChapter) ? prev : [...prev, currentChapter]
    );
  }, [currentChapter]);

  const navigateTo = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(totalChapters - 1, targetIndex));
      if (clamped === currentChapter) {
        setIsIndexOpen(false);
        return;
      }
      setDirection(clamped > currentChapter ? 1 : -1);
      onChangeChapter(clamped);
      setIsIndexOpen(false);
    },
    [currentChapter, onChangeChapter, totalChapters]
  );

  const handlePrev = useCallback(() => {
    setDirection(-1);
    onPrevChapter();
    setIsIndexOpen(false);
  }, [onPrevChapter]);

  const handleNext = useCallback(() => {
    setDirection(1);
    onNextChapter();
    setIsIndexOpen(false);
  }, [onNextChapter]);

  // Keyboard ArrowLeft / ArrowRight navigation (ignored inside form controls or when index modal is open)
  useEffect(() => {
    if (isIndexOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      // Do not intercept keys while a chapter lightbox dialog is open
      if (document.querySelector('#universe-lightbox')) {
        return;
      }

      // Let Chapter 7 (the interactive maze) own arrow keys exclusively
      if (activeChapter.id === 'find-your-way') {
        return;
      }

      if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeChapter.id, handleNext, handlePrev, isIndexOpen]);

  return (
    <div className={styles.shell}>
      <MagazineHeader
        currentChapter={currentChapter}
        totalChapters={totalChapters}
        isIndexOpen={isIndexOpen}
        onGoToCover={() => navigateTo(0)}
        onToggleIndex={() => (isIndexOpen ? closeIndex() : openIndex())}
        onReplayOpening={onReplayOpening}
      />

      <ChapterViewport
        chapterId={activeChapter.id}
        direction={direction}
        onOpenMagazine={() => navigateTo(1)}
        onOpenIndex={openIndex}
        onBackToCover={() => navigateTo(0)}
        onContinueToYearAhead={() => navigateTo(7)}
      />

      <MusicPlayer audio={audio} />

      <ChapterNavigation
        chapter={activeChapter}
        totalChapters={totalChapters}
        canGoPrev={currentChapter > 0}
        canGoNext={currentChapter < totalChapters - 1}
        onPrev={handlePrev}
        onNext={handleNext}
      />

      <ChapterIndex
        isOpen={isIndexOpen}
        chapters={CHAPTERS}
        currentChapter={currentChapter}
        visitedChapters={visitedChapters}
        onSelectChapter={navigateTo}
        onClose={closeIndex}
      />
    </div>
  );
}
