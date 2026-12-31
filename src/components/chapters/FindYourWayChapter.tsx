import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  DIRECTION_DELTAS,
  MAZE_CONFIG,
  coordKey,
  isSameCoord,
  isWalkable,
  type MazeCoord,
  type MazeDirection,
} from '../../content/maze';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SectionHeading } from '../shared/SectionHeading';
import { DecorativeStar } from '../shared/DecorativeStar';
import styles from './FindYourWayChapter.module.css';

interface MazeGameState {
  player: MazeCoord;
  visited: string[];
  moves: number;
  isComplete: boolean;
  lastFeedback: string;
}

function createInitialState(): MazeGameState {
  return {
    player: { ...MAZE_CONFIG.start },
    visited: [coordKey(MAZE_CONFIG.start)],
    moves: 0,
    isComplete: false,
    lastFeedback: '',
  };
}

interface FindYourWayChapterProps {
  onContinueToNext?: () => void;
}

export function FindYourWayChapter({
  onContinueToNext,
}: FindYourWayChapterProps) {
  const prefersReduced = useReducedMotion();
  const [hasStarted, setHasStarted] = useState(false);
  const [game, setGame] = useState<MazeGameState>(createInitialState);
  const isStartingRef = useRef(false);
  const startBtnRef = useRef<HTMLButtonElement | null>(null);
  const mazeRegionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasStarted) {
      startBtnRef.current?.focus({ preventScroll: true });
    } else {
      mazeRegionRef.current?.focus({ preventScroll: true });
    }
  }, [hasStarted]);

  const handleStart = useCallback(() => {
    if (isStartingRef.current || hasStarted) return;
    isStartingRef.current = true;
    setHasStarted(true);
  }, [hasStarted]);

  const attemptMove = useCallback((direction: MazeDirection) => {
    setGame((prev) => {
      if (prev.isComplete) {
        return prev;
      }

      const delta = DIRECTION_DELTAS[direction];
      const next: MazeCoord = {
        row: prev.player.row + delta.row,
        col: prev.player.col + delta.col,
      };

      if (!isWalkable(MAZE_CONFIG, next)) {
        return {
          ...prev,
          lastFeedback: 'A quiet wall blocks that way — try another direction.',
        };
      }

      const nextKey = coordKey(next);
      const nextVisited = prev.visited.includes(nextKey)
        ? prev.visited
        : [...prev.visited, nextKey];
      const nextMoves = prev.moves + 1;
      const reachedGoal = isSameCoord(next, MAZE_CONFIG.goal);

      return {
        player: next,
        visited: nextVisited,
        moves: nextMoves,
        isComplete: reachedGoal,
        lastFeedback: reachedGoal
          ? `${MAZE_CONFIG.copy.completionHeading} Completed in ${nextMoves} moves.`
          : '',
      };
    });
  }, []);

  const handleReset = useCallback(() => {
    setGame(createInitialState());
  }, []);

  useEffect(() => {
    if (!hasStarted) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      // Do not capture keys when Contents drawer is open
      if (document.querySelector('#chapter-index-dialog')) {
        return;
      }

      // Do not intercept typing in form controls or editable elements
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

      const key = event.key.toLowerCase();
      let direction: MazeDirection | null = null;

      if (event.key === 'ArrowUp' || key === 'w') direction = 'up';
      else if (event.key === 'ArrowDown' || key === 's') direction = 'down';
      else if (event.key === 'ArrowLeft' || key === 'a') direction = 'left';
      else if (event.key === 'ArrowRight' || key === 'd') direction = 'right';

      if (!direction) {
        return;
      }

      event.preventDefault();
      attemptMove(direction);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [attemptMove, hasStarted]);

  return (
    <section className={styles.section} aria-label="Find Your Way to Me">
      <SectionHeading
        eyebrow="Chapter VII · An Interactive Interlude"
        title="Find Your Way to Me"
        scriptAccent={MAZE_CONFIG.copy.scriptAccent}
      />

      <AnimatePresence mode="wait">
        {!hasStarted ? (
          <motion.div
            key="intro-dialog"
            className={styles.introDialogWrap}
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={
              prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -10 }
            }
            transition={{
              duration: prefersReduced ? 0.01 : 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              className={styles.introDialog}
              role="dialog"
              aria-labelledby="maze-intro-dialog-label"
            >
              <div className={styles.dialogOrnament} aria-hidden="true">
                <span className={styles.ornamentLine} />
                <DecorativeStar size={14} />
                <span className={styles.ornamentLine} />
              </div>

              <span id="maze-intro-dialog-label" className={styles.srOnly}>
                Before You Begin: Find Your Way to Me
              </span>

              <div className={styles.dialogBody}>
                {MAZE_CONFIG.copy.introParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={styles.dialogParagraph}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <button
                ref={startBtnRef}
                type="button"
                className={styles.startBtn}
                onClick={handleStart}
              >
                <span>{MAZE_CONFIG.copy.startButtonLabel}</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="maze-stage"
            ref={mazeRegionRef}
            tabIndex={-1}
            className={styles.layout}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReduced ? 0.01 : 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className={styles.boardColumn}>
          <div className={styles.metaBar}>
            <span className={styles.legendItem}>
              <span className={styles.legendPlayer} aria-hidden="true" />
              <span>{MAZE_CONFIG.copy.startLabel}</span>
            </span>
            <span className={styles.legendItem}>
              <span className={styles.legendGoal} aria-hidden="true">
                <DecorativeStar size={12} />
              </span>
              <span>{MAZE_CONFIG.copy.goalLabel}</span>
            </span>
          </div>

          <div
            className={[
              styles.board,
              game.isComplete ? styles.boardComplete : '',
            ]
              .filter(Boolean)
              .join(' ')}
            role="grid"
            aria-label="Interactive 9 by 9 maze"
          >
            {MAZE_CONFIG.grid.map((row, rowIndex) =>
              row.map((cell, colIndex) => {
                const coord: MazeCoord = { row: rowIndex, col: colIndex };
                const key = coordKey(coord);
                const isWall = cell === 0;
                const isPlayer = isSameCoord(game.player, coord);
                const isStart = isSameCoord(MAZE_CONFIG.start, coord);
                const isGoal = isSameCoord(MAZE_CONFIG.goal, coord);
                const isVisited = game.visited.includes(key);

                const cellLabel = isPlayer
                  ? 'Player position'
                  : isGoal
                    ? 'Destination star'
                    : isStart
                      ? 'Start'
                      : isWall
                        ? 'Wall'
                        : 'Path';

                return (
                  <div
                    key={key}
                    role="gridcell"
                    aria-label={`Row ${rowIndex + 1}, Column ${colIndex + 1}: ${cellLabel}`}
                    className={[
                      styles.cell,
                      isWall ? styles.wall : styles.path,
                      !isWall && isVisited ? styles.visited : '',
                      isStart ? styles.startCell : '',
                      isGoal ? styles.goalCell : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {!isPlayer && isGoal && (
                      <span className={styles.goalStar} aria-hidden="true">
                        <DecorativeStar size={18} />
                      </span>
                    )}

                    {!isPlayer && isStart && !isGoal && (
                      <span className={styles.startLetter} aria-hidden="true">
                        S
                      </span>
                    )}

                    {!isPlayer && !isStart && !isGoal && isVisited && (
                      <span className={styles.trailDot} aria-hidden="true" />
                    )}

                    {isPlayer && (
                      <motion.span
                        layoutId={prefersReduced ? undefined : 'maze-player'}
                        className={styles.playerToken}
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : {
                                type: 'spring',
                                stiffness: 460,
                                damping: 32,
                              }
                        }
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>

          <p className={styles.bumpFeedback} aria-hidden="true">
            {game.isComplete ? '' : game.lastFeedback}
          </p>
        </div>

        <div className={styles.sidePanel}>
          <div className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true">
            {game.isComplete
              ? `${MAZE_CONFIG.copy.completionHeading} Reached the goal in ${game.moves} moves.`
              : game.lastFeedback}
          </div>

          <AnimatePresence mode="wait">
            {game.isComplete ? (
              <motion.div
                key="complete"
                className={styles.completionPanel}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReduced ? 0.01 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className={styles.completionBadge}>
                  <Sparkles size={12} aria-hidden="true" />
                  <span>Solved in {game.moves} moves</span>
                </span>
                <h3 className={styles.completionHeading}>
                  {MAZE_CONFIG.copy.completionHeading}
                </h3>
                <div className={styles.completionBody}>
                  {MAZE_CONFIG.copy.completionParagraphs.map((paragraph, idx) => (
                    <p key={idx} className={styles.completionParagraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className={styles.completionActions}>
                  {onContinueToNext && (
                    <button
                      type="button"
                      className={styles.primaryBtn}
                      onClick={onContinueToNext}
                    >
                      <span>{MAZE_CONFIG.copy.continueLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    className={styles.resetBtn}
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={handleReset}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>{MAZE_CONFIG.copy.replayLabel}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="controls"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem',
                  width: '100%',
                }}
              >
                <p className={styles.instructions}>
                  <span className={styles.hintDesktop}>
                    {MAZE_CONFIG.copy.instructionDesktop}
                  </span>
                  <span className={styles.hintMobile}>
                    {MAZE_CONFIG.copy.instructionMobile}
                  </span>
                </p>

                <div className={styles.moveStat} aria-label={`${MAZE_CONFIG.copy.movesLabel}: ${game.moves}`}>
                  <span>{MAZE_CONFIG.copy.movesLabel}</span>
                  <span className={styles.moveCount}>{game.moves}</span>
                </div>

                <div
                  className={styles.dpad}
                  role="group"
                  aria-label="Maze directional controls"
                >
                  <button
                    type="button"
                    className={[styles.dirBtn, styles.up].join(' ')}
                    onClick={() => attemptMove('up')}
                    aria-label="Move up"
                  >
                    <ArrowUp size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={[styles.dirBtn, styles.left].join(' ')}
                    onClick={() => attemptMove('left')}
                    aria-label="Move left"
                  >
                    <ArrowLeft size={20} aria-hidden="true" />
                  </button>
                  <span className={styles.centerDot} aria-hidden="true">
                    <DecorativeStar size={14} />
                  </span>
                  <button
                    type="button"
                    className={[styles.dirBtn, styles.right].join(' ')}
                    onClick={() => attemptMove('right')}
                    aria-label="Move right"
                  >
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={[styles.dirBtn, styles.down].join(' ')}
                    onClick={() => attemptMove('down')}
                    aria-label="Move down"
                  >
                    <ArrowDown size={20} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  className={styles.resetBtn}
                  onClick={handleReset}
                  disabled={game.moves === 0 && !game.lastFeedback}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>{MAZE_CONFIG.copy.resetLabel}</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
