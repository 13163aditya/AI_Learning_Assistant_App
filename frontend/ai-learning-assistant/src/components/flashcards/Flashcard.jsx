import React, { useState } from 'react';
import { Star, RotateCw } from 'lucide-react';

const Flashcard = ({ flashcard, onToggleStar }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const difficultyColors = {
    easy: 'bg-emerald-100 text-emerald-700',
    medium: 'bg-amber-100 text-amber-700',
    hard: 'bg-rose-100 text-rose-700',
  };

  return (
    <div className="relative w-full h-72" style={{ perspective: '1000px' }}>
      <div
        className="relative w-full h-full transition-transform duration-500 cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
        onClick={handleFlip}
      >
        {/* Front of the card (Question) */}
        <div
          className="absolute inset-0 w-full h-full bg-white/90 backdrop-blur-xl border-2 border-slate-200/70 rounded-2xl shadow-xl shadow-slate-200/50 p-6 flex flex-col justify-between"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex items-center justify-between">
            <span
              className={`text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider ${
                difficultyColors[flashcard.difficulty] ||
                'bg-slate-100 text-slate-600'
              }`}
            >
              {flashcard.difficulty || 'medium'}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleStar(flashcard._id);
              }}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                flashcard.isStarred
                  ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-500/25'
                  : 'bg-slate-100 text-slate-400 hover:text-amber-500 hover:bg-amber-50'
              }`}
              title={flashcard.isStarred ? 'Unstar card' : 'Star card'}
            >
              <Star
                className="w-4 h-4"
                strokeWidth={2}
                fill={flashcard.isStarred ? 'currentColor' : 'none'}
              />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center px-4 text-center">
            <p className="text-lg font-semibold text-slate-900 leading-relaxed">
              {flashcard.question}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
            <RotateCw className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Click to reveal answer</span>
          </div>
        </div>

        {/* Back of the card (Answer) */}
        <div
          className="absolute inset-0 w-full h-full bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl shadow-xl shadow-emerald-500/25 p-6 flex flex-col justify-between text-white"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="bg-white/20 backdrop-blur-sm text-[10px] text-white font-bold px-2.5 py-1 rounded uppercase tracking-wider">
              Answer
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleStar(flashcard._id);
              }}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                flashcard.isStarred
                  ? 'bg-amber-400 text-white shadow-lg'
                  : 'bg-white/20 text-white/80 hover:bg-white/30'
              }`}
              title={flashcard.isStarred ? 'Unstar card' : 'Star card'}
            >
              <Star
                className="w-4 h-4"
                strokeWidth={2}
                fill={flashcard.isStarred ? 'currentColor' : 'none'}
              />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center px-4 text-center overflow-y-auto">
            <p className="text-base font-medium leading-relaxed">
              {flashcard.answer}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-white/80 font-medium">
            <RotateCw className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Click to see question</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
