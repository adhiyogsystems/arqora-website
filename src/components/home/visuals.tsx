import { Activity, BedDouble, Bot, CalendarCheck, Cloud, Code2, Compass, Globe2, HeartPulse, MapPin, Pill, ReceiptText, RefreshCw, Smartphone, Users, Wifi, WifiOff } from "lucide-react";

import { Logo } from "@/components/Logo";

export type HospitalMockText = {
  title: string;
  patients: string;
  beds: string;
  revenue: string;
  queue: string;
  online: string;
  offline: string;
  syncing: string;
  rows: string[][];
  week: string;
};

/**
 * An animated mock of the hospital management dashboard. Pure markup and CSS:
 * the queue lights up row by row, bars grow in, and the sync strip shows
 * data moving between the offline clinic server and the cloud.
 */
export function HospitalMock({ t }: { t: HospitalMockText }) {
  const bars = [42, 58, 51, 74, 66, 90, 100];
  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0f1330] text-white shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-full bg-white/10 px-3 py-0.5 text-[11px] text-mute">{t.title}</span>
      </div>

      <div className="grid grid-cols-[3.2rem_1fr] sm:grid-cols-[3.8rem_1fr]">
        <div className="flex flex-col items-center gap-4 border-r border-white/10 py-5 text-mute">
          <Logo size={26} />
          {[HeartPulse, CalendarCheck, BedDouble, Pill, ReceiptText].map((Icon, i) => (
            <span key={i} className={`flex h-9 w-9 items-center justify-center rounded-xl ${i === 0 ? "bg-white/10 text-white" : ""}`}>
              <Icon size={17} />
            </span>
          ))}
        </div>

        <div className="space-y-3 p-3 sm:p-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              [t.patients, "248", Users, "text-iris"],
              [t.beds, "86%", BedDouble, "text-[#7ee0a3]"],
              [t.revenue, "₹4.2L", ReceiptText, "text-saffron"],
            ].map(([label, value, Icon, tone]) => {
              const I = Icon as typeof Users;
              return (
                <div key={label as string} className="rounded-2xl bg-white/[0.05] p-2.5 sm:p-3.5">
                  <I size={15} className={tone as string} />
                  <p className="mt-2 font-display text-lg font-semibold sm:text-2xl">{value as string}</p>
                  <p className="text-[10px] text-mute sm:text-xs">{label as string}</p>
                </div>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-[1.1fr_1fr]">
            <div className="rounded-2xl bg-white/[0.05] p-3 sm:p-4">
              <p className="text-xs font-semibold text-mute">{t.queue}</p>
              <ul className="mt-2 space-y-1">
                {t.rows.map(([name, dept, token], i) => (
                  <li key={name} style={{ "--q": i } as React.CSSProperties} className="queue-row flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs sm:text-[13px]">
                    <span className="flex items-center gap-2.5 truncate">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-iris/25 text-[10px] font-semibold">{name[0]}</span>
                      <span className="truncate font-medium">{name}</span>
                    </span>
                    <span className="shrink-0 text-mute">{dept}</span>
                    <span className="shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">{token}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="rounded-2xl bg-white/[0.05] p-3 sm:p-4">
              <p className="text-xs font-semibold text-mute">{t.week}</p>
              <div className="mt-3 flex h-24 items-end gap-1.5 sm:h-28">
                {bars.map((v, i) => (
                  <span
                    key={i}
                    style={{ height: `${v}%`, "--b": i } as React.CSSProperties}
                    className="grow-bar flex-1 rounded-t-md bg-gradient-to-t from-brand to-iris"
                  />
                ))}
              </div>
              <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="mt-2 h-5 w-full" aria-hidden="true">
                <path pathLength="1" className="draw" d="M0 16 C 15 14, 20 6, 35 9 S 60 14, 72 6 S 90 2, 100 3" fill="none" stroke="#f0a04b" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Offline / online sync strip */}
          <div className="flex items-center gap-2 rounded-2xl bg-white/[0.05] px-3 py-3 text-[11px] sm:gap-3 sm:text-xs">
            <span className="flex shrink-0 items-center gap-1.5 font-semibold text-saffron">
              <WifiOff size={14} /> {t.offline}
            </span>
            <span className="relative h-5 flex-1 overflow-hidden" aria-hidden="true">
              <span className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
              {[0, 1, 2].map((p) => (
                <span key={p} style={{ "--p": p, "--dist": "9rem" } as React.CSSProperties} className="packet absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-iris" />
              ))}
            </span>
            <span className="flex shrink-0 items-center gap-1.5 font-semibold text-[#7ee0a3]">
              <Wifi size={14} /> {t.online}
            </span>
            <span className="hidden shrink-0 items-center gap-1 text-mute sm:flex">
              <RefreshCw size={12} className="spin-slow" /> {t.syncing}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Orbit diagram for the hero: Arqora in the middle, the four things we do
 * circling it. Rings turn slowly; icons counter-rotate so they stay upright.
 */
export function OrbitDiagram({ labels }: { labels: { build: string; ai: string; grow: string; advise: string } }) {
  const ring1 = [
    { Icon: Code2, label: labels.build, angle: 0, tone: "bg-iris/20 text-iris" },
    { Icon: Bot, label: labels.ai, angle: 120, tone: "bg-[#c9a7ff]/20 text-[#d9bfff]" },
    { Icon: MapPin, label: labels.grow, angle: 240, tone: "bg-saffron/20 text-saffron" },
  ];
  const ring2 = [
    { Icon: Smartphone, angle: 30 },
    { Icon: Globe2, angle: 150 },
    { Icon: Cloud, angle: 270 },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] [container-type:inline-size]" aria-hidden="true">
      <div className="absolute inset-[6%] rounded-full border border-white/10" />
      <div className="absolute inset-[24%] rounded-full border border-white/10" />
      <div className="absolute inset-[40%] rounded-full bg-[radial-gradient(circle,rgba(140,155,255,0.35),transparent_70%)] blur-xl" />

      <div className="orbit-b absolute inset-[6%]">
        {ring2.map(({ Icon, angle }) => (
          <span key={angle} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transform: `rotate(${angle}deg) translateY(-44cqw)` }}>
            <span className="absolute -left-5 -top-5 h-10 w-10" style={{ transform: `rotate(${-angle}deg)` }}>
              <span className="orbit-b-rev flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-white/80 backdrop-blur">
                <Icon size={17} />
              </span>
            </span>
          </span>
        ))}
      </div>

      <div className="orbit-a absolute inset-[24%]">
        {ring1.map(({ Icon, label, angle, tone }) => (
          <span key={angle} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transform: `rotate(${angle}deg) translateY(-26cqw)` }}>
            <span className="absolute -left-7 -top-7 h-14 w-14" style={{ transform: `rotate(${-angle}deg)` }}>
              <span className="orbit-a-rev flex flex-col items-center">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 backdrop-blur ${tone}`}>
                  <Icon size={24} />
                </span>
                <span className="mt-1.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">{label}</span>
              </span>
            </span>
          </span>
        ))}
      </div>

      <div className="absolute inset-[38%] flex items-center justify-center rounded-full border border-white/20 bg-night/70 shadow-[0_0_80px_rgba(140,155,255,0.45)] backdrop-blur">
        <Logo size={56} />
      </div>
      <span className="absolute left-[8%] top-[18%] flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-xl">
        <Compass size={13} /> {labels.advise}
      </span>
      <span className="absolute bottom-[14%] right-[4%] flex items-center gap-1.5 rounded-full bg-saffron px-3 py-1.5 text-xs font-semibold text-night shadow-xl">
        <Activity size={13} /> 24/7
      </span>
    </div>
  );
}
