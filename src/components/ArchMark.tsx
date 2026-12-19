/**
 * ArqoraTech mark: three nested golden arches (the architecture) with the
 * light of the aura running through them. Used in the header.
 */
export function ArchMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.64} viewBox="0 0 50 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="arqora-mark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe3ae" />
          <stop offset=".55" stopColor="#d9a24a" />
          <stop offset="1" stopColor="#f6cf8a" />
        </linearGradient>
      </defs>
      <g stroke="url(#arqora-mark)" strokeLinecap="round">
        <path d="M3 30a22 22 0 0 1 44 0" strokeWidth="2.1" />
        <path d="M9 30a16 16 0 0 1 32 0" strokeWidth="1.7" strokeOpacity=".85" />
        <path d="M15 30a10 10 0 0 1 20 0" strokeWidth="1.3" strokeOpacity=".7" />
      </g>
    </svg>
  );
}
