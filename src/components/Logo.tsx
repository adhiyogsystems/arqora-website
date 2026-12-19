/**
 * ArqoraTech mark on an obsidian tile: three nested golden arches (the
 * architecture) lit like the hero. The header uses the bare ArchMark instead.
 */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="arqora-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a130b" />
          <stop offset="1" stopColor="#070605" />
        </linearGradient>
        <linearGradient id="arqora-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6b3" />
          <stop offset=".55" stopColor="#d9a24a" />
          <stop offset="1" stopColor="#f6cf8a" />
        </linearGradient>
        <radialGradient id="arqora-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d9a24a" stopOpacity=".42" />
          <stop offset="1" stopColor="#d9a24a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#arqora-tile)" />
      <rect x=".5" y=".5" width="31" height="31" rx="8.5" fill="none" stroke="#d9a24a" strokeOpacity=".28" />
      <ellipse cx="16" cy="23.5" rx="11" ry="9" fill="url(#arqora-glow)" />
      <g fill="none" stroke="url(#arqora-gold)" strokeLinecap="round">
        <path d="M4.8 23.5a11.2 11.2 0 0 1 22.4 0" strokeWidth="1.7" />
        <path d="M8.5 23.5a7.5 7.5 0 0 1 15 0" strokeWidth="1.4" strokeOpacity=".88" />
        <path d="M12.2 23.5a3.8 3.8 0 0 1 7.6 0" strokeWidth="1.1" strokeOpacity=".75" />
      </g>
    </svg>
  );
}
