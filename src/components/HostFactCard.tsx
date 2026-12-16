import { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, XCircle, Clock } from 'lucide-react';
import type { QuizQuestion } from '../game/types';

interface HostFactCardProps {
  question: QuizQuestion;
  isCorrect: boolean;
  timedOut: boolean;
  pointsAwarded: number;
  isLastRound: boolean;
  onNext: () => void;
}

export function HostFactCard({
  question,
  isCorrect,
  timedOut,
  pointsAwarded,
  isLastRound,
  onNext,
}: HostFactCardProps) {
  const [showRu, setShowRu] = useState(false);

  return (
    <div
      className="animate-pop-in rounded-2xl bg-[#FFFDF8] border border-[#142136]/15 shadow-sm p-4 sm:p-5 flex flex-col gap-3.5"
      data-testid="host-fact-card"
    >
      {/* Non-hue-only status header with icon + explicit text + immediate Next Round CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#142136]/10">
        <div className="flex items-start gap-2.5 flex-1 min-w-0">
          {isCorrect ? (
            <CheckCircle2 className="w-6 h-6 text-[#2D6A4F] shrink-0" />
          ) : timedOut ? (
            <Clock className="w-6 h-6 text-[#C23B22] shrink-0" />
          ) : (
            <XCircle className="w-6 h-6 text-[#C23B22] shrink-0" />
          )}
          <div className="min-w-0">
            <h3
              className={`font-display text-xl font-bold leading-tight ${
                isCorrect ? 'text-[#1B4332]' : 'text-[#8F2614]'
              }`}
            >
              {isCorrect
                ? `Correct! +${pointsAwarded} pts`
                : timedOut
                  ? 'Time’s Up! Barnaby slips back'
                  : 'Not quite! Barnaby slips back'}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569]">
              Correct answer:{' '}
              <strong className="text-[#142136]">
                {question.options[question.correctIndex]}
              </strong>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto px-5 h-11 rounded-xl bg-[#142136] hover:bg-[#1E3354] text-[#FFFDF8] font-bold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142136]"
        >
          <span>{isLastRound ? 'Reveal Final Verdict' : 'Next Round'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Host's Fact Card — bite-sized 2-3 English sentences */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wide text-[#1B3B6F]">
            Host’s Fact Card · Read aloud or summarize
          </span>
          <button
            type="button"
            aria-expanded={showRu}
            onClick={() => setShowRu((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#142136] hover:text-[#C23B22] px-2.5 py-1.5 rounded-lg bg-[#F6F1E7] border border-[#142136]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showRu ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showRu ? 'Hide RU Translation' : 'Host Translation (RU)'}</span>
          </button>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#142136] font-medium">
          {question.factEn}
        </p>

        {showRu && (
          <div
            className="animate-pop-in rounded-xl bg-[#F6F1E7] border border-[#142136]/12 px-3.5 py-2.5 text-sm leading-relaxed text-[#334155]"
            data-testid="host-ru-translation"
          >
            <span className="block text-xs font-bold text-[#5B4636] mb-0.5">
              Перевод для ведущей:
            </span>
            {question.factRu}
          </div>
        )}
      </div>
    </div>
  );
}
