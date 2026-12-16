import type { BarnabyEmotion } from '../game/types';

interface BarnabyCharacterProps {
  emotion: BarnabyEmotion;
  size?: number;
  parachuting?: boolean;
  className?: string;
}

export function BarnabyCharacter({
  emotion,
  size = 140,
  parachuting = false,
  className = '',
}: BarnabyCharacterProps) {
  const isHopping =
    !parachuting &&
    (emotion === 'happy' || emotion === 'triumphant' || emotion === 'excited');

  const bodyAnimClass = parachuting
    ? 'animate-parachute-sway'
    : emotion === 'panicking'
      ? 'animate-barnaby-shake'
      : isHopping
        ? 'animate-barnaby-hop'
        : emotion === 'nervous'
          ? 'animate-barnaby-nervous'
          : 'animate-barnaby-bob';

  const tailAnimClass =
    emotion === 'happy' || emotion === 'triumphant' || emotion === 'panicking'
      ? 'animate-tail-flare'
      : 'animate-tail-breathe';

  const leftWingAnim =
    parachuting || emotion === 'panicking'
      ? 'animate-wing-panic-left'
      : emotion === 'happy' || emotion === 'triumphant' || emotion === 'excited'
        ? 'animate-wing-flap-left'
        : '';

  const rightWingAnim =
    parachuting || emotion === 'panicking'
      ? 'animate-wing-panic-right'
      : emotion === 'happy' || emotion === 'triumphant' || emotion === 'excited'
        ? 'animate-wing-flap-right'
        : '';

  const staticWingAngle = emotion === 'nervous' ? 10 : 0;

  return (
    <svg
      width={size}
      height={parachuting ? Math.round(size * 1.25) : size}
      viewBox={parachuting ? '0 -58 180 230' : '0 0 180 172'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none overflow-visible ${className}`}
      role="img"
      aria-label={`Barnaby the Turkey feeling ${parachuting ? 'parachuting to safety' : emotion}`}
      data-emotion={emotion}
    >
      {/* Dynamic ground shadow decoupled from body so it scales inversely when Barnaby hops */}
      {!parachuting && (
        <ellipse
          cx="90"
          cy="160"
          rx="40"
          ry="7"
          fill="#142136"
          fillOpacity="0.15"
          className={isHopping ? 'animate-shadow-hop' : ''}
          style={{ transformOrigin: '90px 160px' }}
        />
      )}

      <g className={bodyAnimClass} style={{ transformOrigin: '90px 110px' }}>
        {/* Parachute canopy for the comedic ending */}
        {parachuting && (
          <g>
            <line x1="32" y1="-8" x2="66" y2="66" stroke="#142136" strokeWidth="2" />
            <line x1="68" y1="-10" x2="78" y2="64" stroke="#142136" strokeWidth="2" />
            <line x1="112" y1="-10" x2="102" y2="64" stroke="#142136" strokeWidth="2" />
            <line x1="148" y1="-8" x2="114" y2="66" stroke="#142136" strokeWidth="2" />
            <path
              d="M22 -6 C28 -54 152 -54 158 -6 C138 -16 118 -12 108 -6 C98 -16 82 -16 72 -6 C62 -12 42 -16 22 -6 Z"
              fill="#C23B22"
              stroke="#142136"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M55 -41 C65 -48 115 -48 125 -41 L108 -6 C98 -16 82 -16 72 -6 Z"
              fill="#F6F1E7"
              stroke="#142136"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M78 -47 C86 -49 94 -49 102 -47 L96 -11 L84 -11 Z"
              fill="#D98A1F"
            />
          </g>
        )}

        {/* Animated Tail Feather Fan (7 layered autumn feathers breathing / flaring) */}
        <g className={tailAnimClass} style={{ transformOrigin: '90px 108px' }}>
          {[
            { angle: -54, fill: '#B63A22', tip: '#F3B64B' },
            { angle: -36, fill: '#D98A1F', tip: '#FCE3A4' },
            { angle: -18, fill: '#8E351B', tip: '#E79A31' },
            { angle: 0, fill: '#C23B22', tip: '#F7C96B' },
            { angle: 18, fill: '#8E351B', tip: '#E79A31' },
            { angle: 36, fill: '#D98A1F', tip: '#FCE3A4' },
            { angle: 54, fill: '#B63A22', tip: '#F3B64B' },
          ].map((f, idx) => (
            <g key={idx} transform={`rotate(${f.angle} 90 108)`}>
              <path
                d="M90 108 C75 74 74 28 90 18 C106 28 105 74 90 108 Z"
                fill={f.fill}
                stroke="#142136"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M90 22 C83 30 82 40 90 44 C98 40 97 30 90 22 Z"
                fill={f.tip}
              />
            </g>
          ))}
        </g>

        {/* Legs & feet */}
        <g stroke="#142136" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M74 138 L72 154 M72 154 L60 156 M72 154 L72 159 M72 154 L82 156" stroke="#D98A1F" strokeWidth="5.5" />
          <path d="M74 138 L72 154 M72 154 L60 156 M72 154 L72 159 M72 154 L82 156" stroke="#142136" strokeWidth="2.2" />
          <path d="M106 138 L108 154 M108 154 L98 156 M108 154 L108 159 M108 154 L120 156" stroke="#D98A1F" strokeWidth="5.5" />
          <path d="M106 138 L108 154 M108 154 L98 156 M108 154 L108 159 M108 154 L120 156" stroke="#142136" strokeWidth="2.2" />
        </g>

        {/* Plump body */}
        <ellipse
          cx="90"
          cy="112"
          rx="42"
          ry="34"
          fill="#6E3B23"
          stroke="#142136"
          strokeWidth="3.5"
        />
        <ellipse cx="90" cy="117" rx="28" ry="22" fill="#8A4E31" />
        <path
          d="M72 115 Q78 122 84 115 Q90 122 96 115 Q102 122 108 115"
          stroke="#592E19"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Independently Animated Left & Right Wings */}
        <g
          className={leftWingAnim}
          style={{
            transformOrigin: '54px 104px',
            transform: leftWingAnim ? undefined : `rotate(${staticWingAngle}deg)`,
          }}
        >
          <path
            d="M52 96 C32 100 28 124 46 132 C56 136 60 122 57 108 Z"
            fill="#5C2F1B"
            stroke="#142136"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
        <g
          className={rightWingAnim}
          style={{
            transformOrigin: '126px 104px',
            transform: rightWingAnim ? undefined : `rotate(${-staticWingAngle}deg)`,
          }}
        >
          <path
            d="M128 96 C148 100 152 124 134 132 C124 136 120 122 123 108 Z"
            fill="#5C2F1B"
            stroke="#142136"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>

        {/* Presidential Pardon Ribbon & Gold Medal when triumphant */}
        {emotion === 'triumphant' && (
          <g>
            <path d="M76 86 L90 118 L104 86" stroke="#1B498A" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M76 86 L90 118 L104 86" stroke="#C23B22" strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="90" cy="120" r="11.5" fill="#F2B840" stroke="#142136" strokeWidth="2.8" />
            <path
              d="M90 113 L92.2 117.6 L97.2 118.3 L93.6 121.8 L94.4 126.7 L90 124.4 L85.6 126.7 L86.4 121.8 L82.8 118.3 L87.8 117.6 Z"
              fill="#FFF4D1"
              stroke="#142136"
              strokeWidth="1.2"
            />
          </g>
        )}

        {/* Head & neck */}
        <circle
          cx="90"
          cy="72"
          r="26"
          fill="#7D4327"
          stroke="#142136"
          strokeWidth="3.5"
        />
        {/* Animated Head Feather Tuft */}
        <path
          d="M86 46 C84 36 92 34 92 45 C95 36 102 38 97 47"
          fill="#C23B22"
          stroke="#142136"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-wattle-sway"
          style={{ transformOrigin: '92px 47px' }}
        />

        {/* Mini festive bowtie (when not wearing triumphant medal) */}
        {emotion !== 'triumphant' && (
          <g>
            <path
              d="M78 96 L90 101 L78 106 Z M102 96 L90 101 L102 106 Z"
              fill="#1E3A5F"
              stroke="#142136"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="90" cy="101" r="3.5" fill="#D98A1F" stroke="#142136" strokeWidth="2" />
          </g>
        )}

        {/* Swaying Red Wattle (secondary motion) */}
        <path
          d={
            emotion === 'panicking'
              ? 'M96 81 C106 84 109 98 100 101 C93 102 92 92 94 84 Z'
              : 'M95 81 C103 86 103 99 95 100 C89 100 90 89 93 83 Z'
          }
          fill="#D63626"
          stroke="#142136"
          strokeWidth="2.6"
          className="animate-wattle-sway"
          style={{ transformOrigin: '95px 81px' }}
        />

        {/* Eyes per emotion (with natural blinking on calm/excited/nervous) */}
        {emotion === 'happy' || emotion === 'triumphant' ? (
          <g stroke="#142136" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M72 69 Q79 61 85 69" />
            <path d="M95 69 Q101 61 108 69" />
            <circle cx="69" cy="77" r="4.5" fill="#E96D5B" stroke="none" opacity="0.6" />
            <circle cx="111" cy="77" r="4.5" fill="#E96D5B" stroke="none" opacity="0.6" />
          </g>
        ) : emotion === 'panicking' ? (
          <g>
            <circle cx="78" cy="68" r="9.5" fill="#FFFFFF" stroke="#142136" strokeWidth="3" />
            <circle cx="102" cy="68" r="9.5" fill="#FFFFFF" stroke="#142136" strokeWidth="3" />
            <circle cx="78" cy="68" r="2.8" fill="#142136" />
            <circle cx="102" cy="68" r="2.8" fill="#142136" />
            <path d="M68 57 L84 53" stroke="#142136" strokeWidth="3" strokeLinecap="round" />
            <path d="M112 57 L96 53" stroke="#142136" strokeWidth="3" strokeLinecap="round" />
            {/* Falling animated sweat drops */}
            <path
              d="M55 60 C55 60 49 69 55 72 C61 69 55 60 55 60 Z"
              fill="#60B5F7"
              stroke="#142136"
              strokeWidth="2"
              className="animate-sweat-fall"
            />
            <path
              d="M126 55 C126 55 121 62 126 65 C131 62 126 55 126 55 Z"
              fill="#60B5F7"
              stroke="#142136"
              strokeWidth="2"
              className="animate-sweat-fall"
              style={{ animationDelay: '0.52s' }}
            />
          </g>
        ) : emotion === 'nervous' ? (
          <g>
            <g className="animate-barnaby-blink" style={{ transformOrigin: '90px 69px' }}>
              <circle cx="78" cy="69" r="8" fill="#FFFFFF" stroke="#142136" strokeWidth="2.8" />
              <circle cx="102" cy="69" r="8" fill="#FFFFFF" stroke="#142136" strokeWidth="2.8" />
              <circle cx="75" cy="70" r="3.6" fill="#142136" />
              <circle cx="99" cy="70" r="3.6" fill="#142136" />
              <circle cx="74" cy="68" r="1.2" fill="#FFFFFF" />
              <circle cx="98" cy="68" r="1.2" fill="#FFFFFF" />
            </g>
            <path d="M70 59 L84 57" stroke="#142136" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M110 59 L96 57" stroke="#142136" strokeWidth="2.8" strokeLinecap="round" />
            <path
              d="M123 62 C123 62 119 69 123 71 C127 69 123 62 123 62 Z"
              fill="#60B5F7"
              stroke="#142136"
              strokeWidth="1.8"
              className="animate-sweat-fall"
              style={{ animationDuration: '1.6s' }}
            />
          </g>
        ) : emotion === 'excited' ? (
          <g>
            <g className="animate-barnaby-blink" style={{ transformOrigin: '90px 68px' }}>
              <circle cx="78" cy="68" r="8.5" fill="#FFFFFF" stroke="#142136" strokeWidth="2.8" />
              <circle cx="102" cy="68" r="8.5" fill="#FFFFFF" stroke="#142136" strokeWidth="2.8" />
              <circle cx="80" cy="67" r="4.6" fill="#142136" />
              <circle cx="104" cy="67" r="4.6" fill="#142136" />
              <circle cx="81.5" cy="65.2" r="1.9" fill="#FFFFFF" />
              <circle cx="105.5" cy="65.2" r="1.9" fill="#FFFFFF" />
            </g>
            <path d="M70 56 Q78 52 85 57" stroke="#142136" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d="M95 57 Q102 52 110 56" stroke="#142136" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          /* calm */
          <g>
            <g className="animate-barnaby-blink" style={{ transformOrigin: '90px 69px' }}>
              <circle cx="78" cy="69" r="7.5" fill="#FFFFFF" stroke="#142136" strokeWidth="2.8" />
              <circle cx="102" cy="69" r="7.5" fill="#FFFFFF" stroke="#142136" strokeWidth="2.8" />
              <circle cx="79" cy="69" r="3.9" fill="#142136" />
              <circle cx="103" cy="69" r="3.9" fill="#142136" />
              <circle cx="80.5" cy="67.5" r="1.4" fill="#FFFFFF" />
              <circle cx="104.5" cy="67.5" r="1.4" fill="#FFFFFF" />
            </g>
            <path d="M71 58 Q78 56 84 58" stroke="#142136" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M96 58 Q102 56 109 58" stroke="#142136" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        )}

        {/* Beak per emotion */}
        {emotion === 'panicking' ? (
          <g>
            <path
              d="M82 77 L98 77 L90 93 Z"
              fill="#F3A628"
              stroke="#142136"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <ellipse cx="90" cy="84" rx="4.5" ry="5" fill="#7B1D1D" stroke="#142136" strokeWidth="2" />
          </g>
        ) : emotion === 'happy' || emotion === 'triumphant' || emotion === 'excited' ? (
          <g>
            <path
              d="M81 76 L99 76 L90 89 Z"
              fill="#F3A628"
              stroke="#142136"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M84 80 Q90 85 96 80" stroke="#142136" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </g>
        ) : emotion === 'nervous' ? (
          <g>
            <path
              d="M82 77 L98 77 L90 88 Z"
              fill="#F3A628"
              stroke="#142136"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M84 82 L88 80 L92 82 L96 80" stroke="#142136" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          <path
            d="M82 76 L98 76 L90 88 Z"
            fill="#F3A628"
            stroke="#142136"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        )}

        {/* Staggered Golden Sparkles on happy / excited / triumphant */}
        {(emotion === 'triumphant' || emotion === 'excited' || emotion === 'happy') && (
          <g>
            <path
              d="M36 42 L39 48 L45 51 L39 54 L36 60 L33 54 L27 51 L33 48 Z"
              fill="#F2B840"
              className="animate-sparkle"
              style={{ transformOrigin: '36px 51px' }}
            />
            <path
              d="M144 36 L146.5 41 L151.5 43.5 L146.5 46 L144 51 L141.5 46 L136.5 43.5 L141.5 41 Z"
              fill="#F2B840"
              className="animate-sparkle"
              style={{ transformOrigin: '144px 43.5px', animationDelay: '0.65s' }}
            />
            {emotion === 'triumphant' && (
              <path
                d="M90 10 L92 15 L97 17 L92 19 L90 24 L88 19 L83 17 L88 15 Z"
                fill="#F8D26E"
                className="animate-sparkle"
                style={{ transformOrigin: '90px 17px', animationDelay: '1.1s' }}
              />
            )}
          </g>
        )}
      </g>
    </svg>
  );
}
