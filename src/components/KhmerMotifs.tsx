export function KbachCornerOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={className}
    >
      <path
        d="M4 32V14C4 8.477 8.477 4 14 4H32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M11 22C11 15.925 15.925 11 22 11"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12 12L17 7L22 12L17 17L12 12Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 22L10 19L13 22L10 25L7 22Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function KbachBackdropPattern({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="kbach-diamond-tile"
          width="48"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M24 4L38 24L24 44L10 24L24 4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M24 12L31 24L24 36L17 24L24 12Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
          <path
            d="M0 24H8M40 24H48M24 0V4M24 44V48"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="240" height="240" fill="url(#kbach-diamond-tile)" />
    </svg>
  );
}
