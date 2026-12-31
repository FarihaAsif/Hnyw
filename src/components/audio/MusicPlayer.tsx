import type { CSSProperties } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  SOUNDTRACK_TITLE,
  formatTime,
  type AudioControls,
} from '../../hooks/useAudio';
import { DecorativeStar } from '../shared/DecorativeStar';
import styles from './MusicPlayer.module.css';

interface MusicPlayerProps {
  audio: AudioControls;
}

export function MusicPlayer({ audio }: MusicPlayerProps) {
  const {
    isPlaying,
    isMuted,
    isLoading,
    volume,
    currentTime,
    duration,
    status,
    errorMessage,
    togglePlay,
    toggleMute,
    setVolume,
    seek,
  } = audio;

  const isError = status === 'error';
  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const effectiveVolume = isMuted ? 0 : volume;
  const volumePercent = Math.round(effectiveVolume * 100);

  const statusLabel = (() => {
    if (status === 'blocked') return 'Tap play';
    if (errorMessage) return errorMessage;
    if (isPlaying && isMuted) return 'Playing · Muted';
    if (isPlaying) return 'Playing';
    if (isLoading && !isPlaying) return 'Loading...';
    return 'Paused';
  })();

  const stopNavKey = (event: React.KeyboardEvent) => {
    if (
      event.key === 'ArrowLeft' ||
      event.key === 'ArrowRight' ||
      event.key === 'ArrowUp' ||
      event.key === 'ArrowDown'
    ) {
      event.stopPropagation();
    }
  };

  return (
    <div
      className={styles.bar}
      role="region"
      aria-label={`Music player: ${SOUNDTRACK_TITLE}`}
    >
      <div className={styles.inner}>
        <div
          className={[
            styles.discWrap,
            isPlaying ? styles.discSpinning : '',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-hidden="true"
        >
          <DecorativeStar size={9} className={styles.discStar} />
        </div>

        <button
          type="button"
          className={styles.playBtn}
          onClick={() => {
            void togglePlay();
          }}
          disabled={isError}
          aria-label={isPlaying ? `Pause ${SOUNDTRACK_TITLE}` : `Play ${SOUNDTRACK_TITLE}`}
          aria-pressed={isPlaying}
        >
          {isPlaying ? (
            <Pause size={15} aria-hidden="true" />
          ) : (
            <Play size={15} aria-hidden="true" />
          )}
        </button>

        <div className={styles.trackMeta}>
          <span className={styles.trackTitle}>{SOUNDTRACK_TITLE}</span>
          <span
            className={[
              styles.trackStatus,
              isError ? styles.statusError : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {statusLabel}
          </span>
        </div>

        <div className={styles.progressArea}>
          <span className={styles.time}>{formatTime(currentTime)}</span>
          <input
            type="range"
            className={styles.range}
            min={0}
            max={duration > 0 ? duration : 0}
            step={0.5}
            value={Math.min(currentTime, duration > 0 ? duration : 0)}
            disabled={isError || duration <= 0}
            aria-label="Seek audio position"
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            style={{ '--range-progress': `${progressPercent}%` } as CSSProperties}
            onChange={(event) => seek(Number(event.target.value))}
            onKeyDown={stopNavKey}
          />
          <span className={[styles.time, styles.durationDesktop].join(' ')}>
            {formatTime(duration)}
          </span>
        </div>

        <div className={styles.volumeArea}>
          <button
            type="button"
            className={styles.muteBtn}
            onClick={toggleMute}
            disabled={isError}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            aria-pressed={isMuted}
          >
            {isMuted ? (
              <VolumeX size={15} aria-hidden="true" />
            ) : (
              <Volume2 size={15} aria-hidden="true" />
            )}
          </button>

          <input
            type="range"
            className={[styles.range, styles.volumeRange].join(' ')}
            min={0}
            max={1}
            step={0.01}
            value={effectiveVolume}
            disabled={isError}
            aria-label="Audio volume"
            aria-valuetext={`${volumePercent}%`}
            style={{ '--range-progress': `${volumePercent}%` } as CSSProperties}
            onChange={(event) => setVolume(Number(event.target.value))}
            onKeyDown={stopNavKey}
          />
        </div>

        <div className={styles.srOnly} role="status" aria-live="polite">
          {errorMessage ?? ''}
        </div>
      </div>
    </div>
  );
}
