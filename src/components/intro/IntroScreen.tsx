import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { NewYearCountdown } from './NewYearCountdown';
import { DecorativeStar } from '../shared/DecorativeStar';
import styles from './IntroScreen.module.css';

interface IntroScreenProps {
  onEnter: () => void;
}

export function IntroScreen({ onEnter }: IntroScreenProps) {
  return (
    <motion.section
      className={styles.screen}
      aria-labelledby="intro-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className={styles.topBar}>
        <span className={styles.edition}>Issue No. 01 &middot; New Year 2027</span>
      </header>

      <div className={styles.center}>
        <motion.p
          className={styles.dedication}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <DecorativeStar size={12} className={styles.starMark} />
          <span>A Personal Digital Magazine</span>
          <DecorativeStar size={12} className={styles.starMark} />
        </motion.p>

        <motion.div
          className={styles.titleGroup}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 id="intro-title" className={styles.title}>
            A Little Universe
          </h1>
          <p className={styles.recipientLine}>
            <span>for</span>
            <span className={styles.scriptName}>Zuv</span>
          </p>
        </motion.div>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
        >
          A little something to bring smile to you face from afar
        </motion.p>

        <div className={styles.divider} aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.42 }}
          style={{ width: '100%' }}
        >
          <NewYearCountdown />
        </motion.div>

        <motion.div
          className={styles.ctaGroup}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.54 }}
        >
          <button
            type="button"
            className={styles.enterButton}
            onClick={onEnter}
          >
            <span>Enter Our World</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <p className={styles.hint}>Jaldi kholo Gore ladke</p>
        </motion.div>
      </div>
    </motion.section>
  );
}
