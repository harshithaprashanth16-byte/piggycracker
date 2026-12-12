import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Heart } from 'lucide-react';
import { PigIllustration } from './PigIllustration';

export function PigRevealModal({ pig, isNew, onClose, onCrackAnother }) {
  return (
    <AnimatePresence>
      {pig && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5a2d42]/35 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-sm rounded-[2rem] bg-white border-4 border-[#ffc2d9] shadow-2xl p-6 text-center overflow-hidden"
            initial={{ scale: 0.7, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Soft Top Tint */}
            <div
              className="absolute inset-x-0 top-0 h-36 -z-0 opacity-70"
              style={{ backgroundColor: pig.bgSoft }}
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reveal card"
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 border border-[#ffd6e8] flex items-center justify-center text-[#9e4c70] hover:bg-[#ffe8f1] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* New Discovery Badge */}
            <div className="relative z-10 flex justify-center min-h-[28px] mx-8">
              {isNew ? (
                <motion.span
                  initial={{ scale: 0.6 }}
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff5c93] text-white text-[11px] sm:text-xs font-extrabold tracking-wide shadow-sm whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  NEW PIGGY UNLOCKED!
                </motion.span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffe4ef] text-[#b83b6e] text-xs font-bold whitespace-nowrap">
                  <Heart className="w-3.5 h-3.5 fill-[#ff5c93] text-[#ff5c93] shrink-0" />
                  {pig.trait}
                </span>
              )}
            </div>

            {/* Bouncing Pig */}
            <motion.div
              className="relative z-10 my-4 flex justify-center"
              animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <PigIllustration type={pig.id} className="w-40 h-40 drop-shadow-lg" />
            </motion.div>

            {/* Name & Quote */}
            <div className="relative z-10">
              <h2 className="font-display text-2xl font-bold text-[#7a284b]">{pig.name}</h2>
              <div className="mt-2 inline-block px-4 py-2 rounded-2xl bg-[#fff4f8] border-2 border-[#ffd6e8]">
                <p className="text-base font-bold text-[#5a2d42]">“{pig.message}”</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="relative z-10 mt-6 flex gap-2.5">
              <button
                type="button"
                onClick={onCrackAnother}
                className="flex-1 py-3 px-3.5 rounded-2xl bg-gradient-to-b from-[#ff75a4] to-[#ff4d8d] text-white font-display font-bold text-sm sm:text-base shadow-md hover:brightness-105 active:scale-95 transition cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                Crack Another!
              </button>
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-4 rounded-2xl bg-[#fff0f6] border-2 border-[#ffc2d9] text-[#9e4c70] font-display font-bold text-base hover:bg-[#ffe4ef] active:scale-95 transition cursor-pointer"
              >
                Keep
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
