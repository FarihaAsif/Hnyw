export type ExperiencePhase = 'intro' | 'entry-countdown' | 'magazine';

export interface ExperienceState {
  phase: ExperiencePhase;
  currentChapter: number; // zero-based index: 0 to 8
  isMusicPlaying: boolean;
  isMusicMuted: boolean;
  isMusicReady: boolean;
}

export type ChapterId =
  | 'cover'
  | 'letter'
  | 'universe'
  | 'art-of-loving-you'
  | 'reassurance'
  | 'timeline'
  | 'find-your-way'
  | 'year-ahead'
  | 'midnight-surprise';

export interface ChapterMeta {
  id: ChapterId;
  number: number;
  title: string;
  shortLabel: string;
  eyebrow: string;
}

export interface GalleryItem {
  id: string;
  src?: string;
  placeholderToken: string;
  label: string;
  title?: string;
  alt: string;
  caption: string;
  personalNote?: string;
  annotation?: string;
  aspect: 'portrait' | 'landscape' | 'square';
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
  variant?: 'photo' | 'screenshot' | 'feature';
  tilt?: string;
}

export interface ReasonCardItem {
  id: string;
  number: string;
  prompt: string;
  paragraphs?: string[];
  placeholderToken?: string;
}

export interface ReassuranceNote {
  id: string;
  tag: string;
  title?: string;
  paragraphs?: string[];
  placeholderToken?: string;
}

export interface TimelineItem {
  id: string;
  dateLabel: string;
  dateISO?: string;
  title: string;
  description: string;
  paragraphs?: string[];
  image?: string;
  alt?: string;
  imageToken?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
  objectFit?: 'cover' | 'contain';
}

export interface BucketListItem {
  number: number;
  title: string;
  description: string;
}

export interface WishItem {
  id: string;
  season: string;
  title: string;
  paragraphs?: string[];
  bucketList?: {
    heading?: string;
    intro: string;
    items: BucketListItem[];
    outro: string;
    mission: string;
  };
  placeholderToken?: string;
}
