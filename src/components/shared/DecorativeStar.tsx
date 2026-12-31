interface DecorativeStarProps {
  size?: number;
  className?: string;
}

export function DecorativeStar({ size = 18, className }: DecorativeStarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M12 1.5C12.35 7.4 16.6 11.65 22.5 12C16.6 12.35 12.35 16.6 12 22.5C11.65 16.6 7.4 12.35 1.5 12C7.4 11.65 11.65 7.4 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
