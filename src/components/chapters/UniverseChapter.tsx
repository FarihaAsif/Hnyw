import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_CONTENT, GALLERY_ITEMS } from '../../content/placeholders';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import { ImageFrame } from '../shared/ImageFrame';
import { IconButton } from '../shared/IconButton';
import styles from './UniverseChapter.module.css';

export function UniverseChapter() {
  const prefersReduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        event.stopPropagation();
        showNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        event.stopPropagation();
        showPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [closeLightbox, selectedIndex, showNext, showPrev]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX =
      (event.changedTouches[0]?.clientX ?? touchStartXRef.current) -
      touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) showNext();
      else showPrev();
    }
  };

  return (
    <section className={styles.section} aria-label="Our Little Universe">
      <SectionHeading
        eyebrow="Chapter III · Scrapbook & Keepsakes"
        title="Our Little Universe"
        scriptAccent={GALLERY_CONTENT.scriptAccent}
        intro={GALLERY_CONTENT.intro}
      />

      <div className={styles.scrapbook}>
        {GALLERY_ITEMS.map((item, idx) => {
          const isScreenshot = item.variant === 'screenshot';
          const isFeature = item.variant === 'feature';

          return (
            <button
              key={item.id}
              type="button"
              className={[
                styles.photoTrigger,
                isFeature ? styles.featureSpan : '',
                isScreenshot ? styles.screenshotSpan : '',
                !isFeature && idx === 1 ? styles.offset : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                transform: isFeature ? undefined : `rotate(${item.tilt ?? '0deg'})`,
              }}
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setSelectedIndex(idx);
              }}
              aria-label={`Open ${item.title ?? item.label} (${idx + 1} of ${GALLERY_ITEMS.length}) in lightbox`}
            >
              {!isFeature && <span className={styles.tape} aria-hidden="true" />}

              {isScreenshot ? (
                <div className={styles.screenshotCard}>
                  <div className={styles.insertHeader}>
                    <span className={styles.insertTag}>
                      Saved Chat &middot; {item.title}
                    </span>
                  </div>
                  <div className={styles.screenshotImgWrap}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className={styles.screenshotImg}
                    />
                  </div>
                  <p className={styles.insertCaption}>{item.caption}</p>
                </div>
              ) : isFeature ? (
                <div className={styles.featureCard}>
                  <div className={styles.collageWrap}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className={styles.collageImg}
                    />
                  </div>
                  <div className={styles.featureBody}>
                    <span className={styles.featureEyebrow}>
                      Featured Collage &middot; Memory {idx + 1}
                    </span>
                    <h3 className={styles.featureTitle}>
                      {item.title ?? item.label}
                    </h3>
                    <p className={styles.featureCaption}>{item.caption}</p>
                    {item.personalNote && (
                      <p className={styles.featureNote}>{item.personalNote}</p>
                    )}
                    {item.annotation && (
                      <p className={styles.featureAnnotation}>
                        {item.annotation}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <ImageFrame
                    src={item.src}
                    alt={item.alt}
                    placeholderToken={item.placeholderToken}
                    label={item.label}
                    caption={item.caption}
                    aspect={item.aspect}
                    objectPosition={item.objectPosition}
                    objectFit={item.objectFit}
                  />
                  {item.annotation && (
                    <p className={styles.handwrittenNote}>{item.annotation}</p>
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedItem && selectedIndex !== null && (
              <motion.div
                id="universe-lightbox"
                className={styles.lightboxBackdrop}
                role="dialog"
                aria-modal="true"
                aria-label={`Photo lightbox: ${selectedItem.title ?? selectedItem.label} (${selectedIndex + 1} of ${GALLERY_ITEMS.length})`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                onClick={closeLightbox}
              >
                <motion.div
                  className={styles.lightboxCard}
                  initial={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }
                  }
                  animate={
                    prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
                  }
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }
                  }
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.26,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={(event) => event.stopPropagation()}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <div className={styles.lightboxHeader}>
                    <div className={styles.lightboxMetaHeader}>
                      <span className={styles.lightboxCount}>
                        {selectedIndex + 1} / {GALLERY_ITEMS.length}
                      </span>
                      <h3 className={styles.lightboxTitle}>
                        {selectedItem.title ?? selectedItem.label}
                      </h3>
                    </div>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      className={styles.closeBtn}
                      onClick={closeLightbox}
                      aria-label="Close lightbox"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>

                  <div className={styles.lightboxImageStage}>
                    <img
                      src={selectedItem.src}
                      alt={selectedItem.alt}
                      className={styles.lightboxImage}
                    />
                  </div>

                  <div className={styles.lightboxCopy}>
                    <p className={styles.captionNote}>{selectedItem.caption}</p>
                    {selectedItem.personalNote && (
                      <p className={styles.personalNote}>
                        {selectedItem.personalNote}
                      </p>
                    )}
                    {selectedItem.annotation && (
                      <p className={styles.lightboxAnnotation}>
                        {selectedItem.annotation}
                      </p>
                    )}
                  </div>

                  <div className={styles.lightboxControls}>
                    <IconButton onClick={showPrev} aria-label="Previous photo">
                      <ChevronLeft size={16} aria-hidden="true" />
                      <span>Prev</span>
                    </IconButton>
                    <IconButton onClick={showNext} aria-label="Next photo">
                      <span>Next</span>
                      <ChevronRight size={16} aria-hidden="true" />
                    </IconButton>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
