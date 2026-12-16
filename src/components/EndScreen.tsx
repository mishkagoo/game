import { useEffect, useRef, useState } from 'react';
import { Award, RotateCcw, Home, RefreshCw, Trophy } from 'lucide-react';
import { BarnabyCharacter } from './BarnabyCharacter';
import { IDIOM_FLASHCARDS } from '../game/questions';
import { getTeamWinner, getTotalCorrectAnswers } from '../game/engine';
import type { GameState } from '../game/types';

interface EndScreenProps {
  state: GameState;
  onPlayAgain: () => void;
  onBackToTitle: () => void;
}

/* Pooled HTML5 Canvas Confetti overlay for Victory */
function ConfettiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#C23B22', '#D98A1F', '#2D6A4F', '#1B3B6F', '#F2B840'];
    const COUNT = 105;
    // Fixed pooled array (zero GC inside rAF) with aerodynamic sway & 3D ribbon flip
    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: -Math.random() * canvas.height * 0.9,
      vx: (Math.random() - 0.5) * 48,
      vy: 75 + Math.random() * 125,
      swayAmp: 22 + (i % 4) * 14,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 1.8 + (i % 5) * 0.45,
      size: 7 + (i % 5) * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 5.2,
      flipPhase: Math.random() * Math.PI * 2,
      flipSpeed: 4 + (i % 4) * 1.4,
      color: colors[i % colors.length],
    }));

    let rafId = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < COUNT; i++) {
        const p = particles[i];
        p.swayPhase += p.swaySpeed * dt;
        p.flipPhase += p.flipSpeed * dt;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        if (p.y > canvas.height + 24) {
          p.y = -24;
          p.x = Math.random() * canvas.width;
        }

        const scaleY = Math.cos(p.flipPhase);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.abs(scaleY) < 0.15 ? 0.15 : scaleY);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      aria-hidden="true"
    />
  );
}

/* Comedic Pepperoni Pizza Delivery illustration for the Parachute ending */
function PizzaBoxIllustration() {
  return (
    <svg
      viewBox="0 0 220 170"
      className="w-44 sm:w-52 h-auto select-none"
      role="img"
      aria-label="Open hot pepperoni pizza box delivered for Thanksgiving dinner"
    >
      {/* Staggered rising aroma steam */}
      <g stroke="#C23B22" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7">
        <path d="M88 30 Q82 20 88 10" className="animate-heat-rise" style={{ animationDelay: '0s' }} />
        <path d="M112 24 Q106 14 112 4" className="animate-heat-rise" style={{ animationDelay: '0.45s' }} />
        <path d="M136 30 Q130 20 136 10" className="animate-heat-rise" style={{ animationDelay: '0.9s' }} />
      </g>
      <polygon points="34,42 186,42 200,90 20,90" fill="#E9DAC0" stroke="#142136" strokeWidth="3" strokeLinejoin="round" />
      <text x="110" y="72" textAnchor="middle" fill="#C23B22" fontSize="14" fontWeight="800" fontFamily="Fraunces, serif">
        EMERGENCY PIZZA
      </text>
      <polygon points="20,90 200,90 192,150 28,150" fill="#D5BE9A" stroke="#142136" strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="110" cy="118" rx="68" ry="24" fill="#D98A1F" stroke="#142136" strokeWidth="3" />
      <ellipse cx="110" cy="117" rx="58" ry="19" fill="#F6CA59" />
      <line x1="52" y1="117" x2="168" y2="117" stroke="#A16207" strokeWidth="1.5" />
      <line x1="110" y1="98" x2="110" y2="136" stroke="#A16207" strokeWidth="1.5" />
      <line x1="72" y1="104" x2="148" y2="130" stroke="#A16207" strokeWidth="1.5" />
      <line x1="148" y1="104" x2="72" y2="130" stroke="#A16207" strokeWidth="1.5" />
      {[
        [82, 112],
        [102, 108],
        [132, 111],
        [144, 121],
        [118, 126],
        [86, 124],
      ].map(([cx, cy], idx) => (
        <ellipse key={idx} cx={cx} cy={cy} rx="8" ry="4.5" fill="#C23B22" stroke="#142136" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export function EndScreen({ state, onPlayAgain, onBackToTitle }: EndScreenProps) {
  const isVictory = state.outcome === 'pardon';
  const totalCorrect = getTotalCorrectAnswers(state);
  const teamResult = getTeamWinner(state);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const allFlipped = IDIOM_FLASHCARDS.every((card) => flippedIds[card.id]);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllCards = () => {
    if (allFlipped) {
      setFlippedIds({});
    } else {
      const next: Record<string, boolean> = {};
      IDIOM_FLASHCARDS.forEach((c) => {
        next[c.id] = true;
      });
      setFlippedIds(next);
    }
  };

  const honoreeLabel =
    state.config.mode === 'teams'
      ? teamResult.type === 'tie'
        ? `${state.teams[0].name} & ${state.teams[1].name}`
        : teamResult.winnerName
      : 'The Entire Class';

  return (
    <div className="min-h-screen w-full bg-[#F6F1E7] text-[#142136] px-4 py-6 sm:px-8 sm:py-8 relative overflow-x-hidden">
      {isVictory && <ConfettiCanvas />}

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-7">
        {/* Outcome Hero Card: Presidential Pardon Certificate OR Parachute & Pizza Scene */}
        {isVictory ? (
          <section
            aria-label="Official Presidential Pardon Certificate"
            className="animate-scene-enter rounded-3xl bg-[#FFFDF8] border-2 border-[#D98A1F] shadow-md p-6 sm:p-9 relative overflow-hidden"
            data-testid="victory-certificate"
          >
            {/* Subtle celebratory gold sheen sweep */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-transparent via-[#F2B840]/20 to-transparent animate-shimmer-sweep"
              aria-hidden="true"
            />
            {/* Inner engraved gold frame */}
            <div
              className="pointer-events-none absolute inset-3 rounded-2xl border border-[#142136]/15"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <BarnabyCharacter emotion="triumphant" size={184} />
                <p className="mt-2 text-sm font-bold text-[#1B4332] bg-[#EAF6EE] border border-[#2D6A4F]/25 rounded-xl px-4 py-2">
                  “{state.barnabySpeech}”
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-4 text-center lg:text-left">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-bold tracking-widest text-[#8E5310] uppercase">
                  <Award className="w-4 h-4 text-[#D98A1F]" />
                  <span>The White House · National Thanksgiving Presentation</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#142136] leading-tight">
                  Official Presidential Pardon
                </h1>

                <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                  By decree of the classroom audience, <strong className="text-[#142136]">Barnaby the Turkey</strong> is hereby granted a full, permanent pardon from the Thanksgiving oven and awarded a peaceful retirement on a sunny countryside farm — proudly rescued by{' '}
                  <strong className="text-[#C23B22]">{honoreeLabel}</strong>.
                </p>

                {/* Mastery Metrics Row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                    <div className="text-xs font-semibold text-[#64748B]">Accuracy</div>
                    <div className="font-mono text-2xl font-bold text-[#142136] tabular-nums">
                      {totalCorrect} / 10
                    </div>
                  </div>

                  {state.config.mode === 'coop' ? (
                    <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                      <div className="text-xs font-semibold text-[#64748B]">Mission Score</div>
                      <div className="font-mono text-2xl font-bold text-[#2D6A4F] tabular-nums">
                        {state.coopScore} pts
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                        <div className="text-xs font-semibold text-[#1B3B6F] truncate">
                          {state.teams[0].name}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#142136] tabular-nums">
                          {state.teams[0].score} pts
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                        <div className="text-xs font-semibold text-[#C23B22] truncate">
                          {state.teams[1].name}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#142136] tabular-nums">
                          {state.teams[1].score} pts
                        </div>
                      </div>
                    </>
                  )}

                  {state.config.mode === 'coop' && (
                    <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3 col-span-2 sm:col-span-1">
                      <div className="text-xs font-semibold text-[#64748B]">Status</div>
                      <div className="text-lg font-extrabold text-[#1B4332]">Pardoned!</div>
                    </div>
                  )}
                </div>

                {state.config.mode === 'teams' && (
                  <div className="flex items-center justify-center lg:justify-start gap-2 text-sm font-bold text-[#1B3B6F]">
                    <Trophy className="w-4 h-4 text-[#D98A1F]" />
                    <span>
                      {teamResult.type === 'tie'
                        ? 'It’s a draw! Both teams share the Pardon Trophy!'
                        : `Battle Winner: ${teamResult.winnerName}!`}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : (
          <section
            aria-label="Comedic Parachute Escape and Pizza Ending"
            className="animate-scene-enter rounded-3xl bg-[#FFFDF8] border-2 border-[#C23B22]/40 shadow-md p-6 sm:p-9"
            data-testid="parachute-ending"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="relative overflow-hidden lg:col-span-5 flex items-center justify-center gap-4 bg-gradient-to-b from-[#D2E6F8] to-[#F6F1E7] rounded-2xl border border-[#142136]/10 p-5">
                {/* Drifting background clouds behind parachuting Barnaby */}
                <svg
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-70"
                  viewBox="0 0 360 220"
                  aria-hidden="true"
                >
                  <g className="animate-cloud-drift">
                    <ellipse cx="78" cy="48" rx="44" ry="15" fill="#FFFFFF" />
                    <ellipse cx="275" cy="36" rx="38" ry="13" fill="#FFFFFF" />
                  </g>
                </svg>
                <div className="relative z-10 flex items-center justify-center gap-4">
                  <BarnabyCharacter emotion="panicking" parachuting size={142} />
                  <PizzaBoxIllustration />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-4 text-center lg:text-left">
                <span className="text-xs font-bold tracking-widest text-[#C23B22] uppercase">
                  Emergency Escape Plan Activated
                </span>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#142136] leading-tight">
                  Barnaby Parachuted Out — Order Pizza!
                </h1>
                <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                  The oven got way too warm, so Barnaby pulled his emergency parachute cord and glided safely out the kitchen window! Don’t worry — no turkeys were harmed, and hot pepperoni pizza just arrived for Thanksgiving dinner.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                  <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                    <div className="text-xs font-semibold text-[#64748B]">Correct Answers</div>
                    <div className="font-mono text-2xl font-bold text-[#142136] tabular-nums">
                      {totalCorrect} / 10
                    </div>
                  </div>
                  {state.config.mode === 'coop' ? (
                    <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                      <div className="text-xs font-semibold text-[#64748B]">Final Score</div>
                      <div className="font-mono text-2xl font-bold text-[#C23B22] tabular-nums">
                        {state.coopScore} pts
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                        <div className="text-xs font-semibold text-[#1B3B6F] truncate">
                          {state.teams[0].name}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#142136] tabular-nums">
                          {state.teams[0].score} pts
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F6F1E7] border border-[#142136]/10 px-4 py-3">
                        <div className="text-xs font-semibold text-[#C23B22] truncate">
                          {state.teams[1].name}
                        </div>
                        <div className="font-mono text-2xl font-bold text-[#142136] tabular-nums">
                          {state.teams[1].score} pts
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 1-Minute Class Wrap-Up: Interactive Idiom Flashcards */}
        <section
          aria-label="Interactive Thanksgiving Idiom Flashcards"
          className="rounded-2xl bg-[#FFFDF8] border border-[#142136]/12 shadow-sm p-6 sm:p-7"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#142136]">
                1-Minute Idiom Flashcards
              </h2>
              <p className="text-sm text-[#475569] mt-0.5">
                Click any card to flip between the English expression and its real meaning + Russian translation.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleAllCards}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F6F1E7] hover:bg-[#EFE7D8] border border-[#142136]/15 text-xs font-bold text-[#142136] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{allFlipped ? 'Reset All Cards' : 'Flip All Cards'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {IDIOM_FLASHCARDS.map((card) => {
              const isFlipped = Boolean(flippedIds[card.id]);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={`Flip flashcard for idiom: ${card.idiom}`}
                  className="flip-perspective h-56 w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] rounded-2xl"
                >
                  <div
                    className={`flip-card-inner relative w-full h-full ${
                      isFlipped ? 'is-flipped' : ''
                    }`}
                  >
                    {/* Front face */}
                    <div className="flip-face absolute inset-0 rounded-2xl bg-[#142136] text-[#FFFDF8] p-5 flex flex-col justify-between shadow-sm">
                      <span className="text-xs font-semibold text-[#F2B840]">
                        English Idiom · Click to flip
                      </span>
                      <div>
                        <div className="font-display text-2xl font-bold leading-snug">
                          “{card.idiom}”
                        </div>
                        <p className="text-xs text-[#CBD5E1] mt-2">
                          {card.literalJoke}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#94A3B8]">
                        Tap for meaning &amp; RU →
                      </span>
                    </div>

                    {/* Back face */}
                    <div className="flip-face flip-face-back absolute inset-0 rounded-2xl bg-[#F6F1E7] border-2 border-[#1B3B6F] text-[#142136] p-4 flex flex-col justify-between">
                      <div>
                        <div className="text-sm font-extrabold text-[#1B3B6F]">
                          {card.idiom}
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-[#142136] mt-1.5 leading-snug">
                          {card.meaningEn}
                        </p>
                        <p className="text-xs font-bold text-[#C23B22] mt-2">
                          {card.meaningRu}
                        </p>
                      </div>
                      <p className="text-[11px] text-[#475569] italic border-t border-[#142136]/10 pt-2">
                        {card.exampleEn}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Replay Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pb-4">
          <button
            type="button"
            data-start="true"
            onClick={onPlayAgain}
            className="px-7 h-13 rounded-xl bg-[#C23B22] hover:bg-[#A8311B] text-[#FFFDF8] font-bold text-base inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>{isVictory ? 'Play Again' : 'Try Again'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToTitle}
            className="px-6 h-13 rounded-xl bg-[#FFFDF8] hover:bg-[#EFE7D8] border border-[#142136]/15 text-[#142136] font-bold text-base inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Home className="w-5 h-5" />
            <span>Change Mode / Teams</span>
          </button>
        </div>
      </div>
    </div>
  );
}
