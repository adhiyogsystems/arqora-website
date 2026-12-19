
/** One isometric slab: a top face and two sides. Used by the platform and the module pictures. */
function Slab({ x, y, w, t, fill = "url(#sy-slab)" }: { x: number; y: number; w: number; t: number; fill?: string }) {
  const h = w * 0.3;
  return (
    <g>
      <polygon points={`${x - w},${y} ${x},${y + h} ${x},${y + h + t} ${x - w},${y + t}`} fill="#d9a24a" fillOpacity=".1" stroke="#e6bd72" strokeOpacity=".5" strokeWidth="1" />
      <polygon points={`${x + w},${y} ${x},${y + h} ${x},${y + h + t} ${x + w},${y + t}`} fill="#d9a24a" fillOpacity=".05" stroke="#e6bd72" strokeOpacity=".4" strokeWidth="1" />
      <polygon points={`${x},${y - h} ${x + w},${y} ${x},${y + h} ${x - w},${y}`} fill={fill} stroke="#f6d28b" strokeOpacity=".75" strokeWidth="1.2" />
    </g>
  );
}

/** The central digital intelligence core: layered system panels, a glowing core, interface cards, data paths and orbits. */
export function SystemVisual() {
  return (
    <svg viewBox="0 0 800 580" className="sy-visual" role="img" aria-label="A glowing intelligence core inside layered software-system panels, surrounded by cloud, AI, code and analytics interfaces">
      <defs>
        <linearGradient id="sy-slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".34" /><stop offset="1" stopColor="#b9822f" stopOpacity=".08" /></linearGradient>
        <linearGradient id="sy-panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3ae" stopOpacity=".13" /><stop offset="1" stopColor="#ffe3ae" stopOpacity=".03" /></linearGradient>
        <linearGradient id="sy-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0" /><stop offset=".55" stopColor="#ffd9a0" stopOpacity=".5" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></linearGradient>
        <radialGradient id="sy-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffc46e" stopOpacity=".6" /><stop offset=".45" stopColor="#e0912f" stopOpacity=".2" /><stop offset="1" stopColor="#e0912f" stopOpacity="0" /></radialGradient>
        <radialGradient id="sy-floor" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#e0a14a" stopOpacity=".34" /><stop offset="1" stopColor="#e0a14a" stopOpacity="0" /></radialGradient>
        <linearGradient id="sy-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1cf" /><stop offset="1" stopColor="#f0b865" /></linearGradient>
        <linearGradient id="sy-left" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0b865" /><stop offset="1" stopColor="#9a5f18" /></linearGradient>
        <linearGradient id="sy-right" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9953a" /><stop offset="1" stopColor="#6e400d" /></linearGradient>
      </defs>

      {/* floor and orbital rings */}
      <ellipse cx="400" cy="478" rx="360" ry="70" fill="url(#sy-floor)" />
      <g data-g="evol" className="sy-rings" fill="none" stroke="#f0b865">
        <ellipse cx="400" cy="486" rx="372" ry="64" strokeOpacity=".45" />
        <ellipse cx="400" cy="486" rx="292" ry="46" strokeOpacity=".3" />
        <ellipse cx="400" cy="330" rx="340" ry="66" strokeOpacity=".55" />
        <ellipse cx="400" cy="300" rx="262" ry="46" strokeOpacity=".4" />
        <circle className="sy-dot" cx="0" cy="0" r="4.5" fill="#fff1cf" stroke="none" style={{ offsetPath: 'path("M60 330A340 66 0 1 1 740 330A340 66 0 1 1 60 330")' }} />
        <circle className={`sy-dot sy-dot2`} cx="0" cy="0" r="3.5" fill="#ffd9a0" stroke="none" style={{ offsetPath: 'path("M138 300A262 46 0 1 1 662 300A262 46 0 1 1 138 300")' }} />
      </g>

      <rect x="372" y="0" width="56" height="520" fill="url(#sy-beam)" className="sy-beam" />

      {/* layered system panels */}
      <g data-g="arch" className="sy-slabs">
        <g className="sy-s1"><Slab x={400} y={446} w={300} t={20} /></g>
        <g className="sy-s2"><Slab x={400} y={418} w={226} t={14} /></g>
        <g className="sy-s3"><Slab x={400} y={394} w={168} t={10} /></g>
        <g className="sy-s4"><Slab x={400} y={238} w={122} t={7} /></g>
        <g className="sy-s5"><Slab x={400} y={204} w={96} t={6} /></g>
        <g className="sy-s6"><Slab x={400} y={174} w={72} t={5} /></g>
      </g>

      {/* the core */}
      <g data-g="intel">
        <circle cx="400" cy="318" r="190" fill="url(#sy-glow)" className="sy-core" />
        <g className="sy-cube">
          <polygon points="354,320 400,343 400,405 354,382" fill="url(#sy-left)" />
          <polygon points="446,320 400,343 400,405 446,382" fill="url(#sy-right)" />
          <polygon points="400,297 446,320 400,343 354,320" fill="url(#sy-top)" />
          <g fill="none" stroke="#fff1cf" strokeOpacity=".65" strokeWidth="1.1" strokeLinecap="round">
            <path d="M366 338v32l22 12M366 354l14 8M434 338v32l-22 12M434 354l-14 8M390 358v20M410 358v20" />
            <path d="M400 306l22 11-22 11-22-11z" strokeOpacity=".5" />
          </g>
          <circle cx="400" cy="320" r="5" fill="#fffdf3" />
        </g>
      </g>

      {/* data paths */}
      <g data-g="integ" className="sy-paths" fill="none" stroke="#f6d28b" strokeLinecap="round">
        <path pathLength="1" d="M400 330C330 290 270 250 204 214" />
        <path pathLength="1" d="M400 330C470 280 530 200 588 160" />
        <path pathLength="1" d="M400 330C330 350 240 330 170 312" />
        <path pathLength="1" d="M400 330C480 350 550 330 612 306" />
        <g fill="#fff1cf" stroke="none"><circle cx="204" cy="214" r="3.2" /><circle cx="588" cy="160" r="3.2" /><circle cx="170" cy="312" r="3.2" /><circle cx="612" cy="306" r="3.2" /></g>
      </g>

      {/* interface cards */}
      <g className="sy-panel" style={{ "--i": 0 } as React.CSSProperties} data-g="arch">
        <g transform="translate(72 118) skewY(-4)">
          <rect width="132" height="98" rx="12" fill="url(#sy-panel)" stroke="#f0b865" strokeOpacity=".5" />
          <path d="M42 62h46a13 13 0 0 0 1-26 19 19 0 0 0-36-4 15 15 0 0 0-11 30z" fill="none" stroke="#ffe3ae" strokeWidth="2" strokeLinejoin="round" />
          <path d="M18 80h50M18 87h32" stroke="#f0b865" strokeOpacity=".4" strokeLinecap="round" />
        </g>
      </g>
      <g className="sy-panel" style={{ "--i": 1 } as React.CSSProperties} data-g="intel">
        <g transform="translate(594 92) skewY(4)">
          <rect width="132" height="104" rx="12" fill="url(#sy-panel)" stroke="#f0b865" strokeOpacity=".5" />
          <g fill="none" stroke="#ffe3ae" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M66 30c-5-6-17-4-19 5-8 1-11 11-5 17-3 7 3 14 10 13 3 6 11 7 14 1 3 6 11 5 14-1 7 1 13-6 10-13 6-6 3-16-5-17-2-9-14-11-19-5z" />
            <path d="M66 31v40M54 47h12M66 55h12" strokeWidth="1.5" />
          </g>
          <path d="M18 88h60M18 94h36" stroke="#f0b865" strokeOpacity=".4" strokeLinecap="round" />
        </g>
      </g>
      <g className="sy-panel" style={{ "--i": 2 } as React.CSSProperties} data-g="integ">
        <g transform="translate(46 262) skewY(-4)">
          <rect width="122" height="84" rx="12" fill="url(#sy-panel)" stroke="#f0b865" strokeOpacity=".5" />
          <path d="M40 28l-17 15 17 15M82 28l17 15-17 15M70 20l-17 46" fill="none" stroke="#ffe3ae" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <g className="sy-panel" style={{ "--i": 3 } as React.CSSProperties} data-g="evol">
        <g transform="translate(612 258) skewY(4)">
          <rect width="122" height="90" rx="12" fill="url(#sy-panel)" stroke="#f0b865" strokeOpacity=".5" />
          <g fill="#ffe3ae" fillOpacity=".85"><rect x="24" y="52" width="14" height="20" rx="2" /><rect x="46" y="42" width="14" height="30" rx="2" /><rect x="68" y="30" width="14" height="42" rx="2" /><rect x="90" y="18" width="14" height="54" rx="2" /></g>
          <path d="M18 76h88" stroke="#f0b865" strokeOpacity=".5" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

/** The four small module pictures. */
export function ModuleArt({ kind }: { kind: "arch" | "intel" | "integ" | "evol" }) {
  const g = { fill: "none", stroke: "#f0c070", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 120 100" className="sy-art" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`ma-${kind}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#ffc46e" stopOpacity=".4" /><stop offset="1" stopColor="#ffc46e" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="60" cy="50" r="46" fill={`url(#ma-${kind})`} />
      {kind === "arch" && (
        <g>
          <g className="sy-a1"><Slab x={60} y={22} w={34} t={6} /></g>
          <g className="sy-a2"><Slab x={60} y={44} w={42} t={6} /></g>
          <g className="sy-a3"><Slab x={60} y={66} w={50} t={6} /></g>
        </g>
      )}
      {kind === "intel" && (
        <g {...g} strokeWidth="1">
          <path d="M60 14 36 26M60 14l24 12M36 26 22 46M36 26l24 18M84 26 60 44M84 26l14 20M22 46l14 20M60 44 36 66M60 44l24 22M98 46 84 66M36 66l24 18M84 66 60 84M60 44v40M22 46l38-2M98 46 60 44" strokeOpacity=".7" />
          <g fill="#ffe3ae" stroke="none" className="sy-nodes">
            {[[60, 14], [36, 26], [84, 26], [22, 46], [98, 46], [36, 66], [84, 66], [60, 84]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" />)}
            <circle cx="60" cy="44" r="5" fill="#fff6e0" />
          </g>
        </g>
      )}
      {kind === "integ" && (
        <g {...g} strokeWidth="1.4">
          <path d="M34 28 52 44M86 28 68 44M34 74 52 56M86 74 68 56" strokeOpacity=".7" className="sy-flow" strokeDasharray="3 4" />
          <circle cx="60" cy="50" r="9" fill="#ffe3ae" fillOpacity=".15" />
          <circle cx="60" cy="50" r="3" fill="#fff6e0" stroke="none" />
          {[[16, 14], [88, 14], [16, 62], [88, 62]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="18" height="18" rx="5" fill="#ffe3ae" fillOpacity=".1" />)}
        </g>
      )}
      {kind === "evol" && (
        <g {...g} strokeWidth="1.2">
          <ellipse cx="60" cy="52" rx="50" ry="20" strokeDasharray="2 5" strokeOpacity=".7" className="sy-spin" />
          <ellipse cx="60" cy="52" rx="36" ry="14" strokeOpacity=".8" />
          <ellipse cx="60" cy="52" rx="22" ry="8" />
          <circle cx="60" cy="52" r="6" fill="#ffe3ae" stroke="none" />
          <g fill="#fff1cf" stroke="none"><circle cx="96" cy="52" r="3" /><circle cx="38" cy="60" r="2.4" /><circle cx="110" cy="52" r="2" /></g>
        </g>
      )}
    </svg>
  );
}
