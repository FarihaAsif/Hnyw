import { useCallback, useEffect, useRef, useState } from 'react';

export const SOUNDTRACK_SRC = '/audio/Those_eyes.mpeg';
export const SOUNDTRACK_TITLE = 'Those Eyes';

export type AudioStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'playing'
  | 'paused'
  | 'blocked'
  | 'error';

export interface AudioControls {
  isReady: boolean;
  isLoading: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  status: AudioStatus;
  errorMessage: string | null;
  play: () => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (value: number) => void;
  seek: (time: number) => void;
}

export interface AudioController extends AudioControls {
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

const DEFAULT_VOLUME = 0.75;

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function useAudio(src: string = SOUNDTRACK_SRC): AudioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastReportedSecondRef = useRef<number>(-1);
  const lastVolumeRef = useRef<number>(DEFAULT_VOLUME);

  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [status, setStatus] = useState<AudioStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.loop = true;
    audio.volume = DEFAULT_VOLUME;

    const updateDuration = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handleLoadStart = () => {
      setIsLoading(true);
      setStatus((prev) => (prev === 'playing' ? 'playing' : 'loading'));
    };

    const handleLoadedMetadata = () => {
      updateDuration();
      setIsLoading(false);
      setIsReady(true);
      setErrorMessage(null);
      setStatus((prev) => (prev === 'playing' ? 'playing' : 'ready'));
    };

    const handleCanPlay = () => {
      updateDuration();
      setIsLoading(false);
      setIsReady(true);
      setErrorMessage(null);
      setStatus((prev) => (prev === 'playing' ? 'playing' : 'ready'));
    };

    const handlePlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
      setErrorMessage(null);
      setStatus('playing');
    };

    const handlePause = () => {
      setIsPlaying(false);
      setStatus((prev) => (prev === 'error' ? 'error' : 'paused'));
    };

    const handleWaiting = () => {
      setIsLoading(true);
    };

    const handleTimeUpdate = () => {
      const wholeSecond = Math.floor(audio.currentTime);
      if (wholeSecond !== lastReportedSecondRef.current) {
        lastReportedSecondRef.current = wholeSecond;
        setCurrentTime(audio.currentTime);
      }
    };

    const handleVolumeChange = () => {
      setIsMuted(audio.muted || audio.volume === 0);
      setVolumeState(audio.volume);
    };

    const handleError = () => {
      setIsLoading(false);
      setIsReady(false);
      setIsPlaying(false);
      setStatus('error');
      setErrorMessage('Could not load soundtrack');
    };

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', updateDuration);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('volumechange', handleVolumeChange);
    audio.addEventListener('error', handleError);

    // Handle case where metadata was already cached before listener attachment
    if (audio.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', updateDuration);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('volumechange', handleVolumeChange);
      audio.removeEventListener('error', handleError);
    };
  }, [src]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      setIsLoading(false);
      setErrorMessage(null);
      setStatus('playing');
    } catch (error) {
      const err = error as DOMException | undefined;
      setIsPlaying(false);
      setIsLoading(false);

      if (err?.name === 'NotAllowedError') {
        setStatus('blocked');
        setErrorMessage('Tap play to start the song');
      } else {
        setIsReady(false);
        setStatus('error');
        setErrorMessage('Playback unavailable');
      }
    }
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.pause();
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || status === 'error') {
      return;
    }

    if (audio.paused) {
      await play();
    } else {
      pause();
    }
  }, [pause, play, status]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (audio.muted || audio.volume === 0) {
      audio.muted = false;
      if (audio.volume === 0) {
        audio.volume = lastVolumeRef.current > 0 ? lastVolumeRef.current : DEFAULT_VOLUME;
      }
      setIsMuted(false);
    } else {
      lastVolumeRef.current = audio.volume;
      audio.muted = true;
      setIsMuted(true);
    }
  }, []);

  const setVolume = useCallback((value: number) => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    const clamped = Math.max(0, Math.min(1, value));
    audio.volume = clamped;
    if (clamped > 0) {
      lastVolumeRef.current = clamped;
      audio.muted = false;
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }
    setVolumeState(clamped);
  }, []);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      return;
    }
    const clamped = Math.max(0, Math.min(audio.duration, time));
    audio.currentTime = clamped;
    lastReportedSecondRef.current = Math.floor(clamped);
    setCurrentTime(clamped);
  }, []);

  return {
    audioRef,
    isReady,
    isLoading,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    status,
    errorMessage,
    play,
    pause,
    togglePlay,
    toggleMute,
    setVolume,
    seek,
  };
}
