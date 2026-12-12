import React from 'react';

export function PigIllustration({ type = 'happy', className = 'w-28 h-28', silhouette = false }) {
  const uid = React.useId().replace(/:/g, '');

  if (silhouette) {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <path
          d="M28 40 C20 18, 42 14, 48 28 C52 26, 68 26, 72 28 C78 14, 100 18, 92 40 C100 50, 103 65, 98 78 C91 96, 77 102, 60 102 C43 102, 29 96, 22 78 C17 65, 20 50, 28 40 Z"
          fill="#f2c6d8"
          opacity="0.65"
        />
        <text
          x="60"
          y="72"
          textAnchor="middle"
          fill="#d989ab"
          fontSize="30"
          fontWeight="800"
          fontFamily="Fredoka, sans-serif"
        >
          ?
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={`${type} pig`}>
      <defs>
        <radialGradient id={`skin-${uid}`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffdbe8" />
          <stop offset="65%" stopColor="#ffb8d2" />
          <stop offset="100%" stopColor="#ff9ec2" />
        </radialGradient>
        <radialGradient id={`snout-${uid}`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffc2d9" />
          <stop offset="100%" stopColor="#ff8cb8" />
        </radialGradient>
        <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe566" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Left Ear */}
      <path
        d="M28 46 C17 20, 40 12, 49 31 Z"
        fill={`url(#skin-${uid})`}
        stroke="#7a3e54"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M31 41 C25 26, 38 22, 44 33 Z" fill="#ff8bb7" />

      {/* Right Ear */}
      <path
        d="M92 46 C103 20, 80 12, 71 31 Z"
        fill={`url(#skin-${uid})`}
        stroke="#7a3e54"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M89 41 C95 26, 82 22, 76 33 Z" fill="#ff8bb7" />

      {/* Chubby Head */}
      <ellipse
        cx="60"
        cy="66"
        rx="41"
        ry="36"
        fill={`url(#skin-${uid})`}
        stroke="#7a3e54"
        strokeWidth="2.8"
      />

      {/* Soft Gloss Highlight on Forehead */}
      <ellipse
        cx="46"
        cy="42"
        rx="12"
        ry="5"
        transform="rotate(-18 46 42)"
        fill="#ffffff"
        opacity="0.45"
      />

      {/* Rosy Cheeks */}
      {type !== 'cool' && (
        <>
          <ellipse
            cx="31"
            cy="72"
            rx={type === 'shy' ? 10 : 7.5}
            ry={type === 'shy' ? 6 : 4.5}
            fill="#ff6b9d"
            opacity={type === 'shy' ? 0.65 : 0.4}
          />
          <ellipse
            cx="89"
            cy="72"
            rx={type === 'shy' ? 10 : 7.5}
            ry={type === 'shy' ? 6 : 4.5}
            fill="#ff6b9d"
            opacity={type === 'shy' ? 0.65 : 0.4}
          />
        </>
      )}

      {/* Shy Blush Lines */}
      {type === 'shy' && (
        <g stroke="#ff4785" strokeWidth="1.6" strokeLinecap="round" opacity="0.7">
          <line x1="26" y1="74" x2="29" y2="70" />
          <line x1="31" y1="74" x2="34" y2="70" />
          <line x1="86" y1="74" x2="89" y2="70" />
          <line x1="91" y1="74" x2="94" y2="70" />
        </g>
      )}

      {/* Snout */}
      <ellipse
        cx="60"
        cy="73"
        rx="16"
        ry="11.5"
        fill={`url(#snout-${uid})`}
        stroke="#7a3e54"
        strokeWidth="2.4"
      />
      {/* Snout Highlight */}
      <ellipse cx="55" cy="67" rx="5" ry="2.2" fill="#ffffff" opacity="0.45" />
      {/* Nostrils */}
      <ellipse cx="53.5" cy="73" rx="2.4" ry="3.3" fill="#7a3e54" />
      <ellipse cx="66.5" cy="73" rx="2.4" ry="3.3" fill="#7a3e54" />

      {/* EYES & EXPRESSIONS */}
      {type === 'happy' && (
        <g>
          <path
            d="M34 59 Q40 51 46 59"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M74 59 Q80 51 86 59"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M52 89 Q60 96 68 89"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'sleepy' && (
        <g>
          <path
            d="M34 58 Q40 64 46 58"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M74 58 Q80 64 86 58"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="60" cy="90" rx="3.8" ry="4.5" fill="#ff759f" stroke="#5a2d42" strokeWidth="2.2" />
          {/* Zzz */}
          <text x="93" y="34" fill="#8b5cf6" fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
            Z
          </text>
          <text x="102" y="24" fill="#a78bfa" fontSize="10" fontWeight="800" fontFamily="Fredoka, sans-serif">
            z
          </text>
        </g>
      )}

      {type === 'angry' && (
        <g>
          {/* Furrowed Brows */}
          <path d="M33 49 L47 55" stroke="#5a2d42" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M87 49 L73 55" stroke="#5a2d42" strokeWidth="3.2" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="40" cy="59" r="4.5" fill="#5a2d42" />
          <circle cx="80" cy="59" r="4.5" fill="#5a2d42" />
          <circle cx="38.5" cy="57.5" r="1.5" fill="#ffffff" />
          <circle cx="78.5" cy="57.5" r="1.5" fill="#ffffff" />
          {/* Pouty frown */}
          <path
            d="M52 92 Q60 86 68 92"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Anger puff */}
          <path
            d="M93 34 L97 38 M97 34 L93 38"
            stroke="#ff4d6d"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'love' && (
        <g>
          {/* Heart Eyes */}
          <path
            d="M40 63 C40 63 32 58 32 53 C32 50 35 48 38 50 C39 51 40 52 40 52 C40 52 41 51 42 50 C45 48 48 50 48 53 C48 58 40 63 40 63 Z"
            fill="#ff2e79"
          />
          <path
            d="M80 63 C80 63 72 58 72 53 C72 50 75 48 78 50 C79 51 80 52 80 52 C80 52 81 51 82 50 C85 48 88 50 88 53 C88 58 80 63 80 63 Z"
            fill="#ff2e79"
          />
          {/* Kissy smile */}
          <path
            d="M54 89 Q58 92 60 89 Q62 92 66 89"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Floating mini heart */}
          <path
            d="M100 32 C100 32 95 28 95 25 C95 23 97 22 99 23 C99.6 23.5 100 24 100 24 C100 24 100.4 23.5 101 23 C103 22 105 23 105 25 C105 28 100 32 100 32 Z"
            fill="#ff4d8d"
          />
        </g>
      )}

      {type === 'crying' && (
        <g>
          {/* Sad brows */}
          <path d="M33 53 Q39 51 45 48" fill="none" stroke="#5a2d42" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M87 53 Q81 51 75 48" fill="none" stroke="#5a2d42" strokeWidth="2.5" strokeLinecap="round" />
          {/* Watery eyes */}
          <circle cx="40" cy="59" r="5" fill="#5a2d42" />
          <circle cx="80" cy="59" r="5" fill="#5a2d42" />
          <circle cx="38.2" cy="57" r="2" fill="#ffffff" />
          <circle cx="78.2" cy="57" r="2" fill="#ffffff" />
          <circle cx="41.5" cy="61" r="1.2" fill="#ffffff" />
          <circle cx="81.5" cy="61" r="1.2" fill="#ffffff" />
          {/* Teardrops */}
          <path d="M34 65 Q30 74 34 78 Q38 74 34 65 Z" fill="#60c5ff" />
          <path d="M86 65 Q82 74 86 78 Q90 74 86 65 Z" fill="#60c5ff" />
          {/* Wobbly mouth */}
          <path
            d="M51 92 Q55 88 60 91 Q65 94 69 90"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'silly' && (
        <g>
          {/* One winking eye, one open */}
          <path
            d="M34 58 Q40 52 46 58"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="80" cy="58" r="4.8" fill="#5a2d42" />
          <circle cx="78.5" cy="56.5" r="1.7" fill="#ffffff" />
          {/* Smile + tongue */}
          <path
            d="M51 88 Q60 94 69 88"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M56 90 L56 96 C56 99.5, 64 99.5, 64 96 L64 90 Z"
            fill="#ff5c8a"
            stroke="#5a2d42"
            strokeWidth="2"
          />
        </g>
      )}

      {type === 'shy' && (
        <g>
          <circle cx="41" cy="59" r="3.8" fill="#5a2d42" />
          <circle cx="79" cy="59" r="3.8" fill="#5a2d42" />
          <circle cx="42.2" cy="57.8" r="1.3" fill="#ffffff" />
          <circle cx="80.2" cy="57.8" r="1.3" fill="#ffffff" />
          {/* Tiny wavy mouth */}
          <path
            d="M54 90 Q57 92 60 90 Q63 88 66 90"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'rich' && (
        <g>
          {/* Tiny Golden Crown */}
          <path
            d="M44 33 L47 18 L55 26 L60 15 L65 26 L73 18 L76 33 Z"
            fill={`url(#gold-${uid})`}
            stroke="#7a3e54"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="27" r="2.2" fill="#ff4d8d" />
          {/* Eyes */}
          <circle cx="40" cy="58" r="4.3" fill="#5a2d42" />
          <circle cx="38.5" cy="56.5" r="1.5" fill="#ffffff" />
          <path
            d="M74 58 Q80 53 86 58"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Monocle */}
          <circle cx="40" cy="58" r="9.5" fill="#fff9c4" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="2.2" />
          <line x1="30.5" y1="60" x2="26" y2="75" stroke="#f59e0b" strokeWidth="1.6" />
          {/* Smug smile */}
          <path
            d="M52 89 Q61 95 69 87"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'cool' && (
        <g>
          {/* Sunglasses */}
          <path
            d="M24 53 L54 53 L52 65 C51 68, 45 69, 39 69 C32 69, 26 67, 25 63 Z"
            fill="#2b2d42"
            stroke="#1a1b26"
            strokeWidth="2"
          />
          <path
            d="M66 53 L96 53 L95 63 C94 67, 88 69, 81 69 C75 69, 69 68, 68 65 Z"
            fill="#2b2d42"
            stroke="#1a1b26"
            strokeWidth="2"
          />
          <line x1="54" y1="56" x2="66" y2="56" stroke="#1a1b26" strokeWidth="3" />
          {/* Gloss on shades */}
          <line x1="30" y1="56" x2="36" y2="64" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
          <line x1="72" y1="56" x2="78" y2="64" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
          {/* Confident smirk */}
          <path
            d="M53 90 Q62 93 69 87"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'hungry' && (
        <g>
          {/* Starry eager eyes */}
          <circle cx="40" cy="58" r="5" fill="#5a2d42" />
          <circle cx="80" cy="58" r="5" fill="#5a2d42" />
          <circle cx="38" cy="56" r="2" fill="#ffffff" />
          <circle cx="78" cy="56" r="2" fill="#ffffff" />
          {/* Open hungry mouth */}
          <ellipse cx="60" cy="91" rx="7" ry="5.5" fill="#ff5c8a" stroke="#5a2d42" strokeWidth="2.2" />
          {/* Cute drool drop */}
          <path d="M67 93 Q71 99 67 102 Q63 99 67 93 Z" fill="#7dd3fc" />
        </g>
      )}

      {type === 'surprised' && (
        <g>
          {/* High brows */}
          <path d="M34 46 Q40 42 46 46" fill="none" stroke="#5a2d42" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M74 46 Q80 42 86 46" fill="none" stroke="#5a2d42" strokeWidth="2.4" strokeLinecap="round" />
          {/* Big O eyes */}
          <circle cx="40" cy="57" r="6.5" fill="#ffffff" stroke="#5a2d42" strokeWidth="2.4" />
          <circle cx="80" cy="57" r="6.5" fill="#ffffff" stroke="#5a2d42" strokeWidth="2.4" />
          <circle cx="40" cy="57" r="2.8" fill="#5a2d42" />
          <circle cx="80" cy="57" r="2.8" fill="#5a2d42" />
          {/* O mouth */}
          <ellipse cx="60" cy="91" rx="4.5" ry="5.5" fill="#ff5c8a" stroke="#5a2d42" strokeWidth="2.3" />
        </g>
      )}

      {type === 'lucky' && (
        <g>
          {/* Clover on right ear */}
          <g transform="translate(86, 26)">
            <circle cx="-4" cy="-3" r="4" fill="#34d399" stroke="#065f46" strokeWidth="1.3" />
            <circle cx="4" cy="-3" r="4" fill="#34d399" stroke="#065f46" strokeWidth="1.3" />
            <circle cx="-4" cy="4" r="4" fill="#34d399" stroke="#065f46" strokeWidth="1.3" />
            <circle cx="4" cy="4" r="4" fill="#34d399" stroke="#065f46" strokeWidth="1.3" />
            <path d="M0 5 Q1 12 -2 14" fill="none" stroke="#065f46" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          {/* Happy sparkling eyes */}
          <circle cx="40" cy="58" r="4.6" fill="#5a2d42" />
          <circle cx="80" cy="58" r="4.6" fill="#5a2d42" />
          <circle cx="38.5" cy="56.5" r="1.8" fill="#ffffff" />
          <circle cx="78.5" cy="56.5" r="1.8" fill="#ffffff" />
          <path
            d="M51 89 Q60 96 69 89"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'starry' && (
        <g>
          {/* Sparkle eyes */}
          <circle cx="40" cy="58" r="5.2" fill="#4c1d95" />
          <circle cx="80" cy="58" r="5.2" fill="#4c1d95" />
          <path d="M40 53 L41.2 56.8 L45 58 L41.2 59.2 L40 63 L38.8 59.2 L35 58 L38.8 56.8 Z" fill="#fde047" />
          <path d="M80 53 L81.2 56.8 L85 58 L81.2 59.2 L80 63 L78.8 59.2 L75 58 L78.8 56.8 Z" fill="#fde047" />
          <path
            d="M52 89 Q60 95 68 89"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'flower' && (
        <g>
          {/* Sakura flower near left ear */}
          <g transform="translate(30, 32)">
            <circle cx="0" cy="-6" r="5" fill="#ffb3d9" />
            <circle cx="6" cy="-2" r="5" fill="#ffb3d9" />
            <circle cx="4" cy="5" r="5" fill="#ffb3d9" />
            <circle cx="-4" cy="5" r="5" fill="#ffb3d9" />
            <circle cx="-6" cy="-2" r="5" fill="#ffb3d9" />
            <circle cx="0" cy="0" r="3.5" fill="#fde047" />
          </g>
          <path
            d="M34 58 Q40 52 46 58"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M74 58 Q80 52 86 58"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M53 89 Q60 95 67 89"
            fill="none"
            stroke="#5a2d42"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
