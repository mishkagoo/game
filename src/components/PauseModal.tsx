import { Play, RotateCcw, Home } from 'lucide-react';

interface PauseModalProps {
  open: boolean;
  roundNumber: number;
  onResume: () => void;
  onRestart: () => void;
  onExitToTitle: () => void;
}

export function PauseModal({
  open,
  roundNumber,
  onResume,
  onRestart,
  onExitToTitle,
}: PauseModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#142136]/55"
      role="dialog"
      aria-modal="true"
      aria-label="Game Paused"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#FFFDF8] border border-[#142136]/15 shadow-xl p-7 text-center animate-pop-in">
        <p className="text-xs font-bold text-[#64748B] mb-1">
          Round {roundNumber} of 10
        </p>
        <h2 className="font-display text-3xl font-bold text-[#142136] mb-2">
          Mission Paused
        </h2>
        <p className="text-sm text-[#475569] mb-6">
          Barnaby is catching his breath. Resume whenever the class is ready.
        </p>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={onResume}
            className="w-full h-12 rounded-xl bg-[#C23B22] hover:bg-[#A8311B] text-[#FFFDF8] font-bold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Resume Mission</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="w-full h-11 rounded-xl bg-[#F6F1E7] hover:bg-[#EFE7D8] border border-[#142136]/15 text-[#142136] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart from Round 1</span>
          </button>

          <button
            type="button"
            onClick={onExitToTitle}
            className="w-full h-11 rounded-xl bg-transparent hover:bg-[#F6F1E7] text-[#475569] hover:text-[#142136] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Title & Mode Setup</span>
          </button>
        </div>
      </div>
    </div>
  );
}
