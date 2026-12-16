import { BookOpen, X } from 'lucide-react';
import type { VocabItem } from '../game/types';

interface GlossaryDrawerProps {
  open: boolean;
  onClose: () => void;
  roundNumber: number;
  words: VocabItem[];
}

export function GlossaryDrawer({
  open,
  onClose,
  roundNumber,
  words,
}: GlossaryDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#142136]/35"
      role="dialog"
      aria-modal="true"
      aria-label={`Key Words EN-RU for Round ${roundNumber}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FFFDF8] border-l border-[#142136]/15 shadow-xl flex flex-col animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#142136]/10">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#1B3B6F]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#142136]">
                Key Words (EN–RU)
              </h2>
              <p className="text-xs text-[#64748B]">
                Round {roundNumber} vocabulary helper for the class
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Key Words vocabulary"
            className="h-10 w-10 rounded-xl border border-[#142136]/15 bg-[#F6F1E7] hover:bg-[#EFE7D8] text-[#142136] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#142136]/10">
          {words.map((item) => (
            <div key={item.word} className="py-4 first:pt-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-lg font-bold text-[#142136]">{item.word}</span>
                {item.transcription && (
                  <span className="text-xs font-mono text-[#64748B]">
                    {item.transcription}
                  </span>
                )}
              </div>
              <p className="text-base font-semibold text-[#C23B22] mt-1">{item.ru}</p>
              {item.example && (
                <p className="text-sm text-[#475569] italic mt-1.5">
                  “{item.example}”
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-[#142136]/10 bg-[#F6F1E7] text-xs text-[#475569]">
          Tip for the host: open this drawer anytime with <span className="font-mono font-bold text-[#142136]">G</span> if the group spots an unfamiliar English word.
        </div>
      </div>
    </div>
  );
}
