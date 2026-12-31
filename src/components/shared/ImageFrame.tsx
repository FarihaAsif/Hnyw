import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import styles from './ImageFrame.module.css';

interface ImageFrameProps {
  src?: string;
  alt: string;
  placeholderToken: string;
  label?: string;
  caption?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
  objectPosition?: string;
  objectFit?: 'cover' | 'contain';
  className?: string;
  eager?: boolean;
}

export function ImageFrame({
  src,
  alt,
  placeholderToken,
  label = 'Awaiting supplied photo',
  caption,
  aspect = 'portrait',
  objectPosition,
  objectFit,
  className,
  eager = false,
}: ImageFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  const imgStyle =
    objectPosition || objectFit
      ? {
          ...(objectPosition ? { objectPosition } : {}),
          ...(objectFit ? { objectFit } : {}),
        }
      : undefined;

  return (
    <figure className={[styles.frame, className].filter(Boolean).join(' ')}>
      <div className={[styles.media, styles[aspect]].join(' ')}>
        {showImage ? (
          <img
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            className={styles.image}
            style={imgStyle}
            onError={() => setHasError(true)}
          />
        ) : (
          <div className={styles.placeholder}>
            <ImageIcon
              size={22}
              className={styles.placeholderIcon}
              aria-hidden="true"
            />
            <span className={styles.token}>{placeholderToken}</span>
            <span className={styles.slotLabel}>{label}</span>
          </div>
        )}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
