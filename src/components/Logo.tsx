export function Logo({ size = 44, plain = false }: { size?: number; plain?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" role="img" aria-label="H.A logo">
      <defs>
        <linearGradient id="logoBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6e1a33" />
          <stop offset="1" stopColor="#400b1b" />
        </linearGradient>
      </defs>
      {!plain && <rect width="80" height="80" rx="22" fill="url(#logoBg)" />}
      <g fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 22v36M37 22v36M17 40h20" stroke="#fcecec" />
        <path d="M45 58l12-36 12 36M49.5 46h15" stroke="#f3c8d3" />
      </g>
      <circle cx="40" cy="67" r="2" fill="#f3c8d3" />
    </svg>
  )
}
