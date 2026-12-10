import { useId } from "react";

export type Mood = "idle" | "happy" | "sad";

const LABEL: Record<Mood, string> = {
  idle: "Popper the popcorn bucket, waiting for your answer",
  happy: "Popper cheering",
  sad: "Popper looking sad",
};

const INK = "#2a0a10";
const RED = "#c41e3a";
const CREAM = "#fff6e3";
const CORN = "#fff3c4";

/** Popper, the game's original popcorn-bucket mascot. Its face and arms follow the mood. */
export default function Mascot({ mood = "idle", size = 120 }: { mood?: Mood; size?: number }) {
  const clip = useId();
  return (
    <svg
      className={`mascot mascot-${mood}`}
      viewBox="0 0 120 140"
      width={size}
      height={(size * 140) / 120}
      role="img"
      aria-label={LABEL[mood]}
    >
      <defs>
        <clipPath id={clip}>
          <path d="M22 52 L98 52 L88 132 Q60 138 32 132 Z" />
        </clipPath>
      </defs>

      {/* arms, behind the bucket */}
      <g stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none">
        {mood === "happy" && <path d="M28 78 L10 56 M92 78 L110 56" />}
        {mood === "idle" && <path d="M28 82 L14 98 M92 82 L106 98" />}
        {mood === "sad" && <path d="M30 86 L22 108 M90 86 L98 108" />}
      </g>
      <g fill={CORN} stroke={INK} strokeWidth="2.5">
        {mood === "happy" && <><circle cx="9" cy="54" r="5" /><circle cx="111" cy="54" r="5" /></>}
        {mood === "idle" && <><circle cx="13" cy="100" r="5" /><circle cx="107" cy="100" r="5" /></>}
        {mood === "sad" && <><circle cx="21" cy="110" r="5" /><circle cx="99" cy="110" r="5" /></>}
      </g>

      {/* popcorn heap */}
      <g fill={CORN} stroke={INK} strokeWidth="2.5">
        <circle cx="30" cy="46" r="11" />
        <circle cx="90" cy="46" r="11" />
        <circle cx="46" cy="36" r="13" />
        <circle cx="74" cy="36" r="13" />
        <circle cx="60" cy="26" r="14" />
        <circle cx="60" cy="48" r="12" />
      </g>

      {/* striped bucket */}
      <path d="M22 52 L98 52 L88 132 Q60 138 32 132 Z" fill={CREAM} />
      <g clipPath={`url(#${clip})`} fill={RED}>
        <rect x="18" y="50" width="13" height="90" />
        <rect x="44" y="50" width="13" height="90" />
        <rect x="70" y="50" width="13" height="90" />
        <rect x="96" y="50" width="13" height="90" />
      </g>
      <path d="M22 52 L98 52 L88 132 Q60 138 32 132 Z" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="18" y="48" width="84" height="10" rx="5" fill={CREAM} stroke={INK} strokeWidth="3" />

      {/* face plate */}
      <ellipse cx="60" cy="95" rx="25" ry="22" fill={CREAM} stroke={INK} strokeWidth="2.5" />
      <g fill={INK} stroke={INK} strokeWidth="3" strokeLinecap="round">
        {mood === "happy" ? (
          <path d="M46 92 q5 -7 10 0 M64 92 q5 -7 10 0" fill="none" />
        ) : (
          <>
            <circle cx="51" cy="90" r="3.5" stroke="none" />
            <circle cx="69" cy="90" r="3.5" stroke="none" />
          </>
        )}
        {mood === "sad" && <path d="M45 83 l10 3 M75 83 l-10 3" fill="none" strokeWidth="2.5" />}
        {mood === "idle" && <path d="M52 102 q8 6 16 0" fill="none" />}
        {mood === "happy" && <path d="M49 99 q11 15 22 0 z" strokeLinejoin="round" />}
        {mood === "sad" && <path d="M52 106 q8 -6 16 0" fill="none" />}
      </g>
      {mood === "sad" && <path d="M72 96 q-3 6 0 8 q3 -2 0 -8 z" fill="#7cc8f5" stroke={INK} strokeWidth="1.5" />}
      <g fill="#f4a3a3" opacity=".7">
        <ellipse cx="44" cy="99" rx="4" ry="2.5" />
        <ellipse cx="76" cy="99" rx="4" ry="2.5" />
      </g>
    </svg>
  );
}
