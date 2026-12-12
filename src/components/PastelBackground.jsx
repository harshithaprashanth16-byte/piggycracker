import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Seamless SVG tile (240x240) with 8 different cute pig expressions + tiny hearts, stars, flowers, sparkles
const PIG_PATTERN_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
  <g opacity="0.28" stroke="#c9648c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <!-- 1. Happy Pig (30, 30) -->
    <g transform="translate(30,30)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <path d="M-7,-3 Q-5,-6 -3,-3" fill="none"/>
      <path d="M3,-3 Q5,-6 7,-3" fill="none"/>
      <path d="M-3,9 Q0,11 3,9" fill="none"/>
    </g>

    <!-- 2. Sleepy Pig (90, 35) -->
    <g transform="translate(90,35)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <path d="M-7,-3 Q-5,-1 -3,-3" fill="none"/>
      <path d="M3,-3 Q5,-1 7,-3" fill="none"/>
      <text x="14" y="-10" font-size="8" fill="#a86490" stroke="none" font-family="sans-serif" font-weight="bold">z</text>
    </g>

    <!-- 3. Crying Pig (150, 30) -->
    <g transform="translate(150,30)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="-6" cy="-3" r="1.5" fill="#9c3f63" stroke="none"/>
      <circle cx="6" cy="-3" r="1.5" fill="#9c3f63" stroke="none"/>
      <path d="M-7,0 L-7,5" stroke="#6bb5ff" stroke-width="2"/>
      <path d="M7,0 L7,5" stroke="#6bb5ff" stroke-width="2"/>
    </g>

    <!-- 4. Blushing Pig (210, 35) -->
    <g transform="translate(210,35)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="-9" cy="3" rx="3.2" ry="1.8" fill="#ff6b9d" stroke="none" opacity="0.7"/>
      <ellipse cx="9" cy="3" rx="3.2" ry="1.8" fill="#ff6b9d" stroke="none" opacity="0.7"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="-6" cy="-3" r="1.4" fill="#9c3f63" stroke="none"/>
      <circle cx="6" cy="-3" r="1.4" fill="#9c3f63" stroke="none"/>
    </g>

    <!-- 5. Angry Pig (40, 115) -->
    <g transform="translate(40,115)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <path d="M-8,-6 L-3,-4" fill="none"/>
      <path d="M8,-6 L3,-4" fill="none"/>
      <circle cx="-6" cy="-2" r="1.4" fill="#9c3f63" stroke="none"/>
      <circle cx="6" cy="-2" r="1.4" fill="#9c3f63" stroke="none"/>
    </g>

    <!-- 6. Smiling Pig (105, 110) -->
    <g transform="translate(105,110)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="-6" cy="-3" r="1.4" fill="#9c3f63" stroke="none"/>
      <circle cx="6" cy="-3" r="1.4" fill="#9c3f63" stroke="none"/>
      <path d="M-4,8 Q0,11 4,8" fill="none"/>
    </g>

    <!-- 7. Surprised Pig (170, 115) -->
    <g transform="translate(170,115)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="-6" cy="-3" r="2.1" fill="#ffffff"/>
      <circle cx="6" cy="-3" r="2.1" fill="#ffffff"/>
      <circle cx="-6" cy="-3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="6" cy="-3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="0" cy="9" r="1.8" fill="#ff8bb7"/>
    </g>

    <!-- 8. Heart-Eyes Pig (210, 185) -->
    <g transform="translate(210,185)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <path d="M-6,-1 C-8,-3 -8,-5 -6,-5 C-5,-5 -5,-4 -6,-1 Z" fill="#ff4d8d" stroke="none"/>
      <path d="M6,-1 C4,-3 4,-5 6,-5 C7,-5 7,-4 6,-1 Z" fill="#ff4d8d" stroke="none"/>
    </g>

    <!-- Extra Happy & Smiling Pigs for seamless balance -->
    <g transform="translate(75,190)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <path d="M-7,-3 Q-5,-6 -3,-3" fill="none"/>
      <path d="M3,-3 Q5,-6 7,-3" fill="none"/>
    </g>
    <g transform="translate(145,190)">
      <path d="M-12,-8 L-16,-18 L-6,-13 Z" fill="#ffb8d2"/>
      <path d="M12,-8 L16,-18 L6,-13 Z" fill="#ffb8d2"/>
      <ellipse cx="0" cy="0" rx="15" ry="13" fill="#ffc9de"/>
      <ellipse cx="-8" cy="3" rx="2.8" ry="1.6" fill="#ff6b9d" stroke="none" opacity="0.65"/>
      <ellipse cx="8" cy="3" rx="2.8" ry="1.6" fill="#ff6b9d" stroke="none" opacity="0.65"/>
      <ellipse cx="0" cy="3" rx="6" ry="4" fill="#ffa3c7"/>
      <circle cx="-2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="2" cy="3" r="0.9" fill="#9c3f63" stroke="none"/>
      <circle cx="-6" cy="-3" r="1.4" fill="#9c3f63" stroke="none"/>
      <circle cx="6" cy="-3" r="1.4" fill="#9c3f63" stroke="none"/>
    </g>

    <!-- Tiny Hearts, Stars, Flowers & Sparkles -->
    <path d="M62,72 C62,72 57,68 57,65 C57,63 59,62 61,63 C61.6,63.5 62,64 62,64 C62,64 62.4,63.5 63,63 C65,62 67,63 67,65 C67,68 62,72 62,72 Z" fill="#ff85b3" stroke="none"/>
    <path d="M185,74 C185,74 180,70 180,67 C180,65 182,64 184,65 C184.6,65.5 185,66 185,66 C185,66 185.4,65.5 186,65 C188,64 190,65 190,67 C190,70 185,74 185,74 Z" fill="#ff85b3" stroke="none"/>
    <path d="M120,150 L122,155 L127,155 L123,158 L124,163 L120,160 L116,163 L117,158 L113,155 L118,155 Z" fill="#ffd166" stroke="none"/>
    <path d="M22,165 L24,170 L29,170 L25,173 L26,178 L22,175 L18,178 L19,173 L15,170 L20,170 Z" fill="#ffd166" stroke="none"/>
    <!-- Tiny flower -->
    <g transform="translate(135,72)">
      <circle cx="0" cy="-4" r="3" fill="#ffffff" stroke="none"/>
      <circle cx="4" cy="0" r="3" fill="#ffffff" stroke="none"/>
      <circle cx="0" cy="4" r="3" fill="#ffffff" stroke="none"/>
      <circle cx="-4" cy="0" r="3" fill="#ffffff" stroke="none"/>
      <circle cx="0" cy="0" r="2" fill="#ffd166" stroke="none"/>
    </g>
    <!-- Sparkle -->
    <path d="M225,112 L227,117 L232,119 L227,121 L225,126 L223,121 L218,119 L223,117 Z" fill="#ffffff" stroke="none"/>
    <path d="M35,218 L37,223 L42,225 L37,227 L35,232 L33,227 L28,225 L33,223 Z" fill="#ffffff" stroke="none"/>
  </g>
</svg>
`);

const FLOATING_ITEMS = [
  { id: 1, type: 'heart', left: '6%', top: '14%', size: 22, delay: 0, duration: 5.5 },
  { id: 2, type: 'star', left: '15%', top: '76%', size: 20, delay: 1.2, duration: 6.2 },
  { id: 3, type: 'flower', left: '88%', top: '18%', size: 24, delay: 0.6, duration: 5.8 },
  { id: 4, type: 'sparkle', left: '92%', top: '72%', size: 22, delay: 1.8, duration: 4.9 },
  { id: 5, type: 'heart', left: '78%', top: '85%', size: 18, delay: 0.4, duration: 6.5 },
  { id: 6, type: 'sparkle', left: '8%', top: '45%', size: 18, delay: 2.1, duration: 5.1 },
  { id: 7, type: 'flower', left: '24%', top: '20%', size: 20, delay: 1.4, duration: 6.0 },
  { id: 8, type: 'star', left: '82%', top: '44%', size: 19, delay: 0.9, duration: 5.4 },
];

function FloatingSymbol({ type, size }) {
  if (type === 'heart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#ff85b3" opacity="0.55">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    );
  }
  if (type === 'star') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="#ffd166" opacity="0.65">
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
      </svg>
    );
  }
  if (type === 'flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" opacity="0.6">
        <circle cx="12" cy="6" r="4" fill="#ffffff" />
        <circle cx="18" cy="11" r="4" fill="#ffffff" />
        <circle cx="15" cy="17" r="4" fill="#ffffff" />
        <circle cx="9" cy="17" r="4" fill="#ffffff" />
        <circle cx="6" cy="11" r="4" fill="#ffffff" />
        <circle cx="12" cy="12" r="3" fill="#ffdf73" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#ffffff" opacity="0.75">
      <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
    </svg>
  );
}

export function PastelBackground() {
  const patternUrl = useMemo(() => `url("data:image/svg+xml,${PIG_PATTERN_SVG}")`, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Soft Pastel Pink Gradient Base */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(145deg, #ffe9f2 0%, #ffd6e8 48%, #fff1f7 100%)',
        }}
      />

      {/* Seamless Repeating Pig Pattern */}
      <div
        className="absolute inset-0 pig-pattern-drift"
        style={{
          backgroundImage: patternUrl,
          backgroundRepeat: 'repeat',
          backgroundSize: '240px 240px',
        }}
      />

      {/* Soft Radial Vignette Glow in Center to keep Eggs prominent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,245,250,0.58) 0%, rgba(255,224,238,0.18) 65%, rgba(255,204,226,0.28) 100%)',
        }}
      />

      {/* Floating Hearts, Stars, Flowers & Sparkles */}
      {FLOATING_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          className="absolute"
          style={{ left: item.left, top: item.top }}
          animate={{
            y: [0, -16, 0],
            rotate: [-6, 6, -6],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: item.delay,
          }}
        >
          <FloatingSymbol type={item.type} size={item.size} />
        </motion.div>
      ))}
    </div>
  );
}
