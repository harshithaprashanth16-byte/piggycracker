import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles, Egg, BookOpen } from 'lucide-react';
import { PIGS, EGG_PALETTES } from './data/pigs';
import { PastelBackground } from './components/PastelBackground';
import { CrackingEgg } from './components/CrackingEgg';
import { PigRevealModal } from './components/PigRevealModal';
import { CollectionModal } from './components/CollectionModal';

const EGGS_PER_BATCH = 6;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createEggBatch(batchNum, collectedIds = []) {
  const palettes = shuffleArray(EGG_PALETTES);
  // Prioritize undiscovered pigs so players can enjoy finding new ones, while still randomizing
  const undiscovered = shuffleArray(PIGS.filter((p) => !collectedIds.includes(p.id)));
  const discovered = shuffleArray(PIGS.filter((p) => collectedIds.includes(p.id)));
  const pigPool = [...undiscovered, ...discovered];

  return Array.from({ length: EGGS_PER_BATCH }, (_, i) => ({
    id: `batch-${batchNum}-egg-${i}`,
    palette: palettes[i % palettes.length],
    pig: pigPool[i % pigPool.length],
    cracked: false,
  }));
}

function LogoEmblem() {
  return (
    <svg viewBox="0 0 64 64" className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-sm shrink-0" aria-hidden="true">
      {/* Mini Pastel Egg */}
      <path
        d="M32 6 C46 6, 54 28, 54 41 C54 53, 44 59, 32 59 C20 59, 10 53, 10 41 C10 28, 18 6, 32 6 Z"
        fill="#ffd1e3"
        stroke="#7a3e54"
        strokeWidth="2.8"
      />
      <ellipse cx="23" cy="22" rx="4" ry="8" transform="rotate(18 23 22)" fill="#ffffff" opacity="0.65" />
      {/* Mini Pig Ears & Snout */}
      <path d="M20 26 L16 17 L25 22 Z" fill="#ff9ec2" stroke="#7a3e54" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M44 26 L48 17 L39 22 Z" fill="#ff9ec2" stroke="#7a3e54" strokeWidth="2.2" strokeLinejoin="round" />
      <ellipse cx="32" cy="39" rx="10" ry="7" fill="#ff9ec2" stroke="#7a3e54" strokeWidth="2.2" />
      <circle cx="29" cy="39" r="1.5" fill="#7a3e54" />
      <circle cx="35" cy="39" r="1.5" fill="#7a3e54" />
      <circle cx="24" cy="31" r="2.2" fill="#5a2d42" />
      <circle cx="40" cy="31" r="2.2" fill="#5a2d42" />
    </svg>
  );
}

export default function App() {
  const [batchNum, setBatchNum] = useState(1);
  const [eggs, setEggs] = useState(() => createEggBatch(1, []));
  const [crackedCount, setCrackedCount] = useState(0);
  const [collectedIds, setCollectedIds] = useState([]);
  const [revealedPig, setRevealedPig] = useState(null);
  const [isNewDiscovery, setIsNewDiscovery] = useState(false);
  const [showCollection, setShowCollection] = useState(false);

  const handleCrackEgg = useCallback(
    (eggId) => {
      let targetPig = null;
      setEggs((prev) =>
        prev.map((egg) => {
          if (egg.id === eggId && !egg.cracked) {
            targetPig = egg.pig;
            return { ...egg, cracked: true };
          }
          return egg;
        })
      );

      if (targetPig) {
        setCrackedCount((c) => c + 1);
        const alreadyFound = collectedIds.includes(targetPig.id);
        setIsNewDiscovery(!alreadyFound);
        if (!alreadyFound) {
          setCollectedIds((prev) => [...prev, targetPig.id]);
        }
        // Let the user watch the physical egg-splitting & particle burst first, then show the card
        setTimeout(() => {
          setRevealedPig(targetPig);
        }, 520);
      }
    },
    [collectedIds]
  );

  const handleCrackAnother = () => {
    setRevealedPig(null);
    const uncracked = eggs.find((e) => !e.cracked);
    if (uncracked) {
      // Gently scroll/focus or crack next uncracked egg immediately
      handleCrackEgg(uncracked.id);
    } else {
      // Spawn a fresh batch of 6 pastel eggs
      const nextBatch = batchNum + 1;
      setBatchNum(nextBatch);
      setEggs(createEggBatch(nextBatch, collectedIds));
    }
  };

  const handleReset = () => {
    const nextBatch = batchNum + 1;
    setBatchNum(nextBatch);
    setEggs(createEggBatch(nextBatch, []));
    setCrackedCount(0);
    setCollectedIds([]);
    setRevealedPig(null);
    setIsNewDiscovery(false);
  };

  const allCracked = eggs.every((e) => e.cracked);

  return (
    <div className="min-h-screen flex flex-col justify-between relative px-4 py-5 sm:py-7">
      <PastelBackground />

      {/* TOP HEADER */}
      <header className="max-w-4xl w-full mx-auto flex flex-col items-center text-center gap-2 z-10">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 240, damping: 18 }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/85 backdrop-blur-md border-3 border-[#ffb8d2] shadow-md"
        >
          <LogoEmblem />
          <div className="text-left">
            <h1 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[#b8326a] leading-none">
              PIGGY EGG CRACKER
            </h1>
            <p className="text-xs sm:text-sm font-bold text-[#9e4c70] mt-0.5">
              A little crack of happiness!
            </p>
          </div>
        </motion.div>

        {/* Cracked Counter Pill */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border-2 border-[#ffd1e3] shadow-xs text-sm font-extrabold text-[#7a284b]"
        >
          <Egg className="w-4 h-4 text-[#ff4d8d] fill-[#ffd1e3]" />
          <span>Eggs Cracked:</span>
          <span className="px-2 py-0.5 rounded-full bg-[#ff5c93] text-white text-xs font-display">
            {crackedCount}
          </span>
        </motion.div>
      </header>

      {/* CENTER INTERACTIVE EGGS */}
      <main className="flex-1 flex flex-col items-center justify-center max-w-4xl w-full mx-auto my-6 z-10">
        <p className="mb-6 text-xs sm:text-sm font-bold text-[#8c3f61] bg-white/75 backdrop-blur-xs px-4 py-1.5 rounded-full border border-[#ffd6e8]">
          {allCracked
            ? 'Yay! You cracked them all — tap "Crack Another Egg" for a fresh basket!'
            : 'Tap any pastel egg to crack it open and meet a cute piggy!'}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-10 sm:gap-y-10 place-items-center w-full py-2">
          {eggs.map((egg, index) => (
            <CrackingEgg
              key={egg.id}
              egg={egg}
              index={index}
              onCrack={handleCrackEgg}
              onInspectPig={(pig) => {
                setIsNewDiscovery(false);
                setRevealedPig(pig);
              }}
            />
          ))}
        </div>
      </main>

      {/* BOTTOM CONTROLS */}
      <footer className="max-w-3xl w-full mx-auto z-10">
        <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-3 rounded-3xl bg-white/85 backdrop-blur-md border-3 border-[#ffc2d9] shadow-lg">
          {/* Collection Counter Button */}
          <button
            type="button"
            onClick={() => setShowCollection(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#fff0f6] border-2 border-[#ffc2d9] text-[#8c2d56] font-display font-bold text-sm hover:bg-[#ffe4ef] active:scale-95 transition cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#ff4d8d]" />
            <span>
              Collection: {collectedIds.length} / {PIGS.length}
            </span>
          </button>

          {/* Crack Another Egg Button */}
          <button
            type="button"
            onClick={handleCrackAnother}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-b from-[#ff75a4] to-[#ff4d8d] text-white font-display font-bold text-sm sm:text-base shadow-md hover:brightness-105 active:scale-95 transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{allCracked ? 'New Egg Basket' : 'Crack Another Egg'}</span>
          </button>

          {/* Reset Button */}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border-2 border-[#ffd6e8] text-[#9e4c70] font-display font-bold text-sm hover:bg-[#fff0f6] active:scale-95 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>RESET</span>
          </button>
        </div>
      </footer>

      {/* REVEAL POPUP CARD */}
      <PigRevealModal
        pig={revealedPig}
        isNew={isNewDiscovery}
        onClose={() => setRevealedPig(null)}
        onCrackAnother={handleCrackAnother}
      />

      {/* COLLECTION MODAL */}
      <CollectionModal
        isOpen={showCollection}
        collectedIds={collectedIds}
        onClose={() => setShowCollection(false)}
      />
    </div>
  );
}
