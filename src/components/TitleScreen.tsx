import { useState } from 'react';
import { Maximize2, Minimize2, Play, Timer, Users, Volume2, VolumeX, Shield } from 'lucide-react';
import { BarnabyCharacter } from './BarnabyCharacter';
import type { BarnabyEmotion, GameConfig, GameMode } from '../game/types';

interface TitleScreenProps {
  config: GameConfig;
  onChangeConfig: (next: GameConfig) => void;
  onStart: () => void;
  muted: boolean;
  onToggleMute: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const PREVIEW_QUOTES: { emotion: BarnabyEmotion; text: string }[] = [
  { emotion: 'calm', text: 'Hi! I’m Barnaby. Ten right answers get me to the White House!' },
  { emotion: 'excited', text: 'A Presidential Pardon means sunny farm life — let’s go!' },
  { emotion: 'nervous', text: 'Wait... did somebody just say "roasting pan"?!' },
  { emotion: 'happy', text: 'History, myths, traditions, and English idioms — you’ve got this!' },
];

export function TitleScreen({
  config,
  onChangeConfig,
  onStart,
  muted,
  onToggleMute,
  isFullscreen,
  onToggleFullscreen,
}: TitleScreenProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const activePreview = PREVIEW_QUOTES[quoteIdx];

  const handleModeChange = (mode: GameMode) => {
    onChangeConfig({ ...config, mode });
  };

  const handleTeamNameChange = (index: 0 | 1, value: string) => {
    const nextNames: [string, string] = [...config.teamNames] as [string, string];
    nextNames[index] = value;
    onChangeConfig({ ...config, teamNames: nextNames });
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between px-5 py-5 sm:px-10 sm:py-7 bg-[#F6F1E7] text-[#142136] relative overflow-hidden">
      {/* Subtle architectural autumn border lines */}
      <div
        className="pointer-events-none fixed inset-3 sm:inset-5 rounded-3xl border border-[#142136]/10"
        aria-hidden="true"
      />

      {/* Ambient gently drifting autumn leaves in quiet margins */}
      <svg
        className="pointer-events-none fixed inset-0 w-full h-full opacity-55"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M110 80 L118 96 L136 94 L123 106 L129 124 L110 115 L91 124 L97 106 L84 94 L102 96 Z"
          fill="#D98A1F"
          fillOpacity="0.38"
          className="animate-leaf-drift"
          style={{ animationDuration: '9.5s', animationDelay: '0s' }}
        />
        <path
          d="M1320 110 L1326 123 L1340 122 L1330 131 L1335 145 L1320 138 L1305 145 L1310 131 L1300 122 L1314 123 Z"
          fill="#C23B22"
          fillOpacity="0.32"
          className="animate-leaf-drift"
          style={{ animationDuration: '10.8s', animationDelay: '2.4s' }}
        />
        <path
          d="M720 40 L726 52 L739 51 L729 60 L734 73 L720 67 L706 73 L711 60 L701 51 L714 52 Z"
          fill="#2D6A4F"
          fillOpacity="0.25"
          className="animate-leaf-drift"
          style={{ animationDuration: '11.4s', animationDelay: '5.1s' }}
        />
      </svg>

      {/* Top utility row (compact icon buttons only — no website navbar) */}
      <div className="relative z-10 flex items-center justify-between max-w-6xl w-full mx-auto">
        <div className="text-sm font-semibold text-[#475569] flex items-center gap-2">
          <span className="text-[#142136] font-bold">Thanksgiving B1 Quest</span>
          <span aria-hidden="true">·</span>
          <span>10 Rounds</span>
          <span aria-hidden="true">·</span>
          <span>EN + Host RU</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="h-10 w-10 rounded-xl border border-[#142136]/15 bg-[#FFFDF8] text-[#142136] hover:bg-[#EFE7D8] transition-colors flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#1B3B6F]"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleFullscreen();
            }}
            aria-label={isFullscreen ? 'Exit fullscreen mode' : 'Enter projector fullscreen mode'}
            className="h-10 px-3.5 rounded-xl border border-[#142136]/15 bg-[#FFFDF8] text-[#142136] hover:bg-[#EFE7D8] transition-colors flex items-center gap-2 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B3B6F]"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit Fullscreen' : 'Projector Mode'}</span>
          </button>
        </div>
      </div>

      {/* Main Centered Showcase Split */}
      <main className="relative z-10 max-w-6xl w-full mx-auto my-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Hero: Custom SVG Title Crest + Interactive Barnaby Centerpiece */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Bespoke inline SVG Title Crest Emblem */}
          <svg
            viewBox="0 0 540 156"
            className="w-full max-w-[520px] h-auto mb-3 overflow-visible"
            role="img"
            aria-label="Pardon the Turkey! Official Quest Crest"
          >
            {/* Presidential ribbon arc */}
            <path
              d="M78 26 Q270 2 462 26"
              stroke="#D98A1F"
              strokeWidth="2.5"
              fill="none"
            />
            <polygon points="270,2 273.5,11 283,11 275.5,16.5 278.5,25.5 270,20 261.5,25.5 264.5,16.5 257,11 266.5,11" fill="#C23B22" />
            <text
              x="270"
              y="84"
              textAnchor="middle"
              fill="#142136"
              fontFamily="Fraunces, Georgia, serif"
              fontWeight="800"
              fontSize="54"
              letterSpacing="-1"
            >
              Pardon the Turkey!
            </text>
            {/* Subtle warm brass underline bar */}
            <line x1="108" y1="104" x2="432" y2="104" stroke="#D98A1F" strokeWidth="3.5" strokeLinecap="round" />
            <text
              x="270"
              y="134"
              textAnchor="middle"
              fill="#5B4636"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
              fontSize="18"
            >
              «Помилуй индейку!» · Save Barnaby from the Oven
            </text>
          </svg>

          <p className="text-base sm:text-lg text-[#334155] max-w-xl leading-relaxed mb-6">
            Guide <strong className="text-[#142136]">Barnaby</strong> across 10 illustrated rounds from the kitchen oven to the White House — unpacking Thanksgiving history, myths, traditions, and real English idioms.
          </p>

          {/* Interactive Barnaby Centerpiece Stage */}
          <div className="w-full max-w-xl rounded-2xl bg-[#FFFDF8] border border-[#142136]/12 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center gap-5">
            <button
              type="button"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % PREVIEW_QUOTES.length)}
              aria-label="Tap Barnaby to hear another greeting"
              className="shrink-0 rounded-2xl p-2 hover:bg-[#F6F1E7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B3B6F]"
            >
              <BarnabyCharacter emotion={activePreview.emotion} size={136} />
            </button>
            <div className="flex flex-col items-center sm:items-start gap-2.5">
              <div className="text-sm sm:text-base font-semibold text-[#142136] leading-snug bg-[#F6F1E7] border border-[#142136]/10 rounded-xl px-4 py-3">
                “{activePreview.text}”
              </div>
              <span className="text-xs text-[#64748B]">
                Click Barnaby to preview expressions · 6 live emotions in-game
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Clean Setup & Start Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-[#FFFDF8] border border-[#142136]/14 shadow-sm p-6 sm:p-7 flex flex-col gap-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#142136]">
                Mission Setup
              </h2>
              <p className="text-sm text-[#475569] mt-1">
                Choose the classroom format before starting the show.
              </p>
            </div>

            {/* Game Mode Segmented Control */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#142136]">
                Game Format
              </span>
              <div
                className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-[#EFE7D8]"
                role="group"
                aria-label="Game format selection"
              >
                <button
                  type="button"
                  onClick={() => handleModeChange('coop')}
                  aria-pressed={config.mode === 'coop'}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                    config.mode === 'coop'
                      ? 'bg-[#FFFDF8] text-[#142136] shadow-sm'
                      : 'text-[#475569] hover:text-[#142136]'
                  }`}
                >
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>Class Mission</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('teams')}
                  aria-pressed={config.mode === 'teams'}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
                    config.mode === 'teams'
                      ? 'bg-[#FFFDF8] text-[#142136] shadow-sm'
                      : 'text-[#475569] hover:text-[#142136]'
                  }`}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>2-Team Battle</span>
                </button>
              </div>
              <p className="text-xs text-[#64748B]">
                {config.mode === 'coop'
                  ? 'Everyone discusses and rescues Barnaby together (2× 50/50, 2× Hint).'
                  : 'Two teams take turns scoring points with a ×2 Double Points finale.'}
              </p>
            </div>

            {/* Editable Team Names in 2-Team Battle */}
            {config.mode === 'teams' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label
                    htmlFor="team-1-name"
                    className="block text-xs font-bold text-[#1B3B6F] mb-1"
                  >
                    Team 1 Name
                  </label>
                  <input
                    id="team-1-name"
                    type="text"
                    maxLength={22}
                    value={config.teamNames[0]}
                    onChange={(e) => handleTeamNameChange(0, e.target.value)}
                    placeholder="Team Pilgrims"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F6F1E7] border border-[#142136]/15 text-sm font-semibold text-[#142136] focus:outline-none focus:border-[#1B3B6F] focus:bg-[#FFFDF8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="team-2-name"
                    className="block text-xs font-bold text-[#C23B22] mb-1"
                  >
                    Team 2 Name
                  </label>
                  <input
                    id="team-2-name"
                    type="text"
                    maxLength={22}
                    value={config.teamNames[1]}
                    onChange={(e) => handleTeamNameChange(1, e.target.value)}
                    placeholder="Team Pumpkins"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F6F1E7] border border-[#142136]/15 text-sm font-semibold text-[#142136] focus:outline-none focus:border-[#C23B22] focus:bg-[#FFFDF8]"
                  />
                </div>
              </div>
            )}

            {/* Round Timer Toggle */}
            <div className="flex flex-col gap-2.5 pt-2 border-t border-[#142136]/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Timer className="w-4 h-4 text-[#142136]" />
                  <span className="text-sm font-semibold text-[#142136]">Round Timer</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={config.timerEnabled}
                  aria-label="Toggle round timer"
                  onClick={() =>
                    onChangeConfig({ ...config, timerEnabled: !config.timerEnabled })
                  }
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#1B3B6F] ${
                    config.timerEnabled ? 'bg-[#2D6A4F]' : 'bg-[#CBD5E1]'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      config.timerEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {config.timerEnabled ? (
                <div className="flex items-center gap-2" role="group" aria-label="Timer duration">
                  {[20, 30, 45].map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, timerSeconds: sec })}
                      aria-pressed={config.timerSeconds === sec}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold font-mono tabular-nums border transition-colors ${
                        config.timerSeconds === sec
                          ? 'bg-[#142136] text-[#FFFDF8] border-[#142136]'
                          : 'bg-[#F6F1E7] text-[#334155] border-[#142136]/15 hover:bg-[#EFE7D8]'
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#64748B]">
                  Relaxed pace — no countdown pressure while reading English aloud.
                </p>
              )}
            </div>

            {/* Primary Start CTA */}
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="mt-1 w-full h-14 rounded-xl bg-[#C23B22] hover:bg-[#A8311B] active:scale-[0.99] text-[#FFFDF8] font-bold text-lg shadow-sm transition-all flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142136]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Start Mission</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom single-line control hint */}
      <footer className="relative z-10 text-center text-xs font-medium text-[#64748B] max-w-6xl w-full mx-auto">
        Enter Start · 1–4 Choose Answer · H Hint · 5 Fifty-Fifty · G Key Words · P Pause · F Fullscreen
      </footer>
    </div>
  );
}
