import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import styles from './PageTurn.module.css';

interface PageTurnProps {
  pageKey: string;
  direction: 1 | -1;
  children: ReactNode;
}

export function PageTurn({ pageKey, direction, children }: PageTurnProps) {
  const prefersReduced = useReducedMotion();

  const variants = prefersReduced
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: 1 | -1) => ({
          opacity: 0,
          x: dir > 0 ? 44 : -44,
          rotateY: dir > 0 ? 8 : -8,
          scale: 0.985,
        }),
        center: {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
        },
        exit: (dir: 1 | -1) => ({
          opacity: 0,
          x: dir > 0 ? -36 : 36,
          rotateY: dir > 0 ? -6 : 6,
          scale: 0.985,
        }),
      };

  return (
    <div className={styles.perspective}>
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div
          key={pageKey}
          custom={direction}
          className={styles.page}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: prefersReduced ? 0.16 : 0.34,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
