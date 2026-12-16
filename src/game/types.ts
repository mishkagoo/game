export type GameMode = 'coop' | 'teams';

export type GamePhase = 'title' | 'playing' | 'feedback' | 'paused' | 'gameover';

export type BarnabyEmotion =
  | 'calm'
  | 'excited'
  | 'happy'
  | 'nervous'
  | 'panicking'
  | 'triumphant';

export type QuestionCategory =
  | 'History & Basics'
  | 'Myth or Fact'
  | 'Cultural Tradition'
  | 'Living English Idioms';

export interface VocabItem {
  word: string;
  transcription?: string;
  ru: string;
  example?: string;
}

export interface QuizQuestion {
  id: number;
  roundNumber: number;
  category: QuestionCategory;
  isDoublePoints?: boolean;
  sceneId: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint: string;
  factEn: string;
  factRu: string;
  barnabyCorrectQuote: string;
  barnabyWrongQuote: string;
  barnabyPromptQuote: string;
  keyWords: VocabItem[];
}

export interface IdiomFlashcard {
  id: string;
  idiom: string;
  literalJoke: string;
  meaningEn: string;
  meaningRu: string;
  exampleEn: string;
}

export interface TeamInfo {
  id: 0 | 1;
  name: string;
  score: number;
  correctCount: number;
  fiftyFiftyLeft: number;
  hintLeft: number;
}

export interface GameConfig {
  mode: GameMode;
  teamNames: [string, string];
  timerEnabled: boolean;
  timerSeconds: number;
}

export interface RoundOutcomeRecord {
  roundNumber: number;
  questionId: number;
  teamIndex: 0 | 1 | null;
  selectedIndex: number | null; // null if timed out
  isCorrect: boolean;
  pointsAwarded: number;
  timedOut: boolean;
}

export interface GameState {
  phase: GamePhase;
  previousPhaseBeforePause: 'playing' | 'feedback' | null;
  config: GameConfig;
  currentRoundIndex: number; // 0..9
  barnabyPosition: number; // 0 (Oven) .. 10 (White House)
  activeTeamIndex: 0 | 1; // used in 'teams' mode
  teams: [TeamInfo, TeamInfo];
  coopScore: number;
  coopCorrectCount: number;
  coopFiftyFiftyLeft: number;
  coopHintLeft: number;
  eliminatedOptions: number[];
  hintRevealed: boolean;
  lastAnswerIndex: number | null;
  lastAnswerCorrect: boolean | null;
  lastTimedOut: boolean;
  lastPointsAwarded: number;
  barnabySpeech: string;
  history: RoundOutcomeRecord[];
  outcome: 'pardon' | 'parachute' | null;
}
