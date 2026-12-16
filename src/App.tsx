import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Clock,
  Lightbulb,
  Maximize2,
  Minimize2,
  Pause,
  Percent,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  createInitialState,
  getAvailableLifelines,
  getBarnabyEmotion,
  getCurrentQuestion,
  handleTimeout,
  nextRound,
  startGame,
  submitAnswer,
  togglePause,
  useFiftyFifty,
  useHint,
} from './game/engine';
import { QUIZ_QUESTIONS } from './game/questions';
import type { GameConfig, GameState } from './game/types';
import { soundEngine } from './utils/sound';
import { TitleScreen } from './components/TitleScreen';
import { PanoramicTrack } from './components/PanoramicTrack';
import { QuestionIllustration } from './components/QuestionIllustration';
import { HostFactCard } from './components/HostFactCard';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { PauseModal } from './components/PauseModal';
import { EndScreen } from './components/EndScreen';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function readAutostartConfig(): { autostart: boolean; config?: Partial<GameConfig> } {
  if (typeof window === 'undefined') return { autostart: false };
  const params = new URLSearchParams(window.location.search);
  const autostart = params.get('autostart') === '1';
  const modeParam = params.get('mode');
  const timerParam = params.get('timer');
  const config: Partial<GameConfig> = {};
  if (modeParam === 'teams' || modeParam === 'coop') {
    config.mode = modeParam;
  }
  if (timerParam === '1') {
    config.timerEnabled = true;
  }
  return { autostart, config };
}

export default function App() {
  const [state, setState] = useState<GameState>(() => {
    const { autostart, config } = readAutostartConfig();
    const initial = createInitialState(config);
    return autostart ? startGame(initial.config) : initial;
  });

  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(state.config.timerSeconds);
  const lastSoundPhaseRef = useRef<string>('');

  // Mirror game state machine to document.body.dataset.state
  useEffect(() => {
    const bodyState =
      state.phase === 'feedback' ? 'playing' : state.phase;
    document.body.dataset.state = bodyState;
  }, [state.phase]);

  // Keep fullscreen indicator synced with browser state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Ignore if blocked by iframe policy
      });
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const handleStart = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    soundEngine.playClick();
    setGlossaryOpen(false);
    setState((prev) => {
      const started = startGame(prev.config);
      setSecondsLeft(started.config.timerSeconds);
      return started;
    });
  }, []);

  const handleSelectAnswer = useCallback((index: number) => {
    setState((prev) => {
      if (prev.phase !== 'playing' || prev.eliminatedOptions.includes(index)) {
        return prev;
      }
      const next = submitAnswer(prev, index);
      if (next.lastAnswerCorrect) {
        soundEngine.playCorrect();
      } else {
        soundEngine.playWrong();
      }
      return next;
    });
  }, []);

  const handleNextRound = useCallback(() => {
    soundEngine.playClick();
    setGlossaryOpen(false);
    setState((prev) => {
      const next = nextRound(prev);
      setSecondsLeft(next.config.timerSeconds);
      return next;
    });
  }, []);

  const handleFiftyFifty = useCallback(() => {
    soundEngine.playClick();
    setState((prev) => useFiftyFifty(prev));
  }, []);

  const handleHint = useCallback(() => {
    soundEngine.playClick();
    setState((prev) => useHint(prev));
  }, []);

  const handleTogglePause = useCallback(() => {
    setGlossaryOpen(false);
    setState((prev) => togglePause(prev));
  }, []);

  const handleBackToTitle = useCallback(() => {
    soundEngine.playClick();
    setGlossaryOpen(false);
    setState((prev) => createInitialState(prev.config));
  }, []);

  // Play outcome fanfare once on entering gameover
  useEffect(() => {
    const key = `${state.phase}-${state.outcome}`;
    if (state.phase === 'gameover' && lastSoundPhaseRef.current !== key) {
      if (state.outcome === 'pardon') {
        soundEngine.playVictoryFanfare();
      } else {
        soundEngine.playParachuteEnding();
      }
    }
    lastSoundPhaseRef.current = key;
  }, [state.phase, state.outcome]);

  // Round countdown timer (runs only while actively in 'playing' phase & timerEnabled)
  useEffect(() => {
    if (!state.config.timerEnabled || state.phase !== 'playing') return;

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          soundEngine.playWrong();
          setState((curr) => handleTimeout(curr));
          return 0;
        }
        if (prev <= 6) {
          soundEngine.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [state.config.timerEnabled, state.phase, state.currentRoundIndex]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (isTyping) return;

      if (state.phase === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleStart();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (glossaryOpen) {
          setGlossaryOpen(false);
          return;
        }
        if (state.phase === 'playing' || state.phase === 'feedback' || state.phase === 'paused') {
          e.preventDefault();
          handleTogglePause();
        }
        return;
      }

      if (e.key.toLowerCase() === 'm') {
        handleToggleMute();
        return;
      }

      if (e.key.toLowerCase() === 'f') {
        handleToggleFullscreen();
        return;
      }

      if (state.phase === 'playing' || state.phase === 'feedback') {
        if (e.key.toLowerCase() === 'p') {
          e.preventDefault();
          handleTogglePause();
          return;
        }
        if (e.key.toLowerCase() === 'g') {
          e.preventDefault();
          setGlossaryOpen((prev) => !prev);
          return;
        }
      }

      if (state.phase === 'playing' && !glossaryOpen) {
        if (e.key >= '1' && e.key <= '4') {
          const idx = Number(e.key) - 1;
          handleSelectAnswer(idx);
        } else if (e.key.toLowerCase() === 'h') {
          handleHint();
        } else if (e.key === '5') {
          handleFiftyFifty();
        }
      } else if (state.phase === 'feedback' && !glossaryOpen) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNextRound();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    state.phase,
    glossaryOpen,
    handleStart,
    handleTogglePause,
    handleToggleMute,
    handleToggleFullscreen,
    handleSelectAnswer,
    handleHint,
    handleFiftyFifty,
    handleNextRound,
  ]);

  if (state.phase === 'title') {
    return (
      <TitleScreen
        config={state.config}
        onChangeConfig={(nextConfig) =>
          setState((prev) => ({ ...prev, config: nextConfig }))
        }
        onStart={handleStart}
        muted={muted}
        onToggleMute={handleToggleMute}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />
    );
  }

  if (state.phase === 'gameover') {
    return (
      <EndScreen
        state={state}
        onPlayAgain={handleStart}
        onBackToTitle={handleBackToTitle}
      />
    );
  }

  const question = getCurrentQuestion(state);
  const emotion = getBarnabyEmotion(state);
  const lifelines = getAvailableLifelines(state);
  const isFeedback = state.phase === 'feedback';
  const isLastRound = state.currentRoundIndex >= QUIZ_QUESTIONS.length - 1;
  const activeTeam = state.teams[state.activeTeamIndex];
  const timerPct = state.config.timerEnabled
    ? Math.max(0, Math.min(100, (secondsLeft / state.config.timerSeconds) * 100))
    : 100;

  return (
    <div className="min-h-screen w-full bg-[#F6F1E7] text-[#142136] flex flex-col px-4 py-3.5 sm:px-7 sm:py-5">
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-4 flex-1">
        {/* Compact Game-World Top HUD Strip */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: Round & Category readout (clean unboxed metadata) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-xl sm:text-2xl font-extrabold text-[#142136] whitespace-nowrap">
              Pardon the Turkey!
            </span>
            <span className="text-[#94A3B8]" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-[#142136] tabular-nums whitespace-nowrap">
              Round {question.roundNumber} of {QUIZ_QUESTIONS.length}
            </span>
            <span className="text-[#94A3B8] hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-sm font-semibold text-[#5B4636] hidden sm:inline whitespace-nowrap">
              {question.category}
            </span>
            {question.isDoublePoints && (
              <span className="text-xs font-extrabold tracking-wide text-[#FFFDF8] bg-[#C23B22] px-2.5 py-1 rounded-md whitespace-nowrap">
                ×2 FINAL ROUND
              </span>
            )}
          </div>

          {/* Center/Right: Live Scoreboard + Utility Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {state.config.mode === 'coop' ? (
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFDF8] border border-[#142136]/12">
                <span className="text-xs font-bold text-[#64748B]">SCORE</span>
                <span className="font-mono text-lg font-extrabold text-[#142136] tabular-nums">
                  {state.coopScore}
                </span>
              </div>
            ) : (
              <div
                className="flex items-center gap-2"
                aria-label="Team scoreboard"
              >
                {state.teams.map((team) => {
                  const isTurn = team.id === state.activeTeamIndex;
                  const accent = team.id === 0 ? '#1B3B6F' : '#C23B22';
                  return (
                    <div
                      key={team.id}
                      className={`px-3 py-1.5 rounded-xl border transition-all flex items-center gap-2 ${
                        isTurn
                          ? 'bg-[#FFFDF8] border-2 shadow-sm'
                          : 'bg-[#EFE7D8]/70 border-[#142136]/10 opacity-80'
                      }`}
                      style={isTurn ? { borderColor: accent } : undefined}
                    >
                      <span
                        className="text-xs font-extrabold max-w-[96px] sm:max-w-[130px] truncate"
                        style={{ color: accent }}
                      >
                        {team.name}
                      </span>
                      <span className="font-mono text-base font-extrabold text-[#142136] tabular-nums">
                        {team.score}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Timer Pill (only when enabled) */}
            {state.config.timerEnabled && (
              <div
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border font-mono text-sm font-bold tabular-nums ${
                  secondsLeft <= 7 && state.phase === 'playing'
                    ? 'bg-[#FDF0ED] border-[#C23B22] text-[#C23B22]'
                    : 'bg-[#FFFDF8] border-[#142136]/12 text-[#142136]'
                }`}
                aria-label={`${secondsLeft} seconds remaining`}
              >
                <Clock className="w-4 h-4 shrink-0" />
                <span>{secondsLeft}s</span>
              </div>
            )}

            {/* Compact Square Icon Utilities */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  handleToggleMute();
                }}
                aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
                className="h-10 w-10 rounded-xl border border-[#142136]/15 bg-[#FFFDF8] hover:bg-[#EFE7D8] text-[#142136] flex items-center justify-center transition-colors cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  handleToggleFullscreen();
                }}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter projector fullscreen'}
                className="h-10 w-10 rounded-xl border border-[#142136]/15 bg-[#FFFDF8] hover:bg-[#EFE7D8] text-[#142136] flex items-center justify-center transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  handleTogglePause();
                }}
                aria-label="Pause mission"
                className="h-10 w-10 rounded-xl border border-[#142136]/15 bg-[#FFFDF8] hover:bg-[#EFE7D8] text-[#142136] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Pause className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Optional slim countdown bar */}
        {state.config.timerEnabled && (
          <div className="h-1.5 w-full rounded-full bg-[#E5DCCB] overflow-hidden" aria-hidden="true">
            <div
              className={`h-full origin-left transition-transform duration-1000 linear ${
                secondsLeft <= 7 ? 'bg-[#C23B22]' : 'bg-[#2D6A4F]'
              }`}
              style={{ transform: `scaleX(${timerPct / 100})` }}
            />
          </div>
        )}

        {/* Panoramic Oven -> White House Escape Track */}
        <PanoramicTrack
          position={state.barnabyPosition}
          emotion={emotion}
          speech={state.barnabySpeech}
          lastAnswerCorrect={state.lastAnswerCorrect}
        />

        {/* Main 2-Column Interactive Stage */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start flex-1">
          {/* Left Column: Unique Animated Vector Scene + Lifelines & Key Words Toolbar */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <QuestionIllustration sceneId={question.sceneId} />

            {/* Lifelines & Key Words Action Bar */}
            <div className="rounded-2xl bg-[#FFFDF8] border border-[#142136]/12 p-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFiftyFifty}
                  disabled={
                    isFeedback ||
                    lifelines.fiftyFiftyLeft <= 0 ||
                    state.eliminatedOptions.length > 0
                  }
                  aria-label={`Use 50/50 lifeline, ${lifelines.fiftyFiftyLeft} left`}
                  className="h-10 px-3 rounded-xl border border-[#142136]/15 bg-[#F6F1E7] hover:bg-[#EFE7D8] disabled:opacity-45 disabled:cursor-not-allowed text-[#142136] text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Percent className="w-4 h-4 text-[#C23B22]" />
                  <span>50/50</span>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    ({lifelines.fiftyFiftyLeft})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleHint}
                  disabled={
                    isFeedback || lifelines.hintLeft <= 0 || state.hintRevealed
                  }
                  aria-label={`Reveal Hint, ${lifelines.hintLeft} left`}
                  className="h-10 px-3 rounded-xl border border-[#142136]/15 bg-[#F6F1E7] hover:bg-[#EFE7D8] disabled:opacity-45 disabled:cursor-not-allowed text-[#142136] text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Lightbulb className="w-4 h-4 text-[#D98A1F]" />
                  <span>Hint</span>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    ({lifelines.hintLeft})
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setGlossaryOpen(true)}
                aria-expanded={glossaryOpen}
                className="h-10 px-3.5 rounded-xl bg-[#1B3B6F] hover:bg-[#142D55] text-[#FFFDF8] text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Key Words (EN–RU)</span>
              </button>
            </div>

            {/* Revealed Hint Box */}
            {state.hintRevealed && (
              <div
                className="animate-pop-in rounded-xl bg-[#FEF8E6] border border-[#D98A1F]/40 px-3.5 py-2.5 text-sm text-[#5B3A0A] flex items-start gap-2.5"
                data-testid="hint-box"
              >
                <Lightbulb className="w-4 h-4 text-[#D98A1F] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Barnaby’s Hint: </span>
                  <span>{question.hint}</span>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Large Projector-Readable Question + Answers OR Host Fact Card */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {/* Turn banner in 2-Team Battle */}
            {state.config.mode === 'teams' && (
              <div className="flex items-center justify-between text-sm font-bold px-1">
                <span
                  style={{
                    color: state.activeTeamIndex === 0 ? '#1B3B6F' : '#C23B22',
                  }}
                >
                  Active Turn: {activeTeam.name}
                </span>
                <span className="text-xs font-semibold text-[#64748B]">
                  {question.isDoublePoints
                    ? 'Worth 200 pts & +2 steps!'
                    : 'Worth 100 pts & +1 step'}
                </span>
              </div>
            )}

            {/* Question Card (compact slightly during feedback so Fact Card + RU fits completely above the fold) */}
            <div
              key={`q-${question.id}`}
              className={`animate-scene-enter rounded-2xl bg-[#FFFDF8] border border-[#142136]/12 shadow-sm ${
                isFeedback ? 'px-5 py-3.5' : 'p-5 sm:p-6'
              }`}
            >
              <div className="text-xs font-bold text-[#64748B] mb-1.5">
                {question.category} · Round {question.roundNumber}
              </div>
              <h1
                className={`font-display font-bold text-[#142136] leading-snug ${
                  isFeedback
                    ? 'text-lg sm:text-xl'
                    : 'text-xl sm:text-2xl xl:text-[26px]'
                }`}
              >
                {question.prompt}
              </h1>
            </div>

            {/* Answer Buttons OR Host's Fact Card */}
            {!isFeedback ? (
              <div
                key={`opts-${question.id}`}
                className="grid grid-cols-1 md:grid-cols-2 gap-3"
                role="group"
                aria-label="Answer choices"
              >
                {question.options.map((option, idx) => {
                  const isEliminated = state.eliminatedOptions.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isEliminated}
                      onClick={() => handleSelectAnswer(idx)}
                      style={{ animationDelay: `${idx * 40}ms` }}
                      className={`animate-card-cascade group w-full text-left rounded-2xl border px-4 py-3.5 transition-all duration-150 flex items-start gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B6F] ${
                        isEliminated
                          ? 'bg-[#EFE7D8]/50 border-[#142136]/10 text-[#94A3B8] line-through opacity-50 cursor-not-allowed'
                          : 'bg-[#FFFDF8] border-[#142136]/15 hover:border-[#1B3B6F] hover:bg-[#F3F7FC] hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.99] text-[#142136] shadow-xs cursor-pointer'
                      }`}
                    >
                      <span
                        className={`h-9 w-9 rounded-xl font-mono text-sm font-extrabold flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150 ${
                          isEliminated
                            ? 'bg-[#E2D9C8] text-[#94A3B8]'
                            : 'bg-[#F6F1E7] group-hover:bg-[#1B3B6F] group-hover:text-[#FFFDF8] text-[#142136]'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="text-base font-semibold leading-snug">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <HostFactCard
                key={question.id}
                question={question}
                isCorrect={Boolean(state.lastAnswerCorrect)}
                timedOut={state.lastTimedOut}
                pointsAwarded={state.lastPointsAwarded}
                isLastRound={isLastRound}
                onNext={handleNextRound}
              />
            )}
          </div>
        </main>
      </div>

      {/* Vocabulary Glossary Drawer */}
      <GlossaryDrawer
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        roundNumber={question.roundNumber}
        words={question.keyWords}
      />

      {/* Pause Overlay Modal */}
      <PauseModal
        open={state.phase === 'paused'}
        roundNumber={question.roundNumber}
        onResume={handleTogglePause}
        onRestart={handleStart}
        onExitToTitle={handleBackToTitle}
      />
    </div>
  );
}
