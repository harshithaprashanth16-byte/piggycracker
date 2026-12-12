import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PigIllustration } from './PigIllustration';

// Shared egg silhouette path in 140x170 viewBox:
// Top at (70, 14), widest around y=104 (rx=50), bottom at (70, 156)
const EGG_PATH =
  'M70 14 C100 14, 122 68, 122 104 C122 136, 99 156, 70 156 C41 156, 18 136, 18 104 C18 68, 40 14, 70 14 Z';

// Zigzag split line across y ~ 86..96
const ZIGZAG_POINTS = '16,90 36,80 54,94 72,81 90,94 108,82 124,90';

const BURST_PARTICLES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const distance = 64 + (i % 3) * 20;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 10,
    kind: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'star' : 'sparkle',
    color: i % 2 === 0 ? '#ff5c93' : '#ffd166',
    size: 14 + (i % 3) * 4,
    rotate: (i * 45) % 360,
  };
});

function EggPattern({ patternType, color }) {
  if (patternType === 'dots') {
    return (
      <g fill={color} opacity="0.55">
        <circle cx="48" cy="60" r="6" />
        <circle cx="88" cy="54" r="5" />
        <circle cx="68" cy="84" r="7" />
        <circle cx="42" cy="112" r="6" />
        <circle cx="94" cy="116" r="6" />
        <circle cx="70" cy="136" r="4.5" />
      </g>
    );
  }
  if (patternType === 'hearts') {
    return (
      <g fill={color} opacity="0.6">
        <path d="M52 68 C52 68 44 62 44 57 C44 54 47 52 50 54 C51 55 52 56 52 56 C52 56 53 55 54 54 C57 52 60 54 60 57 C60 62 52 68 52 68 Z" />
        <path d="M90 108 C90 108 82 102 82 97 C82 94 85 92 88 94 C89 95 90 96 90 96 C90 96 91 95 92 94 C95 92 98 94 98 97 C98 102 90 108 90 108 Z" />
        <path d="M50 124 C50 124 44 119 44 115 C44 113 46 111 48 113 C49 113.5 50 114 50 114 C50 114 51 113.5 52 113 C54 111 56 113 56 115 C56 119 50 124 50 124 Z" />
      </g>
    );
  }
  if (patternType === 'stars') {
    return (
      <g fill={color} opacity="0.65">
        <path d="M52 54 L54 60 L60 60 L55 64 L57 70 L52 66 L47 70 L49 64 L44 60 L50 60 Z" />
        <path d="M88 94 L90 100 L96 100 L91 104 L93 110 L88 106 L83 110 L85 104 L80 100 L86 100 Z" />
        <path d="M54 122 L55.5 126 L60 126 L56.5 129 L58 133 L54 130.5 L50 133 L51.5 129 L48 126 L52.5 126 Z" />
      </g>
    );
  }
  if (patternType === 'stripes') {
    return (
      <g stroke={color} strokeWidth="6" strokeLinecap="round" opacity="0.5" fill="none">
        <path d="M26 74 Q70 86 114 74" />
        <path d="M20 108 Q70 120 120 108" />
      </g>
    );
  }
  // Cute question mark badge
  return (
    <g>
      <circle cx="70" cy="94" r="20" fill={color} opacity="0.45" />
      <text
        x="70"
        y="104"
        textAnchor="middle"
        fill="#7a3e54"
        opacity="0.72"
        fontSize="28"
        fontWeight="700"
        fontFamily="Fredoka, sans-serif"
      >
        ?
      </text>
    </g>
  );
}

function BurstParticle({ particle }) {
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 pointer-events-none z-20"
      initial={{ x: -particle.size / 2, y: -particle.size / 2, scale: 0.2, opacity: 1, rotate: 0 }}
      animate={{
        x: particle.x - particle.size / 2,
        y: particle.y - particle.size / 2,
        scale: [0.3, 1.25, 0.8],
        opacity: [1, 1, 0],
        rotate: particle.rotate,
      }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
    >
      {particle.kind === 'heart' && (
        <svg width={particle.size} height={particle.size} viewBox="0 0 24 24" fill={particle.color}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )}
      {particle.kind === 'star' && (
        <svg width={particle.size} height={particle.size} viewBox="0 0 24 24" fill={particle.color}>
          <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
        </svg>
      )}
      {particle.kind === 'sparkle' && (
        <svg width={particle.size} height={particle.size} viewBox="0 0 24 24" fill="#ffffff">
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      )}
    </motion.div>
  );
}

export function CrackingEgg({
  egg,
  index,
  onCrack,
  onInspectPig,
}) {
  const uid = React.useId().replace(/:/g, '');
  const [phase, setPhase] = useState(egg.cracked ? 'cracked' : 'idle'); // 'idle' | 'cracking' | 'cracked'
  const [showBurst, setShowBurst] = useState(false);

  useEffect(() => {
    if (!egg.cracked) {
      setPhase('idle');
      setShowBurst(false);
    } else {
      setPhase('cracked');
    }
  }, [egg.cracked]);

  const handleClick = () => {
    if (phase === 'cracking') return;
    if (phase === 'cracked' && egg.pig) {
      onInspectPig(egg.pig);
      return;
    }

    setPhase('cracking');
    setTimeout(() => {
      setPhase('cracked');
      setShowBurst(true);
      onCrack(egg.id);
    }, 260);
  };

  const { palette, pig } = egg;

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Particle Explosion */}
      <AnimatePresence>
        {showBurst &&
          BURST_PARTICLES.map((p) => <BurstParticle key={`${egg.id}-${p.id}`} particle={p} />)}
      </AnimatePresence>

      {/* Main Egg / Cracked Egg Button */}
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label={
          phase === 'cracked' && pig
            ? `Cracked egg revealing ${pig.name}`
            : `Crack ${palette.name} egg`
        }
        className="relative w-36 h-44 sm:w-40 sm:h-48 flex items-center justify-center cursor-pointer focus:outline-none group"
        animate={
          phase === 'idle'
            ? {
                y: [0, -8, 0],
              }
            : phase === 'cracking'
            ? {
                rotate: [0, -10, 10, -12, 12, 0],
                scale: [1, 1.07, 0.96, 1.08, 1],
              }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={
          phase === 'idle'
            ? {
                duration: 3.2 + (index % 3) * 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: index * 0.25,
              }
            : { duration: 0.26, ease: 'easeInOut' }
        }
        whileHover={phase === 'idle' ? { scale: 1.08, rotate: [-2, 2, 0] } : { scale: 1.04 }}
        whileTap={phase === 'idle' ? { scale: 0.95 } : undefined}
      >
        {/* Soft Ground Shadow */}
        <motion.div
          className="absolute bottom-1 w-24 h-5 rounded-full bg-[#b55b7e]/25 blur-[3px]"
          animate={
            phase === 'idle'
              ? { scale: [1, 0.88, 1], opacity: [0.35, 0.22, 0.35] }
              : { scale: 1.05, opacity: 0.3 }
          }
          transition={
            phase === 'idle'
              ? {
                  duration: 3.2 + (index % 3) * 0.45,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.25,
                }
              : { duration: 0.3 }
          }
        />

        {/* UNCRACKED / CRACKING WHOLE EGG */}
        {phase !== 'cracked' && (
          <svg viewBox="0 0 140 170" className="w-full h-full drop-shadow-md">
            <defs>
              <radialGradient id={`eggGrad-${uid}`} cx="36%" cy="30%" r="72%">
                <stop offset="0%" stopColor={palette.top} />
                <stop offset="55%" stopColor={palette.mid} />
                <stop offset="100%" stopColor={palette.bottom} />
              </radialGradient>
              <clipPath id={`eggClip-${uid}`}>
                <path d={EGG_PATH} />
              </clipPath>
            </defs>

            {/* 3D Egg Body */}
            <path d={EGG_PATH} fill={`url(#eggGrad-${uid})`} stroke="#7a3e54" strokeWidth="3" />

            {/* Decorative Pattern clipped inside egg */}
            <g clipPath={`url(#eggClip-${uid})`}>
              <EggPattern patternType={palette.patternType} color={palette.patternColor} />
              {/* Bottom 3D shading crescent */}
              <path
                d="M16 112 Q70 158 124 112 L124 164 L16 164 Z"
                fill="#7a3e54"
                opacity="0.1"
              />
            </g>

            {/* Glossy Highlight */}
            <ellipse
              cx="46"
              cy="52"
              rx="11"
              ry="24"
              transform="rotate(20 46 52)"
              fill="#ffffff"
              opacity="0.65"
            />
            <circle cx="38" cy="82" r="4.5" fill="#ffffff" opacity="0.6" />

            {/* Crack Line during 'cracking' phase */}
            {phase === 'cracking' && (
              <polyline
                points={ZIGZAG_POINTS}
                fill="none"
                stroke="#5a2d42"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        )}

        {/* CRACKED STATE: PHYSICALLY SPLIT TWO HALVES + BOUNCING PIG */}
        {phase === 'cracked' && (
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Top Half Shell (splits up-left and tilts) */}
            <motion.svg
              viewBox="0 0 140 170"
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={{ x: -24, y: -44, rotate: -26, opacity: 0.95 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            >
              <defs>
                <radialGradient id={`eggTop-${uid}`} cx="36%" cy="30%" r="72%">
                  <stop offset="0%" stopColor={palette.top} />
                  <stop offset="60%" stopColor={palette.mid} />
                  <stop offset="100%" stopColor={palette.bottom} />
                </radialGradient>
                <clipPath id={`topClip-${uid}`}>
                  <polygon points="0,0 140,0 140,90 124,90 108,82 90,94 72,81 54,94 36,80 16,90 0,90" />
                </clipPath>
              </defs>
              <g clipPath={`url(#topClip-${uid})`}>
                <path d={EGG_PATH} fill={`url(#eggTop-${uid})`} stroke="#7a3e54" strokeWidth="3" />
                <ellipse
                  cx="46"
                  cy="52"
                  rx="11"
                  ry="24"
                  transform="rotate(20 46 52)"
                  fill="#ffffff"
                  opacity="0.65"
                />
              </g>
              <polyline
                points={ZIGZAG_POINTS}
                fill="none"
                stroke="#7a3e54"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            </motion.svg>

            {/* Revealed Bouncing Pig in the Center */}
            {pig && (
              <motion.div
                className="relative z-10 flex items-center justify-center"
                initial={{ scale: 0.25, y: 26, opacity: 0 }}
                animate={{ scale: 1, y: -6, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.05 }}
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <PigIllustration type={pig.id} className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-md" />
                </motion.div>
              </motion.div>
            )}

            {/* Bottom Half Shell (drops/tilts slightly down-right, cradling the pig) */}
            <motion.svg
              viewBox="0 0 140 170"
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              initial={{ x: 0, y: 0, rotate: 0 }}
              animate={{ x: 6, y: 20, rotate: 8 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            >
              <defs>
                <radialGradient id={`eggBot-${uid}`} cx="40%" cy="40%" r="72%">
                  <stop offset="0%" stopColor={palette.mid} />
                  <stop offset="100%" stopColor={palette.bottom} />
                </radialGradient>
                <clipPath id={`botClip-${uid}`}>
                  <polygon points="0,90 16,90 36,80 54,94 72,81 90,94 108,82 124,90 140,90 140,170 0,170" />
                </clipPath>
              </defs>
              <g clipPath={`url(#botClip-${uid})`}>
                <path d={EGG_PATH} fill={`url(#eggBot-${uid})`} stroke="#7a3e54" strokeWidth="3" />
                <EggPattern patternType={palette.patternType} color={palette.patternColor} />
              </g>
              <polyline
                points={ZIGZAG_POINTS}
                fill="none"
                stroke="#7a3e54"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            </motion.svg>
          </div>
        )}
      </motion.button>

      {/* Cute Message Pill under Cracked Egg */}
      <AnimatePresence>
        {phase === 'cracked' && pig && (
          <motion.button
            type="button"
            onClick={() => onInspectPig(pig)}
            initial={{ opacity: 0, y: -8, scale: 0.85 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.12 }}
            className="mt-1 px-3 py-1.5 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-[#ffc2d9] shadow-sm hover:shadow-md hover:scale-105 transition text-center max-w-[175px] cursor-pointer"
          >
            <p className="font-display font-bold text-xs text-[#b83b6e] leading-tight">
              {pig.name}
            </p>
            <p className="text-[11px] font-semibold text-[#6e3b52] leading-tight mt-0.5">
              “{pig.message}”
            </p>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
