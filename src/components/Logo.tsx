/**
 * Arqora mark: the arch holds everything (arq, architecture: building things
 * that last) and the aura glows inside it (the vibe, the light we bring).
 */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="arqora-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b4bd8" />
          <stop offset="1" stopColor="#0f1340" />
        </linearGradient>
        <radialGradient id="arqora-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f0a04b" stopOpacity=".75" />
          <stop offset=".55" stopColor="#8c9bff" stopOpacity=".22" />
          <stop offset="1" stopColor="#8c9bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="arqora-core" cx="40%" cy="38%" r="65%">
          <stop offset="0" stopColor="#fff8e6" />
          <stop offset=".5" stopColor="#ffc98a" />
          <stop offset="1" stopColor="#f0a04b" />
        </radialGradient>
        <linearGradient id="arqora-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9d0ff" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#arqora-tile)" />
      <rect x=".5" y=".5" width="31" height="31" rx="8.5" fill="none" stroke="#fff" strokeOpacity=".16" />
      <circle cx="16" cy="18.6" r="9.5" fill="url(#arqora-halo)" />
      <path d="M8 26V16.2a8 8 0 0 1 16 0V26" fill="none" stroke="url(#arqora-arch)" strokeWidth="2.7" strokeLinecap="round" />
      <circle cx="16" cy="18.6" r="5.2" fill="none" stroke="#ffd9a8" strokeOpacity=".35" strokeWidth=".7" />
      <circle cx="16" cy="18.6" r="2.7" fill="url(#arqora-core)" />
    </svg>
  );
}
