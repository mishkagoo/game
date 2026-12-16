interface QuestionIllustrationProps {
  sceneId: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  className?: string;
}

export function QuestionIllustration({
  sceneId,
  className = '',
}: QuestionIllustrationProps) {
  return (
    <div
      key={sceneId}
      className={`animate-scene-enter relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#142136]/12 bg-[#142136] shadow-sm ${className}`}
      data-scene={sceneId}
    >
      {sceneId === 1 && <SceneMayflower />}
      {sceneId === 2 && <SceneCalendar />}
      {sceneId === 3 && <SceneFirstFeast />}
      {sceneId === 4 && <ScenePilgrimHat />}
      {sceneId === 5 && <SceneWishbone />}
      {sceneId === 6 && <SceneMacysParade />}
      {sceneId === 7 && <SceneFootball />}
      {sceneId === 8 && <SceneWhiteHousePardon />}
      {sceneId === 9 && <SceneIdiomsColdStuffed />}
      {sceneId === 10 && <SceneTalkTurkeyFinale />}
    </div>
  );
}

/* Scene 1: The Mayflower sailing across parallax Atlantic waves under twinkling stars */
function SceneMayflower() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="The Mayflower ship sailing across the Atlantic Ocean">
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F2038" />
          <stop offset="62%" stopColor="#244B78" />
          <stop offset="100%" stopColor="#D98A4E" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#sky1)" />

      {/* Staggered twinkling stars & glowing crescent moon */}
      <circle cx="72" cy="48" r="2.4" fill="#FDE68A" className="animate-sparkle" style={{ transformOrigin: '72px 48px' }} />
      <circle cx="152" cy="34" r="2" fill="#FFFDF8" className="animate-sparkle" style={{ transformOrigin: '152px 34px', animationDelay: '0.7s' }} />
      <circle cx="256" cy="28" r="1.8" fill="#FDE68A" className="animate-sparkle" style={{ transformOrigin: '256px 28px', animationDelay: '1.3s' }} />
      <circle cx="316" cy="44" r="2.6" fill="#FDE68A" className="animate-sparkle" style={{ transformOrigin: '316px 44px', animationDelay: '0.4s' }} />
      <circle cx="436" cy="96" r="1.9" fill="#FFFDF8" className="animate-sparkle" style={{ transformOrigin: '436px 96px', animationDelay: '1s' }} />

      {/* Moon with soft aura */}
      <circle cx="408" cy="48" r="32" fill="#FBE192" fillOpacity="0.14" className="animate-pulse-ring" style={{ transformOrigin: '408px 48px' }} />
      <path d="M400 32 A22 22 0 1 0 426 56 A18 18 0 1 1 400 32 Z" fill="#FBE192" />

      {/* Parallax drifting back waves */}
      <g className="animate-wave-drift-right">
        <path d="M-30 218 Q30 202 90 218 T210 218 T330 218 T450 218 T540 218 L540 300 L-30 300 Z" fill="#1D4B73" />
      </g>

      {/* Rocking Mayflower ship */}
      <g className="animate-wave-rock" style={{ transformOrigin: '240px 212px' }}>
        {/* Masts */}
        <line x1="235" y1="68" x2="235" y2="205" stroke="#4A2C1A" strokeWidth="6" />
        <line x1="175" y1="98" x2="175" y2="205" stroke="#4A2C1A" strokeWidth="5" />
        <line x1="298" y1="106" x2="298" y2="205" stroke="#4A2C1A" strokeWidth="5" />
        {/* Fluttering Pennant Flag */}
        <g className="animate-flag-flutter" style={{ transformOrigin: '235px 75px' }}>
          <path d="M235 68 L272 74 L235 82 Z" fill="#C23B22" stroke="#142136" strokeWidth="2" />
        </g>
        {/* Billowing sails */}
        <path d="M192 92 Q238 82 282 94 Q295 130 278 164 Q236 154 190 162 Q204 128 192 92 Z" fill="#FBF5E8" stroke="#142136" strokeWidth="3" />
        <path d="M142 118 Q174 110 202 118 Q212 146 198 172 Q170 165 142 172 Q152 146 142 118 Z" fill="#F3E7D0" stroke="#142136" strokeWidth="2.6" />
        <path d="M276 122 Q305 116 328 124 Q335 148 322 172 Q298 166 276 172 Q284 148 276 122 Z" fill="#F3E7D0" stroke="#142136" strokeWidth="2.6" />
        {/* Wooden hull */}
        <path d="M126 196 L354 196 L332 238 L154 238 Z" fill="#7D4525" stroke="#142136" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M312 176 L358 176 L354 198 L312 198 Z" fill="#633318" stroke="#142136" strokeWidth="3" />
        {/* Stern lantern glow */}
        <circle cx="352" cy="170" r="9" fill="#FDE68A" fillOpacity="0.45" className="animate-sparkle" style={{ transformOrigin: '352px 170px' }} />
        <circle cx="352" cy="170" r="4" fill="#F8D26E" stroke="#142136" strokeWidth="1.5" />
        {/* Hull stripe & lit portholes */}
        <line x1="138" y1="214" x2="342" y2="214" stroke="#D98A1F" strokeWidth="4" />
        {[178, 212, 246, 280].map((cx) => (
          <circle key={cx} cx={cx} cy="206" r="4.5" fill="#F8D26E" stroke="#142136" strokeWidth="1.8" />
        ))}
        {/* 1620 plaque */}
        <rect x="208" y="218" width="64" height="16" rx="3" fill="#142136" />
        <text x="240" y="230" textAnchor="middle" fill="#F8D26E" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          1620
        </text>
      </g>

      {/* Parallax rolling foreground waves */}
      <g className="animate-wave-drift-left">
        <path d="M-20 242 Q35 224 95 242 T215 242 T335 242 T455 242 T560 242 L560 300 L-20 300 Z" fill="#153A5C" />
      </g>
      <g className="animate-wave-drift-right">
        <path d="M-30 264 Q40 250 110 264 T250 264 T390 264 T530 264 L530 300 L-30 300 Z" fill="#0E2942" />
      </g>
    </svg>
  );
}

/* Scene 2: Autumn Calendar (4th Thursday of November) + Drifting Maple Leaves */
function SceneCalendar() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Autumn Thanksgiving calendar comparing November and October">
      <rect width="480" height="300" fill="#F4EAD7" />
      <circle cx="96" cy="70" r="88" fill="#E9B85B" fillOpacity="0.28" />
      <circle cx="400" cy="240" r="95" fill="#C23B22" fillOpacity="0.14" />

      {/* Gently drifting autumn leaves */}
      <g className="animate-leaf-drift" style={{ animationDelay: '0s', animationDuration: '6.8s' }}>
        <path d="M62 24 L68 38 L82 37 L71 46 L76 60 L62 53 L48 60 L53 46 L42 37 L56 38 Z" fill="#D98A1F" stroke="#142136" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <g className="animate-leaf-drift" style={{ animationDelay: '2.8s', animationDuration: '7.4s' }}>
        <path d="M432 14 L437 26 L449 25 L440 33 L445 45 L432 39 L419 45 L424 33 L415 25 L427 26 Z" fill="#C23B22" stroke="#142136" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* October mini calendar (Canada) floating gently in opposite phase */}
      <g className="animate-gentle-float-alt" style={{ transformOrigin: '108px 148px' }}>
        <g transform="translate(46, 84) rotate(-6)">
          <rect width="122" height="132" rx="12" fill="#FFFDF8" stroke="#142136" strokeWidth="3" />
          <path d="M0 12 Q0 0 12 0 L110 0 Q122 0 122 12 L122 36 L0 36 Z" fill="#C23B22" stroke="#142136" strokeWidth="3" />
          <text x="61" y="24" textAnchor="middle" fill="#FFFDF8" fontSize="13" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            OCTOBER
          </text>
          <text x="61" y="72" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="700">
            Canada
          </text>
          <circle cx="61" cy="100" r="18" fill="#FDF0ED" stroke="#C23B22" strokeWidth="2.5" />
          <text x="61" y="105" textAnchor="middle" fill="#C23B22" fontSize="13" fontWeight="800">
            2nd Mon
          </text>
        </g>
      </g>

      {/* Main November Calendar (USA) */}
      <g transform="translate(190, 44)">
        <g className="animate-gentle-float">
          <rect width="234" height="214" rx="16" fill="#FFFDF8" stroke="#142136" strokeWidth="3.5" />
          <path d="M0 16 Q0 0 16 0 L218 0 Q234 0 234 16 L234 52 L0 52 Z" fill="#1B3B6F" stroke="#142136" strokeWidth="3.5" />
          {[46, 98, 146, 194].map((x) => (
            <rect key={x} x={x} y="-11" width="10" height="24" rx="5" fill="#D98A1F" stroke="#142136" strokeWidth="2.5" />
          ))}
          <text x="117" y="34" textAnchor="middle" fill="#FFFDF8" fontSize="19" fontWeight="800" fontFamily="Fraunces, serif">
            NOVEMBER
          </text>
          {['M', 'T', 'W', 'THU', 'F', 'S', 'S'].map((d, idx) => (
            <text
              key={idx}
              x={26 + idx * 30}
              y="76"
              textAnchor="middle"
              fill={idx === 3 ? '#C23B22' : '#64748B'}
              fontSize="10"
              fontWeight="800"
            >
              {d}
            </text>
          ))}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5, 6].map((col) => {
              const isFourthThu = row === 3 && col === 3;
              const cx = 26 + col * 30;
              const cy = 100 + row * 28;
              return (
                <g key={`${row}-${col}`}>
                  {isFourthThu ? (
                    <>
                      <circle
                        cx={cx}
                        cy={cy}
                        r="17"
                        fill="#C23B22"
                        fillOpacity="0.25"
                        className="animate-pulse-ring"
                        style={{ transformOrigin: `${cx}px ${cy}px` }}
                      />
                      <circle cx={cx} cy={cy} r="13" fill="#C23B22" stroke="#142136" strokeWidth="2.4" />
                      <text x={cx} y={cy + 4} textAnchor="middle" fill="#FFFDF8" fontSize="11" fontWeight="800">
                        4th
                      </text>
                    </>
                  ) : (
                    <circle cx={cx} cy={cy} r="4" fill="#CBD5E1" />
                  )}
                </g>
              );
            })
          )}
        </g>
      </g>

      {/* Swaying decorative corner maple leaf */}
      <g className="animate-wave-rock" style={{ transformOrigin: '92px 245px' }}>
        <path d="M92 222 L99 238 L115 236 L103 248 L110 264 L92 256 L74 264 L81 248 L69 236 L85 238 Z" fill="#D98A1F" stroke="#142136" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* Scene 3: First Feast 1621 — Warm flickering candlelight + rising platter steam + Myth or Fact banner */
function SceneFirstFeast() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="1621 First Thanksgiving Feast table with Myth or Fact emblem">
      <rect width="480" height="300" fill="#203328" />
      {/* Pulsing warm candlelit aura */}
      <circle cx="240" cy="145" r="145" fill="#F2B840" fillOpacity="0.18" className="animate-flame-flicker" style={{ transformOrigin: '240px 145px' }} />

      {/* Wooden harvest table */}
      <rect x="34" y="196" width="412" height="24" rx="6" fill="#7D4525" stroke="#142136" strokeWidth="3.5" />
      <rect x="64" y="220" width="22" height="65" fill="#5C3119" stroke="#142136" strokeWidth="3" />
      <rect x="394" y="220" width="22" height="65" fill="#5C3119" stroke="#142136" strokeWidth="3" />

      {/* Left flickering dinner candle */}
      <g transform="translate(52, 146)">
        <rect x="6" y="16" width="12" height="34" rx="2" fill="#FBF5E8" stroke="#142136" strokeWidth="2.4" />
        <path
          d="M12 0 C17 7 17 14 12 16 C7 14 7 7 12 0 Z"
          fill="#F8C652"
          stroke="#D9532F"
          strokeWidth="1.5"
          className="animate-flame-flicker"
          style={{ transformOrigin: '12px 15px' }}
        />
      </g>

      {/* Corn cobs */}
      <g transform="translate(94, 134)">
        <ellipse cx="32" cy="36" rx="16" ry="30" transform="rotate(-18 32 36)" fill="#F2B840" stroke="#142136" strokeWidth="3" />
        <path d="M18 52 Q6 64 26 66 Q44 64 46 48" fill="#3B7A57" stroke="#142136" strokeWidth="2.8" />
        <circle cx="28" cy="24" r="2.2" fill="#A16207" />
        <circle cx="36" cy="30" r="2.2" fill="#A16207" />
        <circle cx="26" cy="36" r="2.2" fill="#A16207" />
        <circle cx="34" cy="42" r="2.2" fill="#A16207" />
      </g>

      {/* Center seafood platter with rising savory steam */}
      <g transform="translate(182, 148)">
        <g stroke="#FFFDF8" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.55">
          <path d="M40 8 Q35 -4 40 -14" className="animate-heat-rise" style={{ animationDelay: '0s' }} />
          <path d="M58 4 Q53 -8 58 -18" className="animate-heat-rise" style={{ animationDelay: '0.5s' }} />
          <path d="M76 8 Q71 -4 76 -14" className="animate-heat-rise" style={{ animationDelay: '1s' }} />
        </g>
        <ellipse cx="58" cy="42" rx="56" ry="12" fill="#E2E8F0" stroke="#142136" strokeWidth="3" />
        <ellipse cx="58" cy="32" rx="34" ry="15" fill="#C23B22" stroke="#142136" strokeWidth="3" />
        <path d="M26 28 Q14 14 28 12 M90 28 Q102 14 88 12" stroke="#C23B22" strokeWidth="6" strokeLinecap="round" />
        <path d="M40 32 L76 32" stroke="#142136" strokeWidth="2" strokeDasharray="4 4" />
      </g>

      {/* Harvest Pumpkin */}
      <g transform="translate(328, 138)">
        <ellipse cx="44" cy="40" rx="34" ry="24" fill="#DF7126" stroke="#142136" strokeWidth="3" />
        <ellipse cx="44" cy="40" rx="18" ry="24" fill="#EB8736" stroke="#142136" strokeWidth="2.5" />
        <path d="M44 16 Q48 4 56 8" stroke="#2D6A4F" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>

      {/* Floating Myth or Fact Ribbon Banner */}
      <g transform="translate(110, 28)">
        <g className="animate-gentle-float">
          <rect width="260" height="62" rx="14" fill="#FFFDF8" stroke="#142136" strokeWidth="3.5" />
          <text x="130" y="27" textAnchor="middle" fill="#C23B22" fontSize="13" fontWeight="800" letterSpacing="1.5">
            PLYMOUTH · 1621
          </text>
          <text x="130" y="49" textAnchor="middle" fill="#142136" fontSize="22" fontWeight="800" fontFamily="Fraunces, serif">
            MYTH or FACT?
          </text>
        </g>
      </g>
    </svg>
  );
}

/* Scene 4: Pilgrim Hat with gleaming light-sweep buckle & bobbing question mark */
function ScenePilgrimHat() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Pilgrim hat with a glowing silver buckle myth">
      <defs>
        <clipPath id="buckleClip">
          <rect x="212" y="168" width="56" height="44" rx="8" />
        </clipPath>
      </defs>
      <rect width="480" height="300" fill="#ECE2CE" />
      <rect x="20" y="20" width="440" height="260" rx="18" fill="none" stroke="#142136" strokeWidth="2" strokeDasharray="8 8" strokeOpacity="0.22" />

      {/* Ground shadow scaling softly with hat float */}
      <ellipse cx="240" cy="246" rx="115" ry="14" fill="#142136" fillOpacity="0.16" />

      {/* Animated Pilgrim Hat */}
      <g className="animate-gentle-float" style={{ transformOrigin: '240px 160px' }}>
        <ellipse cx="240" cy="206" rx="134" ry="26" fill="#232933" stroke="#142136" strokeWidth="4" />
        <path d="M158 202 L176 74 L304 74 L322 202 Q240 220 158 202 Z" fill="#2D3542" stroke="#142136" strokeWidth="4" strokeLinejoin="round" />
        <path d="M162 174 Q240 192 318 174 L322 200 Q240 218 158 200 Z" fill="#8C3B2B" stroke="#142136" strokeWidth="3" />

        {/* Golden Buckle with Animated Metallic Glint Sweep */}
        <g>
          <rect x="212" y="168" width="56" height="44" rx="8" fill="#F2C94C" stroke="#142136" strokeWidth="3.5" />
          <g clipPath="url(#buckleClip)">
            <rect
              x="212"
              y="162"
              width="22"
              height="56"
              fill="#FFFFFF"
              fillOpacity="0.65"
              className="animate-shimmer-sweep"
            />
          </g>
          <rect x="224" y="179" width="32" height="22" rx="3" fill="#2D3542" stroke="#142136" strokeWidth="2.5" />
          <line x1="224" y1="190" x2="244" y2="190" stroke="#F2C94C" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Sparkle beside buckle */}
        <path
          d="M282 154 L285 161 L292 164 L285 167 L282 174 L279 167 L272 164 L279 161 Z"
          fill="#F2C94C"
          className="animate-sparkle"
          style={{ transformOrigin: '282px 164px' }}
        />
      </g>

      {/* Independent bobbing Question Mark Badge */}
      <g className="animate-gentle-float-alt" style={{ transformOrigin: '356px 96px' }}>
        <circle cx="356" cy="96" r="30" fill="#C23B22" stroke="#142136" strokeWidth="3.5" />
        <text x="356" y="107" textAnchor="middle" fill="#FFFDF8" fontSize="32" fontWeight="800" fontFamily="Fraunces, serif">
          ?
        </text>
      </g>
    </svg>
  );
}

/* Scene 5: Golden Y-shaped Wishbone with rotating magic rays & rhythmic pull arrows */
function SceneWishbone() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Glowing golden Thanksgiving wishbone">
      <defs>
        <radialGradient id="wishGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#324B72" />
          <stop offset="100%" stopColor="#132238" />
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="url(#wishGlow)" />

      {/* Slowly rotating golden magic starburst rays */}
      <g className="animate-slow-spin" style={{ transformOrigin: '240px 150px' }} opacity="0.16">
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <rect
            key={deg}
            x="232"
            y="18"
            width="16"
            height="264"
            rx="8"
            fill="#F2B840"
            transform={`rotate(${deg} 240 150)`}
          />
        ))}
      </g>

      <circle cx="240" cy="150" r="88" fill="#F2B840" fillOpacity="0.16" />

      {/* Rhythmic outward pulling arrows */}
      <g className="animate-pull-left" stroke="#F8D26E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M126 196 L78 196 M94 183 L78 196 L94 209" />
      </g>
      <g className="animate-pull-right" stroke="#F8D26E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M354 196 L402 196 M386 183 L402 196 L386 209" />
      </g>

      {/* Stylized Y-shaped Wishbone */}
      <g className="animate-gentle-float" style={{ transformOrigin: '240px 150px' }}>
        <path
          d="M240 58 C246 58 250 74 248 92 C246 116 286 176 312 222 C317 230 307 241 298 235 C274 204 252 152 240 124 C228 152 206 204 182 235 C173 241 163 230 168 222 C194 176 234 116 232 92 C230 74 234 58 240 58 Z"
          fill="#FFF4D1"
          stroke="#142136"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M240 42 L244 52 L254 56 L244 60 L240 70 L236 60 L226 56 L236 52 Z" fill="#F2B840" className="animate-sparkle" style={{ transformOrigin: '240px 56px' }} />
      </g>

      {/* Staggered twinkling stars */}
      <path d="M130 78 L133 87 L142 90 L133 93 L130 102 L127 93 L118 90 L127 87 Z" fill="#F8D26E" className="animate-sparkle" style={{ transformOrigin: '130px 90px', animationDelay: '0.3s' }} />
      <path d="M354 96 L357 104 L365 107 L357 110 L354 118 L351 110 L343 107 L351 104 Z" fill="#F8D26E" className="animate-sparkle" style={{ transformOrigin: '354px 107px', animationDelay: '1.1s' }} />
    </svg>
  );
}

/* Scene 6: Macy's Thanksgiving Day Parade — Independent floating balloons + falling parade confetti */
function SceneMacysParade() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Macy's Thanksgiving Day Parade balloons floating over New York City skyscrapers">
      <defs>
        <linearGradient id="nycSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72B0E6" />
          <stop offset="100%" stopColor="#E6F2FA" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#nycSky)" />

      {/* Drifting sky clouds behind Manhattan */}
      <g className="animate-cloud-drift" opacity="0.7">
        <ellipse cx="110" cy="48" rx="44" ry="15" fill="#FFFFFF" />
        <ellipse cx="385" cy="42" rx="48" ry="16" fill="#FFFFFF" />
      </g>

      {/* NYC Skyline silhouette */}
      <g fill="#2C425E" stroke="#142136" strokeWidth="2.5">
        <rect x="18" y="138" width="54" height="162" />
        <rect x="82" y="106" width="60" height="194" />
        <rect x="152" y="156" width="52" height="144" />
        <path d="M228 298 L228 118 L242 118 L242 92 L252 92 L256 64 L260 92 L270 92 L270 118 L284 118 L284 298 Z" />
        <rect x="302" y="136" width="58" height="164" />
        <rect x="372" y="114" width="76" height="186" />
      </g>
      {[30, 48, 96, 114, 316, 336, 390, 412].map((x, idx) => (
        <g key={x} fill="#F8D26E">
          <rect x={x} y={160 + (idx % 3) * 14} width="8" height="12" rx="1" />
          <rect x={x} y={190 + (idx % 2) * 16} width="8" height="12" rx="1" />
          <rect x={x} y={224} width="8" height="12" rx="1" />
        </g>
      ))}

      {/* Giant Cartoon Turkey Balloon (Phase 1 float) */}
      <g className="animate-gentle-float" style={{ transformOrigin: '160px 100px' }}>
        <line x1="158" y1="138" x2="144" y2="275" stroke="#142136" strokeWidth="1.8" strokeDasharray="4 4" />
        <g transform="translate(86, 44)">
          <ellipse cx="76" cy="54" rx="58" ry="38" fill="#C23B22" stroke="#142136" strokeWidth="3.5" />
          <ellipse cx="64" cy="40" rx="22" ry="10" fill="#E96D5B" fillOpacity="0.6" />
          <circle cx="122" cy="42" r="22" fill="#D98A1F" stroke="#142136" strokeWidth="3.2" />
          <circle cx="128" cy="38" r="4" fill="#142136" />
          <path d="M142 42 L156 47 L142 52 Z" fill="#F8D26E" stroke="#142136" strokeWidth="2.5" />
        </g>
      </g>

      {/* Giant Star Balloon (Phase 2 opposing sway float) */}
      <g className="animate-gentle-float-alt" style={{ transformOrigin: '336px 96px' }}>
        <line x1="336" y1="146" x2="348" y2="275" stroke="#142136" strokeWidth="1.8" strokeDasharray="4 4" />
        <g transform="translate(290, 52)">
          <path d="M46 6 L58 34 L88 38 L66 58 L72 88 L46 74 L20 88 L26 58 L4 38 L34 34 Z" fill="#F2B840" stroke="#142136" strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="38" cy="48" r="3" fill="#142136" />
          <circle cx="54" cy="48" r="3" fill="#142136" />
          <path d="M40 58 Q46 64 52 58" stroke="#142136" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      </g>

      {/* Drifting festive parade confetti */}
      <rect x="74" y="24" width="8" height="5" rx="1" fill="#C23B22" className="animate-leaf-drift" style={{ animationDelay: '0s', animationDuration: '4.6s' }} />
      <rect x="236" y="18" width="9" height="5" rx="1" fill="#F2B840" className="animate-leaf-drift" style={{ animationDelay: '1.5s', animationDuration: '5.2s' }} />
      <rect x="416" y="22" width="8" height="5" rx="1" fill="#2D6A4F" className="animate-leaf-drift" style={{ animationDelay: '2.8s', animationDuration: '4.9s' }} />

      {/* Parade avenue */}
      <rect x="0" y="266" width="480" height="34" fill="#142136" />
    </svg>
  );
}

/* Scene 7: American Football Stadium + Sweeping Floodlights & Arcing Football */
function SceneFootball() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="American football flying over a Thanksgiving stadium field">
      <rect width="480" height="150" fill="#162B47" />

      {/* Sweeping Stadium Searchlight Beams */}
      <g className="animate-spotlight-left" style={{ transformOrigin: '80px 56px' }}>
        <polygon points="60,56 100,56 190,190 20,190" fill="#FDE68A" fillOpacity="0.16" />
      </g>
      <g className="animate-spotlight-right" style={{ transformOrigin: '400px 56px' }}>
        <polygon points="380,56 420,56 460,190 290,190" fill="#FDE68A" fillOpacity="0.16" />
      </g>

      {/* Floodlight Towers */}
      <g>
        <line x1="80" y1="150" x2="80" y2="48" stroke="#94A3B8" strokeWidth="5" />
        <rect x="56" y="34" width="48" height="22" rx="4" fill="#FFFDF8" stroke="#142136" strokeWidth="2.5" />
        <line x1="400" y1="150" x2="400" y2="48" stroke="#94A3B8" strokeWidth="5" />
        <rect x="376" y="34" width="48" height="22" rx="4" fill="#FFFDF8" stroke="#142136" strokeWidth="2.5" />
      </g>

      {/* Field Goal Posts */}
      <path d="M240 165 L240 120 M198 120 L282 120 M198 120 L198 62 M282 120 L282 62" stroke="#F2B840" strokeWidth="6" strokeLinecap="round" fill="none" />

      {/* Green turf with yard lines */}
      <rect x="0" y="150" width="480" height="150" fill="#2D6A4F" />
      <rect x="0" y="176" width="480" height="36" fill="#255A42" />
      <rect x="0" y="246" width="480" height="36" fill="#255A42" />
      {[80, 160, 240, 320, 400].map((x) => (
        <line key={x} x1={x} y1="150" x2={x} y2="300" stroke="#FFFDF8" strokeWidth="2.5" strokeOpacity="0.6" />
      ))}

      {/* Arcing Leather American Football with speed streaks */}
      <g className="animate-football-arc" style={{ transformOrigin: '240px 160px' }}>
        <g stroke="#FFFDF8" strokeWidth="3" strokeLinecap="round" opacity="0.55">
          <line x1="110" y1="184" x2="144" y2="176" />
          <line x1="122" y1="200" x2="152" y2="192" />
        </g>
        <g transform="translate(240, 160)">
          <ellipse cx="0" cy="0" rx="84" ry="48" fill="#8D4520" stroke="#142136" strokeWidth="4.5" />
          <path d="M-54 -36 Q-46 0 -54 36" stroke="#FFFDF8" strokeWidth="8" fill="none" />
          <path d="M54 -36 Q46 0 54 36" stroke="#FFFDF8" strokeWidth="8" fill="none" />
          <line x1="-28" y1="-6" x2="28" y2="-6" stroke="#FFFDF8" strokeWidth="5" strokeLinecap="round" />
          {[-20, -10, 0, 10, 20].map((lx) => (
            <line key={lx} x1={lx} y1="-15" x2={lx} y2="3" stroke="#FFFDF8" strokeWidth="4" strokeLinecap="round" />
          ))}
        </g>
      </g>
    </svg>
  );
}

/* Scene 8: White House Presidential Pardon Podium + Press Camera Flashes */
function SceneWhiteHousePardon() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="White House portico and Presidential Pardon podium">
      <rect width="480" height="300" fill="#DCEAF7" />

      {/* Soft drifting clouds */}
      <g className="animate-cloud-drift" opacity="0.75">
        <ellipse cx="96" cy="40" rx="40" ry="13" fill="#FFFFFF" />
        <ellipse cx="384" cy="46" rx="46" ry="15" fill="#FFFFFF" />
      </g>

      {/* Rose Garden Lawn */}
      <rect x="0" y="220" width="480" height="80" fill="#3A7D56" />

      {/* White House facade */}
      <rect x="64" y="64" width="352" height="162" fill="#FFFDF8" stroke="#142136" strokeWidth="3.5" />
      <path d="M138 64 L240 22 L342 64 Z" fill="#F8FAFC" stroke="#142136" strokeWidth="3.5" strokeLinejoin="round" />
      {[156, 206, 274, 324].map((x) => (
        <rect key={x} x={x - 9} y="64" width="18" height="160" fill="#F1F5F9" stroke="#142136" strokeWidth="2.5" />
      ))}

      {/* Red Carpet */}
      <polygon points="180,224 300,224 348,300 132,300" fill="#C23B22" stroke="#142136" strokeWidth="3" />

      {/* Press Gallery Camera Flashes */}
      <g className="animate-camera-flash" style={{ transformOrigin: '108px 180px', animationDelay: '0.2s' }}>
        <path d="M108 164 L112 176 L124 180 L112 184 L108 196 L104 184 L92 180 L104 176 Z" fill="#FFFFFF" />
      </g>
      <g className="animate-camera-flash" style={{ transformOrigin: '374px 168px', animationDelay: '1.4s' }}>
        <path d="M374 152 L378 164 L390 168 L378 172 L374 184 L370 172 L358 168 L370 164 Z" fill="#FFFFFF" />
      </g>

      {/* Presidential Podium & Glowing Gold Seal */}
      <g className="animate-gentle-float" style={{ transformOrigin: '240px 210px' }}>
        <rect x="192" y="156" width="96" height="92" rx="6" fill="#1B3B6F" stroke="#142136" strokeWidth="3.5" />
        <rect x="180" y="146" width="120" height="16" rx="4" fill="#5D331B" stroke="#142136" strokeWidth="3" />
        <path d="M214 146 Q214 126 226 128" stroke="#142136" strokeWidth="3" fill="none" />
        <circle cx="228" cy="128" r="5" fill="#334155" stroke="#142136" strokeWidth="2" />
        <path d="M266 146 Q266 126 254 128" stroke="#142136" strokeWidth="3" fill="none" />
        <circle cx="252" cy="128" r="5" fill="#334155" stroke="#142136" strokeWidth="2" />
        <circle cx="240" cy="202" r="24" fill="#F2B840" stroke="#142136" strokeWidth="3" />
        <text x="240" y="199" textAnchor="middle" fill="#142136" fontSize="9" fontWeight="800">
          OFFICIAL
        </text>
        <text x="240" y="211" textAnchor="middle" fill="#142136" fontSize="10" fontWeight="800">
          PARDON
        </text>
      </g>
    </svg>
  );
}

/* Scene 9: Visual Idioms — Sparkling Frost Cube + Cozy Steaming Pie Plate */
function SceneIdiomsColdStuffed() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Visual comic illustration of the idioms quit cold turkey and to be stuffed">
      <rect x="0" y="0" width="240" height="300" fill="#D9EFFC" />
      <rect x="240" y="0" width="240" height="300" fill="#F9E9D0" />
      <line x1="240" y1="0" x2="240" y2="300" stroke="#142136" strokeWidth="4" />

      {/* Left panel: COLD TURKEY ice cube + twinkling frost sparkles */}
      <g className="animate-gentle-float" style={{ transformOrigin: '120px 150px' }}>
        <rect x="58" y="88" width="124" height="124" rx="22" fill="#A5DCF8" fillOpacity="0.88" stroke="#142136" strokeWidth="3.5" />
        <path d="M76 108 L104 108 M76 108 L76 136" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <polygon points="104,116 136,116 154,134 154,166 136,184 104,184 86,166 86,134" fill="#C23B22" stroke="#142136" strokeWidth="3" />
        <text x="120" y="156" textAnchor="middle" fill="#FFFDF8" fontSize="19" fontWeight="800">
          STOP!
        </text>
      </g>
      <path d="M44 74 L47 82 L55 85 L47 88 L44 96 L41 88 L33 85 L41 82 Z" fill="#FFFFFF" className="animate-sparkle" style={{ transformOrigin: '44px 85px' }} />
      <path d="M196 198 L199 205 L206 208 L199 211 L196 218 L193 211 L186 208 L193 205 Z" fill="#FFFFFF" className="animate-sparkle" style={{ transformOrigin: '196px 208px', animationDelay: '0.8s' }} />
      <text x="120" y="256" textAnchor="middle" fill="#142136" fontSize="16" fontWeight="800" fontFamily="Fraunces, serif">
        “Cold Turkey”
      </text>

      {/* Right panel: STUFFED plate with warm rising aroma steam */}
      <g stroke="#C23B22" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M332 92 Q326 78 332 66" className="animate-heat-rise" style={{ animationDelay: '0s' }} />
        <path d="M360 82 Q354 68 360 56" className="animate-heat-rise" style={{ animationDelay: '0.5s' }} />
        <path d="M388 92 Q382 78 388 66" className="animate-heat-rise" style={{ animationDelay: '1s' }} />
      </g>
      <g className="animate-wave-rock" style={{ transformOrigin: '360px 155px' }}>
        <ellipse cx="360" cy="182" rx="76" ry="22" fill="#FFFDF8" stroke="#142136" strokeWidth="3.5" />
        <path d="M300 176 Q360 92 420 176 Z" fill="#D98A1F" stroke="#142136" strokeWidth="3.5" />
        <circle cx="360" cy="112" r="14" fill="#FFFDF8" stroke="#142136" strokeWidth="2.8" />
        <circle cx="360" cy="100" r="6" fill="#C23B22" stroke="#142136" strokeWidth="2" />
        <line x1="274" y1="126" x2="274" y2="206" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="446" y1="126" x2="446" y2="206" stroke="#475569" strokeWidth="4.5" strokeLinecap="round" />
      </g>
      <text x="360" y="256" textAnchor="middle" fill="#142136" fontSize="16" fontWeight="800" fontFamily="Fraunces, serif">
        “I’m Stuffed!”
      </text>
    </svg>
  );
}

/* Scene 10: GRAND FINALE ×2 — Crossing Theatrical Stage Spotlights & Spinning Gold Emblem */
function SceneTalkTurkeyFinale() {
  return (
    <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Final round double points spotlight for the idiom Talk Turkey">
      <rect width="480" height="300" fill="#101E33" />

      {/* Sweeping Crossing Stage Spotlights */}
      <g className="animate-spotlight-left" style={{ transformOrigin: '120px 0px' }}>
        <polygon points="80,0 160,0 310,300 110,300" fill="#F2B840" fillOpacity="0.16" />
      </g>
      <g className="animate-spotlight-right" style={{ transformOrigin: '360px 0px' }}>
        <polygon points="320,0 400,0 370,300 170,300" fill="#F2B840" fillOpacity="0.16" />
      </g>

      {/* Speech Bubble Boardroom Graphic */}
      <g className="animate-gentle-float" style={{ transformOrigin: '183px 135px' }}>
        <rect x="58" y="72" width="234" height="114" rx="20" fill="#FFFDF8" stroke="#142136" strokeWidth="4" />
        <polygon points="112,186 138,186 104,216" fill="#FFFDF8" stroke="#142136" strokeWidth="4" strokeLinejoin="round" />
        <text x="175" y="114" textAnchor="middle" fill="#C23B22" fontSize="13" fontWeight="800" letterSpacing="1.6">
          GRAND FINALE
        </text>
        <text x="175" y="148" textAnchor="middle" fill="#142136" fontSize="28" fontWeight="800" fontFamily="Fraunces, serif">
          “Talk Turkey!”
        </text>
        <text x="175" y="170" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">
          Direct · Honest · Straight to business
        </text>
      </g>

      {/* Golden ×2 Multiplier Emblem with rotating dashed halo & pulse ring */}
      <g transform="translate(362, 134)">
        <circle cx="0" cy="0" r="64" fill="#F2B840" fillOpacity="0.22" className="animate-pulse-ring" />
        <circle cx="0" cy="0" r="56" fill="#F2B840" stroke="#142136" strokeWidth="4.5" />
        <circle
          cx="0"
          cy="0"
          r="46"
          fill="none"
          stroke="#142136"
          strokeWidth="2.2"
          strokeDasharray="6 6"
          className="animate-slow-spin"
        />
        <text x="0" y="10" textAnchor="middle" fill="#142136" fontSize="38" fontWeight="800" fontFamily="JetBrains Mono, monospace">
          ×2
        </text>
        <text x="0" y="30" textAnchor="middle" fill="#142136" fontSize="10" fontWeight="800">
          POINTS
        </text>
      </g>

      {/* Stage sparkles */}
      <path d="M36 52 L39 59 L46 62 L39 65 L36 72 L33 65 L26 62 L33 59 Z" fill="#F8D26E" className="animate-sparkle" style={{ transformOrigin: '36px 62px' }} />
      <path d="M444 64 L447 71 L454 74 L447 77 L444 84 L441 77 L434 74 L441 71 Z" fill="#F8D26E" className="animate-sparkle" style={{ transformOrigin: '444px 74px', animationDelay: '0.9s' }} />

      {/* Bottom stage floor */}
      <rect x="0" y="254" width="480" height="46" fill="#0B1524" />
      <line x1="0" y1="254" x2="480" y2="254" stroke="#F2B840" strokeWidth="3" />
    </svg>
  );
}
