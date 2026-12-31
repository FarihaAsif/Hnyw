import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TIMELINE_ITEMS } from '../../content/placeholders';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import { IconButton } from '../shared/IconButton';
import styles from './TimelineChapter.module.css';

function renderInlineEmphasis(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={idx}>{part.slice(1, -1)}</em>
    ) : (
      part
    )
  );
}

export function TimelineChapter() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);

  const selectEntry = (idx: number) => {
    const clamped = Math.max(0, Math.min(TIMELINE_ITEMS.length - 1, idx));
    setActiveIndex(clamped);
    setVisitedIndices((prev) =>
      prev.includes(clamped) ? prev : [...prev, clamped]
    );
  };

  const current = TIMELINE_ITEMS[activeIndex];
  const currentParagraphs = current.paragraphs ?? [current.description];

  return (
    <section className={styles.section} aria-label="Our Timeline">
      <SectionHeading
        eyebrow="Chapter VI · Moments in Order"
        title="Our Timeline"
        scriptAccent="chronological keepsake"
      />

      <div className={styles.srOnly} role="status" aria-live="polite">
        Showing timeline entry {activeIndex + 1} of {TIMELINE_ITEMS.length}:{' '}
        {current.title}.
      </div>

      <div className={styles.track} role="tablist" aria-label="Timeline entries">
        {TIMELINE_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isVisited = visitedIndices.includes(idx);
          const stateText = isActive
            ? 'Active'
            : isVisited
              ? 'Visited'
              : 'Unopened';

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`timeline-panel-${item.id}`}
              id={`timeline-tab-${item.id}`}
              className={[styles.stepBtn, isActive ? styles.stepActive : '']
                .filter(Boolean)
                .join(' ')}
              onClick={() => selectEntry(idx)}
            >
              <span className={styles.stepTopRow}>
                <span className={styles.stepDate}>{item.dateLabel}</span>
                <span className={styles.stateTag}>{stateText}</span>
              </span>
              <span className={styles.stepTitle}>{item.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={current.id}
          id={`timeline-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`timeline-tab-${current.id}`}
          className={styles.detail}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{
            duration: prefersReduced ? 0.01 : 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <figure className={styles.photoFrame}>
            <div className={styles.photoStage}>
              <img
                src={current.image}
                alt={current.alt ?? current.title}
                className={styles.photoImg}
                style={{ objectFit: current.objectFit ?? 'contain' }}
              />
            </div>
          </figure>

          <div className={styles.detailText}>
            <div className={styles.detailMetaRow}>
              <span className={styles.detailDate}>{current.dateLabel}</span>
              <span className={styles.detailCount}>
                {activeIndex + 1} / {TIMELINE_ITEMS.length}
              </span>
            </div>
            <h3 className={styles.detailTitle}>{current.title}</h3>
            <div className={styles.detailParagraphs}>
              {currentParagraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className={styles.detailDesc}>
                  {renderInlineEmphasis(paragraph)}
                </p>
              ))}
            </div>
            <div className={styles.controls}>
              <IconButton
                onClick={() => selectEntry(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous timeline entry"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Prev</span>
              </IconButton>
              <IconButton
                onClick={() => selectEntry(activeIndex + 1)}
                disabled={activeIndex === TIMELINE_ITEMS.length - 1}
                aria-label="Next timeline entry"
              >
                <span>Next</span>
                <ChevronRight size={16} aria-hidden="true" />
              </IconButton>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
