import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award } from 'lucide-react';
import { PIGS } from '../data/pigs';
import { PigIllustration } from './PigIllustration';

export function CollectionModal({ isOpen, collectedIds, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#5a2d42]/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-[2rem] bg-white border-4 border-[#ffc2d9] shadow-2xl overflow-hidden"
            initial={{ scale: 0.9, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#fff2f7] border-b-2 border-[#ffd6e8]">
              <div className="flex items-center gap-2.5">
                <Award className="w-6 h-6 text-[#ff4d8d]" />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#7a284b]">
                    Piggy Collection
                  </h2>
                  <p className="text-xs font-bold text-[#a35375]">
                    {collectedIds.length} of {PIGS.length} adorable pigs discovered
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close collection"
                className="w-9 h-9 rounded-full bg-white border border-[#ffd6e8] flex items-center justify-center text-[#9e4c70] hover:bg-[#ffe8f1] transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid */}
            <div className="p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 bg-white">
              {[...PIGS]
                .sort((a, b) => Number(collectedIds.includes(b.id)) - Number(collectedIds.includes(a.id)))
                .map((pig) => {
                  const unlocked = collectedIds.includes(pig.id);
                  return (
                    <div
                      key={pig.id}
                      className={`rounded-2xl p-3 border-2 flex flex-col items-center text-center transition ${
                        unlocked
                          ? 'bg-[#fff9fb] border-[#ffc2d9] shadow-xs'
                          : 'bg-[#fdf6f9] border-dashed border-[#ebd0dc]'
                      }`}
                    >
                      <PigIllustration
                        type={pig.id}
                        silhouette={!unlocked}
                        className="w-20 h-20"
                      />
                      <p className="mt-1 font-display font-bold text-sm text-[#7a284b]">
                        {unlocked ? pig.name : '??? Pig'}
                      </p>
                      <p className="text-[11px] font-semibold text-[#9e4c70] mt-0.5 leading-snug">
                        {unlocked ? `“${pig.message}”` : 'Crack an egg to find me!'}
                      </p>
                    </div>
                  );
                })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
