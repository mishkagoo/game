import { useEffect, useRef, useState } from 'react';
import { BarnabyCharacter } from './BarnabyCharacter';
import { TRACK_MAX, WIN_POSITION_THRESHOLD } from '../game/engine';
import type { BarnabyEmotion } from '../game/types';

interface PanoramicTrackProps {
  position: number; // 0..10
  emotion: BarnabyEmotion;
  speech: string;
  lastAnswerCorrect: boolean | null;
}

const EMOTION_LABELS: Record<BarnabyEmotion, string> = {
  calm: 'Calm',
  excited: 'Excited',
  happy: 'Happy',
  nervous: 'Nervous',
  panicking: 'Panicking!',
  triumphant: 'Pardoned!',
};

export function PanoramicTrack({
  position,
  emotion,
  speech,
  lastAnswerCorrect,
}: PanoramicTrackProps) {
  const pct = Math.max(0, Math.min(100, (position / TRACK_MAX) * 100));
  const safeLinePct = (WIN_POSITION_THRESHOLD / TRACK_MAX) * 100;
  const inDanger = position <= 3;
  const pastPardonLine = position >= WIN_POSITION_THRESHOLD;

  const prevPosRef = useRef(position);
  const [stepBurst, setStepBurst] = useState<{
    key: number;
    delta: number;
  } | null>(null);

  useEffect(() => {
    const delta = position - prevPosRef.current;
    prevPosRef.current = position;
    if (delta !== 0) {
      setStepBurst({ key: Date.now(), delta });
      const timer = window.setTimeout(() => setStepBurst(null), 1250);
      return () => window.clearTimeout(timer);
    }
  }, [position]);

  return (
    <section
      aria-label="Barnaby's escape progress from kitchen oven to White House"
      className="relative w-full rounded-2xl bg-[#FFFDF8] border border-[#142136]/12 shadow-sm px-4 py-2.5 sm:px-5"
    >
      {/* Top status strip: clean unboxed typography */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs sm:text-sm font-medium text-[#475569]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#142136]">Escape Road</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums font-mono text-[#142136]">
            Step {position} / {TRACK_MAX}
          </span>
          <span aria-hidden="true">·</span>
          <span
            className={
              emotion === 'panicking'
                ? 'text-[#C23B22] font-bold'
                : emotion === 'triumphant' || emotion === 'happy'
                  ? 'text-[#2D6A4F] font-bold'
                  : 'text-[#475569]'
            }
          >
            Barnaby: {EMOTION_LABELS[emotion]}
          </span>
        </div>

        {/* Speech Bubble from Barnaby */}
        <div
          key={speech}
          className={`animate-pop-in max-w-2xl text-xs sm:text-sm font-semibold px-3 py-1 rounded-xl border transition-colors ${
            lastAnswerCorrect === true
              ? 'bg-[#EAF6EE] border-[#2D6A4F]/35 text-[#1B4332]'
              : lastAnswerCorrect === false
                ? 'bg-[#FDF0ED] border-[#C23B22]/35 text-[#8F2614]'
                : 'bg-[#F6F1E7] border-[#142136]/12 text-[#142136]'
          }`}
        >
          “{speech}”
        </div>
      </div>

      {/* Panoramic Highway Canvas */}
      <div className="relative h-20 sm:h-24 w-full rounded-xl overflow-hidden bg-gradient-to-r from-[#FCE6DC] via-[#F6F1E7] to-[#E3EFFA] border border-[#142136]/10">
        {/* Ambient living sky: drifting clouds, autumn hills & tumbling leaves */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 1000 120"
          aria-hidden="true"
        >
          {/* Drifting clouds */}
          <g className="animate-cloud-drift" opacity="0.65">
            <ellipse cx="260" cy="24" rx="34" ry="11" fill="#FFFFFF" />
            <ellipse cx="282" cy="26" rx="22" ry="9" fill="#FFFFFF" />
            <ellipse cx="690" cy="22" rx="40" ry="12" fill="#FFFFFF" />
            <ellipse cx="718" cy="25" rx="24" ry="9" fill="#FFFFFF" />
          </g>

          {/* Drifting autumn leaves */}
          <g>
            <path
              d="M320 6 L325 14 L318 19 L313 13 Z"
              fill="#D98A1F"
              className="animate-leaf-drift"
              style={{ animationDelay: '0s', animationDuration: '7.5s' }}
            />
            <path
              d="M540 2 L546 10 L539 15 L534 9 Z"
              fill="#C23B22"
              className="animate-leaf-drift"
              style={{ animationDelay: '2.6s', animationDuration: '8.2s' }}
            />
            <path
              d="M760 8 L765 15 L759 20 L754 14 Z"
              fill="#E09F3E"
              className="animate-leaf-drift"
              style={{ animationDelay: '4.4s', animationDuration: '7.1s' }}
            />
          </g>

          {/* Distant rolling autumn hills */}
          <path
            d="M0 95 Q160 55 340 85 T720 78 T1000 90 L1000 120 L0 120 Z"
            fill="#E7DBC7"
            fillOpacity="0.65"
          />
          <path
            d="M0 102 Q240 82 520 96 T1000 94 L1000 120 L0 120 Z"
            fill="#D4C2A6"
            fillOpacity="0.7"
          />
          {/* Cobblestone road strip */}
          <rect x="84" y="88" width="832" height="18" rx="9" fill="#5D5144" />
          <line
            x1="98"
            y1="97"
            x2="902"
            y2="97"
            stroke="#F6F1E7"
            strokeWidth="2.5"
            strokeDasharray="14 14"
            strokeOpacity="0.7"
          />
        </svg>

        {/* Shared Rail Container: Pardon Line + Golden Progress Beam + Milestones + Moving Barnaby */}
        <div className="absolute inset-y-0 left-[11%] right-[12%] pointer-events-none">
          {/* Glowing Golden Road Progress Fill */}
          <div
            className="absolute bottom-[13px] left-0 right-0 h-1.5 rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <div
              className={`h-full w-full origin-left transition-transform duration-700 ease-out ${
                pastPardonLine ? 'bg-[#2D6A4F]' : 'bg-[#D98A1F]'
              }`}
              style={{ transform: `scaleX(${pct / 100})` }}
            />
          </div>

          {/* Safe Pardon Line Marker (step 6) */}
          <div
            className="absolute top-1.5 bottom-1.5 -translate-x-1/2 flex flex-col items-center"
            style={{ left: `${safeLinePct}%` }}
            aria-hidden="true"
          >
            <div
              className={`text-[10px] font-bold tracking-tight px-1.5 py-0.5 rounded border whitespace-nowrap transition-colors ${
                pastPardonLine
                  ? 'text-[#FFFDF8] bg-[#2D6A4F] border-[#1B4332] shadow-xs'
                  : 'text-[#2D6A4F] bg-[#FFFDF8]/95 border-[#2D6A4F]/30'
              }`}
            >
              Pardon Line
            </div>
            <div
              className={`flex-1 border-l-2 border-dashed ${
                pastPardonLine ? 'border-[#2D6A4F]' : 'border-[#2D6A4F]/45'
              }`}
            />
          </div>

          {/* Road Milestone Dots */}
          <div
            className="absolute bottom-2.5 inset-x-0 flex items-center justify-between"
            aria-hidden="true"
          >
            {Array.from({ length: TRACK_MAX + 1 }).map((_, step) => {
              const passed = step <= position;
              const isCurrent = step === position;
              return (
                <div
                  key={step}
                  className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                    isCurrent
                      ? 'scale-125 bg-[#F2B840] border-[#142136] shadow-xs'
                      : passed
                        ? 'bg-[#D98A1F] border-[#142136]'
                        : 'bg-[#FFFDF8] border-[#142136]/40'
                  }`}
                />
              );
            })}
          </div>

          {/* Moving Barnaby Character aligned strictly to step % on the rail with springy leap */}
          <div
            className="absolute bottom-1.5 left-0 w-full z-20 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              transform: `translateX(${pct}%)`,
            }}
          >
            {/* Floating +1 / -1 step pop callout */}
            {stepBurst && (
              <div
                key={stepBurst.key}
                className={`animate-float-badge absolute -top-3 left-0 px-2 py-0.5 rounded-md font-mono text-[11px] font-extrabold whitespace-nowrap shadow-xs ${
                  stepBurst.delta > 0
                    ? 'bg-[#2D6A4F] text-[#FFFDF8]'
                    : 'bg-[#C23B22] text-[#FFFDF8]'
                }`}
              >
                {stepBurst.delta > 0 ? `+${stepBurst.delta} Step!` : `${stepBurst.delta} Step!`}
              </div>
            )}

            <div className="-translate-x-1/2 w-fit">
              <div
                key={stepBurst?.key ?? 'idle'}
                className={
                  stepBurst
                    ? stepBurst.delta > 0
                      ? 'animate-step-hop'
                      : 'animate-step-slip'
                    : ''
                }
              >
                <BarnabyCharacter emotion={emotion} size={70} />
              </div>
            </div>
          </div>
        </div>

        {/* Left Landmark: Glowing Kitchen Oven with live flickering flames */}
        <div
          className="absolute left-2 sm:left-3 bottom-1.5 z-10 flex flex-col items-center"
          title="Kitchen Oven (Danger!)"
        >
          <svg width="56" height="62" viewBox="0 0 72 80" fill="none" aria-hidden="true">
            {/* Pulsing heat aura when Barnaby is near the oven */}
            {inDanger && (
              <circle
                cx="36"
                cy="54"
                r="26"
                fill="#E85D2A"
                fillOpacity="0.22"
                className="animate-pulse-ring"
                style={{ transformOrigin: '36px 54px' }}
              />
            )}
            {/* Staggered rising heat waves */}
            <path
              d="M22 14 Q18 8 22 2"
              stroke="#D9532F"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-heat-rise"
              style={{ animationDelay: '0s' }}
            />
            <path
              d="M36 12 Q32 6 36 0"
              stroke="#D9532F"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-heat-rise"
              style={{ animationDelay: '0.45s' }}
            />
            <path
              d="M50 14 Q46 8 50 2"
              stroke="#D9532F"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-heat-rise"
              style={{ animationDelay: '0.9s' }}
            />
            <rect x="8" y="18" width="56" height="58" rx="6" fill="#3B4252" stroke="#142136" strokeWidth="3" />
            <rect x="8" y="18" width="56" height="14" rx="4" fill="#2A303D" stroke="#142136" strokeWidth="2.5" />
            <circle cx="20" cy="25" r="3" fill="#E5E9F0" />
            <circle cx="31" cy="25" r="3" fill="#E5E9F0" />
            <circle cx="52" cy="25" r="3.5" fill="#C23B22" />
            <rect x="18" y="36" width="36" height="4" rx="2" fill="#D8DEE9" stroke="#142136" strokeWidth="1.8" />
            <rect
              x="16"
              y="44"
              width="40"
              height="24"
              rx="4"
              fill={inDanger ? '#E85D2A' : '#B84B28'}
              stroke="#142136"
              strokeWidth="2.4"
            />
            {/* Flickering oven flame */}
            <path
              d="M22 64 Q28 49 34 64 Q40 46 48 64 Z"
              fill="#F8C652"
              className="animate-flame-flicker"
              style={{ transformOrigin: '35px 64px' }}
            />
          </svg>
          <span className="text-[10px] font-bold text-[#8F2614] leading-none -mt-0.5">OVEN</span>
        </div>

        {/* Right Landmark: The White House with gently fluttering flag */}
        <div
          className="absolute right-2 sm:right-3 bottom-1.5 z-10 flex flex-col items-center"
          title="The White House (Presidential Pardon)"
        >
          <svg width="72" height="66" viewBox="0 0 96 86" fill="none" aria-hidden="true">
            <line x1="48" y1="4" x2="48" y2="24" stroke="#142136" strokeWidth="2.4" />
            <g className="animate-flag-flutter" style={{ transformOrigin: '48px 10px' }}>
              <rect x="48" y="5" width="16" height="10" rx="1" fill="#C23B22" stroke="#142136" strokeWidth="1.5" />
              <rect x="48" y="5" width="7" height="5" fill="#1B3B6F" />
            </g>
            <rect x="10" y="36" width="76" height="44" fill="#FFFFFF" stroke="#142136" strokeWidth="2.8" />
            <rect x="8" y="32" width="80" height="6" fill="#E2E8F0" stroke="#142136" strokeWidth="2.2" />
            <path d="M24 34 L48 18 L72 34 Z" fill="#F8FAFC" stroke="#142136" strokeWidth="2.6" strokeLinejoin="round" />
            {[29, 41, 55, 67].map((x) => (
              <rect key={x} x={x - 2.5} y="36" width="5" height="42" fill="#F1F5F9" stroke="#142136" strokeWidth="1.8" />
            ))}
            <rect x="15" y="45" width="6" height="10" rx="1" fill="#8FB3D9" stroke="#142136" strokeWidth="1.4" />
            <rect x="75" y="45" width="6" height="10" rx="1" fill="#8FB3D9" stroke="#142136" strokeWidth="1.4" />
            <rect x="44" y="64" width="8" height="14" rx="1" fill="#1B3B6F" />
            <rect x="34" y="78" width="28" height="4" fill="#CBD5E1" stroke="#142136" strokeWidth="1.5" />
          </svg>
          <span className="text-[10px] font-bold text-[#1B3B6F] leading-none -mt-0.5">
            WHITE HOUSE
          </span>
        </div>
      </div>
    </section>
  );
}
