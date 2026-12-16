import { QUIZ_QUESTIONS } from './questions';
import type {
  BarnabyEmotion,
  GameConfig,
  GameState,
  QuizQuestion,
  TeamInfo,
} from './types';

export const TRACK_MIN = 0; // Kitchen Oven
export const TRACK_MAX = 10; // White House Pardon Podium
export const TRACK_START = 3; // Starting milestone outside the oven
export const WIN_POSITION_THRESHOLD = 6; // Safe White House lawn threshold after 10 rounds
export const BASE_POINTS = 100;
export const DOUBLE_POINTS = 200;

export const DEFAULT_CONFIG: GameConfig = {
  mode: 'coop',
  teamNames: ['Team Pilgrims', 'Team Pumpkins'],
  timerEnabled: false,
  timerSeconds: 30,
};

function createTeam(id: 0 | 1, rawName: string, fallback: string): TeamInfo {
  const trimmed = rawName.trim();
  return {
    id,
    name: trimmed.length > 0 ? trimmed : fallback,
    score: 0,
    correctCount: 0,
    fiftyFiftyLeft: 1,
    hintLeft: 1,
  };
}

export function createInitialState(partialConfig?: Partial<GameConfig>): GameState {
  const config: GameConfig = {
    mode: partialConfig?.mode ?? DEFAULT_CONFIG.mode,
    teamNames: [
      partialConfig?.teamNames?.[0] ?? DEFAULT_CONFIG.teamNames[0],
      partialConfig?.teamNames?.[1] ?? DEFAULT_CONFIG.teamNames[1],
    ],
    timerEnabled: partialConfig?.timerEnabled ?? DEFAULT_CONFIG.timerEnabled,
    timerSeconds: partialConfig?.timerSeconds ?? DEFAULT_CONFIG.timerSeconds,
  };

  return {
    phase: 'title',
    previousPhaseBeforePause: null,
    config,
    currentRoundIndex: 0,
    barnabyPosition: TRACK_START,
    activeTeamIndex: 0,
    teams: [
      createTeam(0, config.teamNames[0], 'Team Pilgrims'),
      createTeam(1, config.teamNames[1], 'Team Pumpkins'),
    ],
    coopScore: 0,
    coopCorrectCount: 0,
    coopFiftyFiftyLeft: 2,
    coopHintLeft: 2,
    eliminatedOptions: [],
    hintRevealed: false,
    lastAnswerIndex: null,
    lastAnswerCorrect: null,
    lastTimedOut: false,
    lastPointsAwarded: 0,
    barnabySpeech:
      'Gobble-gobble! Help me escape the oven and reach the White House for my Presidential Pardon!',
    history: [],
    outcome: null,
  };
}

export function getCurrentQuestion(state: GameState): QuizQuestion {
  const idx = Math.max(0, Math.min(state.currentRoundIndex, QUIZ_QUESTIONS.length - 1));
  return QUIZ_QUESTIONS[idx];
}

export function startGame(config: GameConfig): GameState {
  const fresh = createInitialState(config);
  const firstQuestion = QUIZ_QUESTIONS[0];
  return {
    ...fresh,
    phase: 'playing',
    barnabySpeech: firstQuestion.barnabyPromptQuote,
  };
}

export function getAvailableLifelines(state: GameState): {
  fiftyFiftyLeft: number;
  hintLeft: number;
} {
  if (state.config.mode === 'coop') {
    return {
      fiftyFiftyLeft: state.coopFiftyFiftyLeft,
      hintLeft: state.coopHintLeft,
    };
  }
  const activeTeam = state.teams[state.activeTeamIndex];
  return {
    fiftyFiftyLeft: activeTeam.fiftyFiftyLeft,
    hintLeft: activeTeam.hintLeft,
  };
}

export function useFiftyFifty(state: GameState): GameState {
  if (state.phase !== 'playing') return state;
  if (state.eliminatedOptions.length > 0) return state;

  const { fiftyFiftyLeft } = getAvailableLifelines(state);
  if (fiftyFiftyLeft <= 0) return state;

  const question = getCurrentQuestion(state);
  // Deterministically pick 2 wrong options (stable & testable)
  const wrongIndices = [0, 1, 2, 3].filter((i) => i !== question.correctIndex);
  // Rotate selection by round number so it feels varied yet deterministic
  const keepWrongIdx = wrongIndices[question.roundNumber % wrongIndices.length];
  const toEliminate = wrongIndices.filter((i) => i !== keepWrongIdx);

  if (state.config.mode === 'coop') {
    return {
      ...state,
      coopFiftyFiftyLeft: state.coopFiftyFiftyLeft - 1,
      eliminatedOptions: toEliminate,
      barnabySpeech: '50/50 activated! Two decoys are out of the kitchen!',
    };
  }

  const nextTeams: [TeamInfo, TeamInfo] = [
    { ...state.teams[0] },
    { ...state.teams[1] },
  ];
  nextTeams[state.activeTeamIndex].fiftyFiftyLeft -= 1;

  return {
    ...state,
    teams: nextTeams,
    eliminatedOptions: toEliminate,
    barnabySpeech: `${nextTeams[state.activeTeamIndex].name} used 50/50! Much better odds for my feathers!`,
  };
}

export function useHint(state: GameState): GameState {
  if (state.phase !== 'playing') return state;
  if (state.hintRevealed) return state;

  const { hintLeft } = getAvailableLifelines(state);
  if (hintLeft <= 0) return state;

  if (state.config.mode === 'coop') {
    return {
      ...state,
      coopHintLeft: state.coopHintLeft - 1,
      hintRevealed: true,
      barnabySpeech: 'Psst! Check that clue — I whispered it straight from the farm!',
    };
  }

  const nextTeams: [TeamInfo, TeamInfo] = [
    { ...state.teams[0] },
    { ...state.teams[1] },
  ];
  nextTeams[state.activeTeamIndex].hintLeft -= 1;

  return {
    ...state,
    teams: nextTeams,
    hintRevealed: true,
    barnabySpeech: `Clue unlocked for ${nextTeams[state.activeTeamIndex].name}! Don’t let me down!`,
  };
}

function applyRoundResult(
  state: GameState,
  selectedIndex: number | null,
  timedOut: boolean
): GameState {
  if (state.phase !== 'playing') return state;

  const question = getCurrentQuestion(state);
  const isCorrect = !timedOut && selectedIndex === question.correctIndex;
  const pointsAwarded = isCorrect
    ? question.isDoublePoints
      ? DOUBLE_POINTS
      : BASE_POINTS
    : 0;

  // Track delta: +1 on normal correct (+2 on final x2 round), -1 on wrong/timeout
  const stepDelta = isCorrect ? (question.isDoublePoints ? 2 : 1) : -1;
  const nextPos = Math.max(
    TRACK_MIN,
    Math.min(TRACK_MAX, state.barnabyPosition + stepDelta)
  );

  const nextTeams: [TeamInfo, TeamInfo] = [
    { ...state.teams[0] },
    { ...state.teams[1] },
  ];

  let nextCoopScore = state.coopScore;
  let nextCoopCorrect = state.coopCorrectCount;

  if (state.config.mode === 'teams') {
    if (isCorrect) {
      nextTeams[state.activeTeamIndex].score += pointsAwarded;
      nextTeams[state.activeTeamIndex].correctCount += 1;
    }
  } else {
    if (isCorrect) {
      nextCoopScore += pointsAwarded;
      nextCoopCorrect += 1;
    }
  }

  const speech = timedOut
    ? 'Time’s up! The oven timer just dinged — run faster next round!'
    : isCorrect
      ? question.barnabyCorrectQuote
      : question.barnabyWrongQuote;

  return {
    ...state,
    phase: 'feedback',
    barnabyPosition: nextPos,
    teams: nextTeams,
    coopScore: nextCoopScore,
    coopCorrectCount: nextCoopCorrect,
    lastAnswerIndex: selectedIndex,
    lastAnswerCorrect: isCorrect,
    lastTimedOut: timedOut,
    lastPointsAwarded: pointsAwarded,
    barnabySpeech: speech,
    history: [
      ...state.history,
      {
        roundNumber: question.roundNumber,
        questionId: question.id,
        teamIndex: state.config.mode === 'teams' ? state.activeTeamIndex : null,
        selectedIndex,
        isCorrect,
        pointsAwarded,
        timedOut,
      },
    ],
  };
}

export function submitAnswer(state: GameState, optionIndex: number): GameState {
  if (state.phase !== 'playing') return state;
  if (state.eliminatedOptions.includes(optionIndex)) return state;
  return applyRoundResult(state, optionIndex, false);
}

export function handleTimeout(state: GameState): GameState {
  return applyRoundResult(state, null, true);
}

export function getOutcome(barnabyPosition: number): 'pardon' | 'parachute' {
  return barnabyPosition >= WIN_POSITION_THRESHOLD ? 'pardon' : 'parachute';
}

export function nextRound(state: GameState): GameState {
  if (state.phase !== 'feedback') return state;

  const isLastRound = state.currentRoundIndex >= QUIZ_QUESTIONS.length - 1;
  if (isLastRound) {
    const outcome = getOutcome(state.barnabyPosition);
    return {
      ...state,
      phase: 'gameover',
      outcome,
      barnabyPosition: outcome === 'pardon' ? TRACK_MAX : TRACK_MIN,
      barnabySpeech:
        outcome === 'pardon'
          ? 'OFFICIALLY PARDONED! Thank you, class — see you from my luxury farm!'
          : 'ABORT MISSION! Pull the parachute cord — somebody order pepperoni pizza!',
    };
  }

  const nextIndex = state.currentRoundIndex + 1;
  const nextQuestion = QUIZ_QUESTIONS[nextIndex];
  const nextTeam: 0 | 1 =
    state.config.mode === 'teams' ? (state.activeTeamIndex === 0 ? 1 : 0) : 0;

  return {
    ...state,
    phase: 'playing',
    currentRoundIndex: nextIndex,
    activeTeamIndex: nextTeam,
    eliminatedOptions: [],
    hintRevealed: false,
    lastAnswerIndex: null,
    lastAnswerCorrect: null,
    lastTimedOut: false,
    lastPointsAwarded: 0,
    barnabySpeech: nextQuestion.barnabyPromptQuote,
  };
}

export function togglePause(state: GameState): GameState {
  if (state.phase === 'playing' || state.phase === 'feedback') {
    return {
      ...state,
      phase: 'paused',
      previousPhaseBeforePause: state.phase,
    };
  }
  if (state.phase === 'paused' && state.previousPhaseBeforePause) {
    return {
      ...state,
      phase: state.previousPhaseBeforePause,
      previousPhaseBeforePause: null,
    };
  }
  return state;
}

export function getBarnabyEmotion(state: GameState): BarnabyEmotion {
  if (state.phase === 'title') return 'calm';

  if (state.phase === 'gameover') {
    return state.outcome === 'pardon' ? 'triumphant' : 'panicking';
  }

  if (state.phase === 'feedback') {
    if (state.lastAnswerCorrect) {
      return state.barnabyPosition >= TRACK_MAX ? 'triumphant' : 'happy';
    }
    return state.barnabyPosition <= 3 ? 'panicking' : 'nervous';
  }

  // During active question ('playing' or 'paused')
  if (state.barnabyPosition >= TRACK_MAX) return 'triumphant';
  if (state.barnabyPosition >= 7) return 'excited';
  if (state.barnabyPosition <= 1) return 'panicking';
  if (state.barnabyPosition <= 3) return 'nervous';

  const currentQuestion = getCurrentQuestion(state);
  if (currentQuestion.isDoublePoints) return 'excited';

  return 'calm';
}

export function getTeamWinner(state: GameState): {
  type: 'team0' | 'team1' | 'tie';
  winnerName: string;
} {
  const [t0, t1] = state.teams;
  if (t0.score > t1.score) return { type: 'team0', winnerName: t0.name };
  if (t1.score > t0.score) return { type: 'team1', winnerName: t1.name };
  return { type: 'tie', winnerName: `${t0.name} & ${t1.name}` };
}

export function getTotalCorrectAnswers(state: GameState): number {
  return state.history.filter((h) => h.isCorrect).length;
}
