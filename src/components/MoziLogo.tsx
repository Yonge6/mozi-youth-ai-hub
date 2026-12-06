interface MoziLogoProps {
  size?: number;
  idPrefix?: string;
  className?: string;
}

/** Official Mozi AI Studio (墨子AI造物) kite/bird emblem from mozi.wonderelian.com */
export function MoziLogo({
  size = 34,
  idPrefix = 'mozi',
  className = 'brand-logo',
}: MoziLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-wt`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB83D" />
          <stop offset="1" stopColor="#FF7A59" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-wl`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#5B7CFA" />
          <stop offset="1" stopColor="#A67CFF" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-tl`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3CCB9B" />
          <stop offset="1" stopColor="#7BE0BE" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hd`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFC966" />
          <stop offset="1" stopColor="#FF9A4D" />
        </linearGradient>
      </defs>
      <path
        d="M4 10 C20 4 38 12 42 25 L33 36 C18 36 6 26 4 10 Z"
        fill={`url(#${idPrefix}-wt)`}
      />
      <path
        d="M40 25 C44 17 51 14 57 15 L62 19 L55 23 C53 33 46 40 35 43 L33 36 Z"
        fill={`url(#${idPrefix}-hd)`}
      />
      <path
        d="M33 36 L48 31 C46 46 32 56 13 57 C19 48 25 40 33 36 Z"
        fill={`url(#${idPrefix}-wl)`}
      />
      <path
        d="M2 47 C10 38 21 34 33 36 C27 44 17 51 5 52 Z"
        fill={`url(#${idPrefix}-tl)`}
      />
    </svg>
  );
}
