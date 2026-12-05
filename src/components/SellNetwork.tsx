import Image from "next/image";
import { Bike, Car, Check, IndianRupee, KeyRound, type LucideIcon } from "lucide-react";

/* Illustration for the "Sell your vehicle" section: Motoryn in the middle, connecting
   buyers and sellers around it. Positions are % of a square box, so it scales cleanly. */

type Person = {
  x: number;
  y: number;
  bg: string;
  skin: string;
  hair: string;
  shirt: string;
  bubble: string;
  bubbleAt: "tl" | "tr" | "bl" | "br";
  delay: number;
};

const PEOPLE: Person[] = [
  { x: 22, y: 28, bg: "#2a1215", skin: "#f1c7a3", hair: "#3b2416", shirt: "#e31b23", bubble: "What's my car worth?", bubbleAt: "tl", delay: 0 },
  { x: 78, y: 30, bg: "#151a24", skin: "#e0a878", hair: "#141414", shirt: "#f5f5f5", bubble: "Is it inspected?", bubbleAt: "tr", delay: 800 },
  { x: 24, y: 73, bg: "#1d1d1d", skin: "#c68a5e", hair: "#1f140d", shirt: "#3a3a3a", bubble: "Want to sell my bike", bubbleAt: "bl", delay: 1600 },
  { x: 77, y: 71, bg: "#2a1215", skin: "#a86d45", hair: "#0d0d0d", shirt: "#b3141b", bubble: "Can I book a test ride?", bubbleAt: "br", delay: 2400 },
];

const ORBIT: { x: number; y: number; Icon: LucideIcon; label: string }[] = [
  { x: 50, y: 5, Icon: Car, label: "Cars" },
  { x: 95, y: 50, Icon: IndianRupee, label: "Fair price" },
  { x: 50, y: 95, Icon: Bike, label: "Bikes" },
  { x: 5, y: 50, Icon: KeyRound, label: "Handover" },
];

const BUBBLE_POS: Record<Person["bubbleAt"], string> = {
  tl: "bottom-full right-1/2 mb-3",
  tr: "bottom-full left-1/2 mb-3",
  bl: "top-full right-1/2 mt-3",
  br: "top-full left-1/2 mt-3",
};

export default function SellNetwork() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px] select-none" aria-hidden>
      {/* Rings */}
      <div className="absolute inset-[5%] rounded-full border border-brand/20 bg-brand/[0.03]" />
      <div className="absolute inset-[18%] rounded-full border border-brand/25 bg-brand/[0.05]" />
      <div className="animate-ring-pulse absolute inset-[31%] rounded-full border border-brand/40 bg-brand/10" />

      {/* Dashed links, flowing toward the centre */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        {PEOPLE.map((p) => (
          <line
            key={p.bubble}
            x1={p.x}
            y1={p.y}
            x2={50}
            y2={50}
            stroke="#e31b23"
            strokeWidth={0.45}
            strokeDasharray="1.4 1.4"
            strokeLinecap="round"
            className="animate-dash-flow"
          />
        ))}
      </svg>

      {/* Outer orbit icons */}
      {ORBIT.map(({ x, y, Icon, label }) => (
        <div
          key={label}
          className="absolute flex h-[9%] w-[9%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-surface-2 text-white/45"
          style={{ left: `${x}%`, top: `${y}%` }}
          title={label}
        >
          <Icon className="h-1/2 w-1/2" />
        </div>
      ))}

      {/* Centre: Motoryn */}
      <div className="absolute left-1/2 top-1/2 flex h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brand bg-black shadow-[0_0_60px_-5px_rgba(227,27,35,0.65)]">
        <Image
          src="/motoryn-logo-transparent.png"
          alt=""
          width={810}
          height={262}
          className="w-[78%] h-auto"
        />
      </div>

      {/* People + speech bubbles */}
      {PEOPLE.map((p) => (
        <div
          key={p.bubble}
          className="absolute h-[15%] w-[15%] -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <div className="animate-float-y relative h-full w-full" style={{ "--d": `${p.delay}ms` } as React.CSSProperties}>
            <div
              className="h-full w-full overflow-hidden rounded-full border-2 border-brand shadow-lg shadow-black/60"
              style={{ background: p.bg }}
            >
              <Avatar skin={p.skin} hair={p.hair} shirt={p.shirt} />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-[34%] w-[34%] items-center justify-center rounded-full border-2 border-black bg-brand">
              <Check className="h-3/5 w-3/5 text-white" strokeWidth={3.5} />
            </span>

            <span
              className={`absolute whitespace-nowrap border-l-2 border-brand px-2.5 py-1 text-[10px] font-bold text-white sm:px-3 sm:text-xs ${BUBBLE_POS[p.bubbleAt]}`}
            >
              {p.bubble}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Simple head-and-shoulders figure. */
function Avatar({ skin, hair, shirt }: { skin: string; hair: string; shirt: string }) {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full">
      <path d="M8 66c0-13 10.5-21 24-21s24 8 24 21z" fill={shirt} />
      <rect x="28" y="36" width="8" height="9" rx="3" fill={skin} />
      <circle cx="32" cy="28" r="11.5" fill={skin} />
      <path d="M20.5 28c-.6-9 4.6-15 11.5-15s12.1 6 11.5 15c-1.8-4.6-6-7.2-11.5-7.2S22.3 23.4 20.5 28z" fill={hair} />
    </svg>
  );
}
