import { ChartColumnIncreasing, Radio, Sparkles, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * The curve passes exactly through each pedestal point (segment endpoints, with level tangents there),
 * so pedestals can be placed in HTML: x scales with width (viewBox 1440 wide, preserveAspectRatio none),
 * y is fixed because the SVG is always 220px tall. Pedestals sit on the right so they never collide
 * with the hero copy; the tube itself runs the full width.
 */
const PATH =
  "M -20 130 C 240 130, 480 165, 700 165 C 800 165, 840 115, 940 115 C 1040 115, 1080 160, 1180 160 C 1280 160, 1320 120, 1460 120";

const pedestals = [
  { x: 700, y: 165, Icon: Sparkles, from: "from-violet", to: "to-brand-400", delay: "0s" },
  { x: 940, y: 115, Icon: Radio, from: "from-green", to: "to-emerald-400", delay: "-1.6s" },
  { x: 1180, y: 160, Icon: ChartColumnIncreasing, from: "from-brand-400", to: "to-blue", delay: "-3.1s" },
  { x: 1365, y: 128, Icon: Trophy, from: "from-gold", to: "to-orange", delay: "-4.4s" },
];

/**
 * Decorative glowing "flow track" for the bottom of the hero: a glassy tube with light pulses
 * travelling along it and four floating glass pedestals (AI, Live, Reports, Gamification).
 */
export function HeroFlowTrack({ className }) {
  return (
    <div aria-hidden className={cn("pointer-events-none relative h-[220px] w-full", className)}>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1440 220" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="track-core" x1="0" x2="1">
            <stop offset="0" stopColor="#6366F1" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#A855F7" stopOpacity="0.45" />
            <stop offset="1" stopColor="#6366F1" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="track-pulse" x1="0" x2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#E0E7FF" stopOpacity="1" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* soft outer glow */}
        <path d={PATH} stroke="#6366F1" strokeOpacity="0.12" strokeWidth="44" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {/* glass tube */}
        <path d={PATH} stroke="url(#track-core)" strokeWidth="20" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {/* specular highlight */}
        <path d={PATH} stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" transform="translate(0 -6)" vectorEffect="non-scaling-stroke" />
        {/* travelling light pulses */}
        <path
          d={PATH}
          pathLength="1000"
          stroke="#C7D2FE"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="70 930"
          vectorEffect="non-scaling-stroke"
          className="animate-[flow-dash_5.5s_linear_infinite] [filter:drop-shadow(0_0_6px_#818CF8)]"
        />
        <path
          d={PATH}
          pathLength="1000"
          stroke="#F5D0FE"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="40 960"
          vectorEffect="non-scaling-stroke"
          className="animate-[flow-dash_8s_linear_infinite] [animation-delay:-3s] [filter:drop-shadow(0_0_6px_#C084FC)]"
        />
      </svg>

      {pedestals.map(({ x, y, Icon, from, to, delay }) => (
        <div key={x} className="absolute" style={{ left: `${(x / 1440) * 100}%`, top: `${y}px` }}>
          {/* glow pooled on the tube */}
          <span className="absolute left-1/2 top-0 h-6 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400/40 blur-xl" />
          <div className="-translate-x-1/2 -translate-y-[88%]">
            <div className="animate-float" style={{ animationDelay: delay }}>
              <div className="glass relative flex size-[68px] items-center justify-center rounded-[20px] shadow-glow">
                <span className={cn("inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lift", from, to)}>
                  <Icon className="size-5" />
                </span>
                <span className="absolute inset-x-3 top-1 h-px bg-white/80" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
