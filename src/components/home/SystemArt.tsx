import { useId } from "react";

type ModuleKind = "arch" | "intel" | "integ" | "evol";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff5d9" />
        <stop offset=".35" stopColor="#ffd18a" />
        <stop offset=".72" stopColor="#d9953b" />
        <stop offset="1" stopColor="#8d511d" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff0cf" stopOpacity=".24" />
        <stop offset=".48" stopColor="#d99a45" stopOpacity=".08" />
        <stop offset="1" stopColor="#fff0cf" stopOpacity=".025" />
      </linearGradient>
      <linearGradient id={`${id}-glass-dark`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f7c77e" stopOpacity=".19" />
        <stop offset="1" stopColor="#7b481d" stopOpacity=".035" />
      </linearGradient>
      <radialGradient id={`${id}-core`}>
        <stop offset="0" stopColor="#fff8e8" stopOpacity=".98" />
        <stop offset=".16" stopColor="#ffd18a" stopOpacity=".9" />
        <stop offset=".43" stopColor="#e99b43" stopOpacity=".36" />
        <stop offset="1" stopColor="#d78b32" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-ambient`}>
        <stop offset="0" stopColor="#e99b43" stopOpacity=".28" />
        <stop offset=".55" stopColor="#b66d29" stopOpacity=".10" />
        <stop offset="1" stopColor="#b66d29" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-glow`} x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id={`${id}-soft`} x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="15" />
      </filter>
      <pattern id={`${id}-grid`} width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M18 0H0V18" fill="none" stroke="#e8b76e" strokeOpacity=".16" strokeWidth=".65" />
      </pattern>
    </defs>
  );
}

function InterfacePanel({
  id, x, y, w, h, kind, label,
}: {
  id: string; x: number; y: number; w: number; h: number;
  kind: "cloud" | "brain" | "code" | "chart"; label: string;
}) {
  return (
    <g className={`sy-panel sy-panel--${kind}`} style={{ "--panel-delay": `${kind === "cloud" ? ".1s" : kind === "brain" ? ".25s" : kind === "code" ? ".4s" : ".55s"}` } as React.CSSProperties}>
      <rect x={x} y={y} width={w} height={h} rx="13" fill={`url(#${id}-glass)`} stroke="#f3c77e" strokeOpacity=".66" strokeWidth="1.15" />
      <rect x={x + 5} y={y + 5} width={w - 10} height={h - 10} rx="9" fill="none" stroke="#ffe5b8" strokeOpacity=".12" />
      <path d={`M${x + 13} ${y + 17}H${x + w - 13}`} stroke="#f6c77e" strokeOpacity=".28" />
      <circle cx={x + 15} cy={y + 11} r="1.6" fill="#ffe8bd" opacity=".8" />
      <text x={x + 23} y={y + 20} fill="#f5d7a4" opacity=".7" fontSize="6.5" letterSpacing="1.2">{label.toUpperCase()}</text>
      {kind === "cloud" && (
        <g transform={`translate(${x + w / 2 - 23} ${y + 30})`} fill="none" stroke="#ffe7bf" strokeWidth="2" strokeLinecap="round">
          <path d="M15 31H43a10 10 0 0 0 1-20 15 15 0 0 0-28-3A12 12 0 0 0 15 31Z" />
          <path d="M29 34v9m-7-5 7 5 7-5" stroke="#e9b76c" strokeWidth="1.4" />
        </g>
      )}
      {kind === "brain" && (
        <g transform={`translate(${x + w / 2 - 24} ${y + 29})`} fill="none" stroke="#ffe7bf" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 4c-7-7-18-2-17 7-8 3-8 14-2 18-2 8 5 14 12 11 3 6 10 6 13 0 7 3 14-3 12-11 6-4 6-15-2-18 1-9-10-14-16-7Z" />
          <path d="M24 5v34M12 13c7 0 8 5 7 10m17-10c-7 0-8 5-7 10M11 29c5-2 8 0 9 5m17-5c-5-2-8 0-9 5" strokeWidth="1.15" opacity=".8" />
        </g>
      )}
      {kind === "code" && (
        <g transform={`translate(${x + w / 2 - 27} ${y + 31})`} fill="none" stroke="#ffe7bf" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 5-15 15 15 15M36 5l15 15-15 15M32 0 22 40" />
          <path d="M3 46h48" stroke="#dca45b" strokeWidth="1" opacity=".65" />
        </g>
      )}
      {kind === "chart" && (
        <g transform={`translate(${x + 22} ${y + 32})`}>
          <path d={`M0 ${h - 48}H${w - 44}`} stroke="#e9b76c" strokeOpacity=".55" />
          {[22, 37, 53, 69].map((v, i) => (
            <rect key={i} x={i * 19} y={h - 51 - v} width="10" height={v} rx="2" fill={`url(#${id}-gold)`} opacity=".9" />
          ))}
          <path d={`M2 ${h - 60}L24 ${h - 70}L43 ${h - 64}L67 ${h - 88}`} fill="none" stroke="#fff0d0" strokeWidth="1.2" />
          <circle cx="67" cy={h - 88} r="2.5" fill="#fff4db" />
        </g>
      )}
      <path d={`M${x + 14} ${y + h - 13}h${w * .36}`} stroke="#f1bd70" strokeOpacity=".42" strokeWidth="1.1" />
      <path d={`M${x + 14} ${y + h - 8}h${w * .22}`} stroke="#f1bd70" strokeOpacity=".22" strokeWidth="1" />
    </g>
  );
}

function SlabLayer({ id, y, width, delay }: { id: string; y: number; width: number; delay: string }) {
  const half = width / 2;
  const depth = width * .16;
  return (
    <g className="sy-core-layer" style={{ "--layer-delay": delay } as React.CSSProperties}>
      <polygon points={`400,${y - depth} ${400 + half},${y} 400,${y + depth} ${400 - half},${y}`} fill={`url(#${id}-glass)`} stroke="#f7ca83" strokeOpacity=".78" strokeWidth="1.25" />
      <path d={`M${400 - half} ${y}L400 ${y + depth}L${400 + half} ${y}`} fill="none" stroke="#fff0cf" strokeOpacity=".7" strokeWidth="1" />
      <path d={`M${400 - half} ${y}L${400 - half} ${y + 11}L400 ${y + depth + 11}L${400 + half} ${y + 11}L${400 + half} ${y}`} fill={`url(#${id}-glass-dark)`} stroke="#dca45b" strokeOpacity=".48" />
      <path d={`M${400 - half + 18} ${y + 3}L400 ${y + depth - 8}L${400 + half - 18} ${y + 3}`} fill="none" stroke="#ffe2ad" strokeOpacity=".42" />
    </g>
  );
}

export function SystemVisual() {
  const rawId = useId();
  const id = `sy-visual-${rawId.replace(/:/g, "")}`;

  return (
    <svg viewBox="0 0 800 590" className="sy-visual" role="img" aria-label="An illuminated digital intelligence core connected to cloud infrastructure, AI, code and analytics interfaces">
      <defs>
        <linearGradient id="sy-visual-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0cf" stopOpacity=".28" />
          <stop offset=".5" stopColor="#d99a45" stopOpacity=".1" />
          <stop offset="1" stopColor="#fff0cf" stopOpacity=".035" />
        </linearGradient>
        <linearGradient id="sy-visual-glass-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7c77e" stopOpacity=".23" />
          <stop offset="1" stopColor="#7b481d" stopOpacity=".04" />
        </linearGradient>
        <radialGradient id="sy-visual-ambient">
          <stop offset="0" stopColor="#f5ad52" stopOpacity=".4" />
          <stop offset=".48" stopColor="#bb702b" stopOpacity=".14" />
          <stop offset="1" stopColor="#bb702b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sy-visual-core">
          <stop offset="0" stopColor="#fff9e9" />
          <stop offset=".14" stopColor="#ffe1a8" />
          <stop offset=".35" stopColor="#f6a84d" stopOpacity=".95" />
          <stop offset=".7" stopColor="#d77d2b" stopOpacity=".22" />
          <stop offset="1" stopColor="#d77d2b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sy-visual-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffdca1" stopOpacity="0" />
          <stop offset=".48" stopColor="#ffdca1" stopOpacity=".42" />
          <stop offset="1" stopColor="#ffdca1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sy-cube-f-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffaf0" stopOpacity=".95" />
          <stop offset=".55" stopColor="#ffe0a0" stopOpacity=".85" />
          <stop offset="1" stopColor="#f5b45a" stopOpacity=".75" />
        </linearGradient>
        <linearGradient id="sy-cube-f-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3a947" stopOpacity=".82" />
          <stop offset="1" stopColor="#7a3f10" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id="sy-cube-f-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd488" stopOpacity=".88" />
          <stop offset="1" stopColor="#b8681f" stopOpacity=".72" />
        </linearGradient>
        <filter id="sy-visual-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="9" result="b" />
          <feGaussianBlur stdDeviation="3" in="SourceGraphic" result="c" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="c" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="sy-visual-soft" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <pattern id="sy-visual-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="#e8b76e" strokeOpacity=".13" strokeWidth=".6" />
        </pattern>
      </defs>
      <Defs id={id} />

      {/* Atmospheric field and distant technical rings */}
      <ellipse cx="410" cy="330" rx="350" ry="260" fill="url(#sy-visual-ambient)" filter="url(#sy-visual-soft)" />
      <g className="sy-rings" fill="none" stroke="#efb96d">
        <ellipse cx="405" cy="330" rx="350" ry="72" strokeOpacity=".62" strokeWidth="1.4" />
        <ellipse cx="405" cy="330" rx="300" ry="57" strokeOpacity=".3" />
        <ellipse cx="405" cy="480" rx="350" ry="48" strokeOpacity=".32" />
        <ellipse cx="405" cy="480" rx="285" ry="34" strokeOpacity=".2" />
        <path d="M80 330C135 160 260 80 405 80S675 160 730 330" strokeOpacity=".22" />
        <path d="M130 330C185 190 285 125 405 125S625 190 680 330" strokeOpacity=".16" />
      </g>

      {/* vertical data beam */}
      <rect x="382" y="25" width="36" height="500" fill="url(#sy-visual-beam)" className="sy-beam" />
      <path d="M400 10V520" stroke="#ffd99b" strokeOpacity=".38" strokeWidth="1" className="sy-beam-line" />

      {/* floor glow */}
      <ellipse cx="405" cy="490" rx="310" ry="72" fill="#e99b43" opacity=".15" filter="url(#sy-visual-soft)" />

      {/* central floating software layers */}
      <g className="sy-slabs" data-g="arch">
        <SlabLayer id={id} y={420} width={530} delay="0s" />
        <SlabLayer id={id} y={390} width={450} delay=".12s" />
        <SlabLayer id={id} y={360} width={360} delay=".24s" />
        <SlabLayer id={id} y={190} width={230} delay=".36s" />
        <SlabLayer id={id} y={158} width={190} delay=".48s" />
        <SlabLayer id={id} y={128} width={145} delay=".6s" />
      </g>

      {/* illuminated central intelligence core */}
      <g data-g="intel" className="sy-core">
        <circle cx="400" cy="295" r="235" fill="url(#sy-visual-core)" opacity=".55" filter="url(#sy-visual-soft)" />
        <circle cx="400" cy="295" r="165" fill="url(#sy-visual-core)" opacity="1" />
        <circle cx="400" cy="295" r="100" fill="url(#sy-visual-core)" opacity=".6" filter="url(#sy-visual-soft)" />
        <g className="sy-core-frame" filter="url(#sy-visual-glow)">
          {/* A true isometric glass cube: top, left and right faces are individually lit. */}
          {/* back faces seen through the glass give real depth */}
          <path d="M400 207L474 249L474 335L400 293L326 335L326 249Z" fill="#8a4a14" fillOpacity=".45" />
          <path d="M326 335L400 293L474 335M400 293V207" fill="none" stroke="#ffe4b2" strokeOpacity=".5" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* inner glowing cube */}
          <path d="M400 250L437 271L437 313L400 335L363 313L363 271Z" fill="#fff3d0" fillOpacity=".55" stroke="#fffaf0" strokeWidth="1.4" />
          <path d="M400 250V292M363 271L400 292L437 271M400 292V335" fill="none" stroke="#fff8e8" strokeOpacity=".9" strokeWidth="1.1" />
          {/* shaded front faces: top is lit, left mid, right in warm shade */}
          <path className="sy-cube-top" d="M400 207L474 249L400 292L326 249Z" fill="url(#sy-cube-f-top)" stroke="#fff6e0" strokeWidth="2" />
          <path className="sy-cube-left" d="M326 249L400 292V378L326 335Z" fill="url(#sy-cube-f-left)" stroke="#f7c77e" strokeWidth="1.8" />
          <path className="sy-cube-right" d="M474 249L400 292V378L474 335Z" fill="url(#sy-cube-f-right)" stroke="#ffe4b2" strokeWidth="1.8" />
          <path d="M400 207V292M326 249L400 292L474 249M400 292V378" fill="none" stroke="#fffaf0" strokeOpacity=".95" strokeWidth="1.8" />
          <path d="M340 257L400 292L460 257M340 326L400 361L460 326" fill="none" stroke="#ffe5b8" strokeOpacity=".4" strokeWidth="1" />
          {/* specular highlights */}
          <path d="M404 214L462 247L440 247L400 224Z" fill="#fff" fillOpacity=".5" />
          <path d="M331 256L331 300L338 304L338 260Z" fill="#fff" fillOpacity=".28" />
          {/* Internal circuit traces and luminous processor */}
          <g className="sy-cube-circuit" fill="none" stroke="#fff0cf" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
            <path d="M400 238V257M365 260L383 270M435 260L417 270M365 315L383 305M435 315L417 305M400 324V344" />
            <path d="M350 274L370 286V309L350 321M450 274L430 286V309L450 321" strokeOpacity=".8" />
            <path d="M375 281L400 266L425 281V310L400 325L375 310Z" stroke="#fff8e8" strokeWidth="1.5" />
            <path d="M385 287L400 278L415 287V304L400 313L385 304Z" stroke="#ffd18a" />
            <circle cx="400" cy="296" r="8" fill="#fff8e8" stroke="none" />
            <circle cx="400" cy="296" r="21" stroke="#fff0cf" strokeOpacity=".75" />
            <circle cx="400" cy="238" r="2.5" fill="#fff8e8" stroke="none" />
            <circle cx="350" cy="274" r="2.5" fill="#fff8e8" stroke="none" />
            <circle cx="450" cy="274" r="2.5" fill="#fff8e8" stroke="none" />
          </g>
          <path d="M400 207L474 249L474 335L400 378L326 335L326 249Z" fill="none" stroke="#fff0cf" strokeOpacity=".8" strokeWidth="1.7" />
        </g>
        <g className="sy-core-circuit" fill="none" stroke="#ffe2ac" strokeWidth="1.2" strokeOpacity=".8">
          <path d="M326 270H304V286H289M474 270H496V286H511M326 310H304V326H289M474 310H496V326H511" />
          <path d="M378 228V211H366V197M422 228V211H434V197M378 350V367H366V381M422 350V367H434V381" />
          <circle cx="289" cy="286" r="3" fill="#fff1d1" /><circle cx="511" cy="286" r="3" fill="#fff1d1" />
          <circle cx="289" cy="326" r="3" fill="#fff1d1" /><circle cx="511" cy="326" r="3" fill="#fff1d1" />
        </g>
      </g>

      {/* data paths connecting the four systems */}
      <g data-g="integ" className="sy-paths" fill="none" stroke="#f8c779" strokeLinecap="round">
        <path d="M400 292C320 245 260 208 190 185" />
        <path d="M400 292C480 245 540 208 610 185" />
        <path d="M400 302C315 330 250 342 178 355" />
        <path d="M400 302C485 330 550 342 622 355" />
        <path d="M190 185C120 220 115 285 178 355" strokeOpacity=".25" />
        <path d="M610 185C680 220 685 285 622 355" strokeOpacity=".25" />
        <g className="sy-connection-nodes" fill="#fff3d4" stroke="none">
          <circle cx="190" cy="185" r="4" /><circle cx="610" cy="185" r="4" />
          <circle cx="178" cy="355" r="4" /><circle cx="622" cy="355" r="4" />
          <circle cx="400" cy="292" r="5" />
        </g>
      </g>

      {/* glass software interfaces */}
      <g data-g="arch"><InterfacePanel id={id} x={72} y={130} w={142} h={118} kind="cloud" label="Cloud infrastructure" /></g>
      <g data-g="intel"><InterfacePanel id={id} x={586} y={115} w={142} h={124} kind="brain" label="AI intelligence" /></g>
      <g data-g="integ"><InterfacePanel id={id} x={56} y={298} w={132} h={108} kind="code" label="Software systems" /></g>
      <g data-g="evol"><InterfacePanel id={id} x={612} y={294} w={132} h={112} kind="chart" label="Data evolution" /></g>

      {/* light trails and floor reflections */}
      <g className="sy-light-trails" fill="none" stroke="#ffd38d" filter="url(#sy-visual-glow)">
        <path d="M54 455C185 420 270 455 400 460S615 420 748 455" strokeWidth="2.2" strokeOpacity=".88" />
        <path d="M112 485C220 450 300 475 400 480S580 450 690 485" strokeWidth="1.2" strokeOpacity=".52" />
        <path d="M400 360V510" strokeWidth="1.4" strokeOpacity=".58" />
      </g>
      <g className="sy-orbit-dots" fill="#fff3d4" filter="url(#sy-visual-glow)">
        <circle r="4" className="sy-orbit-dot sy-orbit-dot--one"><animateMotion dur="12s" repeatCount="indefinite" path="M54 330C170 250 280 250 400 330S630 410 748 330" /></circle>
        <circle r="3" className="sy-orbit-dot sy-orbit-dot--two"><animateMotion dur="16s" repeatCount="indefinite" path="M748 330C630 410 520 410 400 330S170 250 54 330" /></circle>
      </g>
    </svg>
  );
}

function ModuleGlow({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-module-glow`}>
        <stop offset="0" stopColor="#ffc46e" stopOpacity=".42" />
        <stop offset="1" stopColor="#ffc46e" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-module-blur`} x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  );
}

/** Four matching technology illustrations for the capability cards. */
export function ModuleArt({ kind }: { kind: ModuleKind }) {
  const rawId = useId();
  const id = `sy-module-${kind}-${rawId.replace(/:/g, "")}`;
  const stroke = "#f6c77e";

  return (
    <svg viewBox="0 0 150 112" className="sy-art" aria-hidden="true" focusable="false">
      <ModuleGlow id={id} />
      <ellipse cx="76" cy="88" rx="58" ry="16" fill={`url(#${id}-module-glow)`} />
      {kind === "arch" && (
        <g className="sy-module-arch" fill="none" stroke={stroke} strokeLinejoin="round">
          <path d="M25 38L75 16L126 38L75 60Z" fill="#f2b969" fillOpacity=".18" strokeWidth="1.5" />
          <path d="M25 38V48L75 70L126 48V38M36 54L75 72L115 54" strokeOpacity=".72" />
          <path d="M34 58L75 80L117 58L126 62L75 88L25 66Z" fill="#d99645" fillOpacity=".12" />
          <path d="M25 66V75L75 98L126 75V66" strokeOpacity=".8" />
          <path d="M75 16V27M64 31L75 36L86 31" stroke="#fff0cf" strokeWidth="1.4" />
          <path d="M45 38L75 51L105 38" strokeOpacity=".5" />
        </g>
      )}
      {kind === "intel" && (
        <g className="sy-module-network" fill="none" stroke={stroke} strokeWidth="1.15">
          <path d="M75 12L110 30L126 61L105 91L75 103L43 91L22 61L40 30Z" strokeOpacity=".6" />
          <path d="M75 12L75 56L110 30M75 56L126 61M75 56L105 91M75 56L75 103M75 56L43 91M75 56L22 61M75 56L40 30" strokeOpacity=".7" />
          <path d="M40 30L105 91M110 30L43 91M22 61L126 61" strokeOpacity=".3" />
          <g fill="#fff0cf" stroke="none" className="sy-nodes">
            {[[75,12],[110,30],[126,61],[105,91],[75,103],[43,91],[22,61],[40,30],[75,56]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r={i===8?5:3.1} />)}
          </g>
        </g>
      )}
      {kind === "integ" && (
        <g className="sy-module-integration" fill="none" stroke={stroke} strokeWidth="1.5">
          <path d="M75 56L34 25M75 56L116 25M75 56L34 88M75 56L116 88" strokeOpacity=".9" />
          <path d="M34 25L116 25L116 88L34 88Z" strokeOpacity=".2" strokeDasharray="3 5" />
          <circle cx="75" cy="56" r="15" fill="#f0b865" fillOpacity=".18" />
          <circle cx="75" cy="56" r="5" fill="#fff1d1" stroke="none" />
          {[[20,11],[102,11],[20,74],[102,74]].map(([x,y],i) => <g key={i}><rect x={x} y={y} width="28" height="28" rx="6" fill="#f0b865" fillOpacity=".12" /><rect x={x} y={y} width="28" height="28" rx="6" /></g>)}
          <circle cx="34" cy="25" r="3" fill="#fff1d1" stroke="none" /><circle cx="116" cy="25" r="3" fill="#fff1d1" stroke="none" />
          <circle cx="34" cy="88" r="3" fill="#fff1d1" stroke="none" /><circle cx="116" cy="88" r="3" fill="#fff1d1" stroke="none" />
        </g>
      )}
      {kind === "evol" && (
        <g className="sy-module-evolution" fill="none" stroke={stroke} strokeWidth="1.35">
          <ellipse cx="75" cy="57" rx="61" ry="24" strokeOpacity=".52" strokeDasharray="3 5" />
          <ellipse cx="75" cy="57" rx="47" ry="19" strokeOpacity=".75" />
          <ellipse cx="75" cy="57" rx="32" ry="13" strokeOpacity=".9" />
          <ellipse cx="75" cy="57" rx="16" ry="7" stroke="#fff0cf" strokeOpacity=".95" />
          <path d="M75 57L122 34M75 57L31 79" strokeOpacity=".55" />
          <circle cx="75" cy="57" r="5" fill="#fff0cf" />
          <circle cx="122" cy="34" r="3.5" fill="#fff0cf" />
          <circle cx="31" cy="79" r="2.8" fill="#fff0cf" />
          <path d="M75 17V7M75 107V97" strokeOpacity=".4" />
        </g>
      )}
    </svg>
  );
}
