import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BASE_POINTS,
  DOUBLE_POINTS,
  TRACK_MAX,
  TRACK_MIN,
  TRACK_START,
  WIN_POSITION_THRESHOLD,
  createInitialState,
  getBarnabyEmotion,
  getCurrentQuestion,
  getTeamWinner,
  handleTimeout,
  nextRound,
  startGame,
  submitAnswer,
  togglePause,
  useFiftyFifty,
  useHint,
} from './engine';
import { IDIOM_FLASHCARDS, QUIZ_QUESTIONS } from './questions';

test('dataset includes exactly 10 educational rounds and 4 idiom flashcards', () => {
  assert.equal(QUIZ_QUESTIONS.length, 10);
  assert.equal(IDIOM_FLASHCARDS.length, 4);
  assert.equal(QUIZ_QUESTIONS[9].isDoublePoints, true);

  for (const q of QUIZ_QUESTIONS) {
    assert.equal(q.options.length, 4);
    assert.ok(q.factEn.length > 30);
    assert.ok(q.factRu.length > 30);
    assert.ok(q.keyWords.length >= 3);
  }
});

test('correct answer moves Barnaby forward and awards points', () => {
  let state = startGame({
    mode: 'coop',
    teamNames: ['A', 'B'],
    timerEnabled: false,
    timerSeconds: 30,
  });
  assert.equal(state.phase, 'playing');
  assert.equal(state.barnabyPosition, TRACK_START);

  const q1 = getCurrentQuestion(state);
  state = submitAnswer(state, q1.correctIndex);

  assert.equal(state.phase, 'feedback');
  assert.equal(state.lastAnswerCorrect, true);
  assert.equal(state.barnabyPosition, TRACK_START + 1);
  assert.equal(state.coopScore, BASE_POINTS);
  assert.equal(getBarnabyEmotion(state), 'happy');
});

test('wrong answer and timeout move Barnaby backward toward oven and clamp at 0', () => {
  let state = startGame({
    mode: 'coop',
    teamNames: ['A', 'B'],
    timerEnabled: true,
    timerSeconds: 20,
  });

  // Trigger 4 wrong/timeout steps from TRACK_START = 3 -> should clamp at 0
  for (let i = 0; i < 4; i++) {
    const q = getCurrentQuestion(state);
    const wrongIdx = (q.correctIndex + 1) % 4;
    state = i === 3 ? handleTimeout(state) : submitAnswer(state, wrongIdx);
    assert.equal(state.lastAnswerCorrect, false);
    if (i < 3) {
      state = nextRound(state);
    }
  }

  assert.equal(state.barnabyPosition, TRACK_MIN);
  assert.equal(getBarnabyEmotion(state), 'panicking');
});

test('50/50 removes two wrong options and prevents choosing eliminated options', () => {
  let state = startGame({
    mode: 'coop',
    teamNames: ['A', 'B'],
    timerEnabled: false,
    timerSeconds: 30,
  });
  const q1 = getCurrentQuestion(state);

  state = useFiftyFifty(state);
  assert.equal(state.eliminatedOptions.length, 2);
  assert.equal(state.eliminatedOptions.includes(q1.correctIndex), false);
  assert.equal(state.coopFiftyFiftyLeft, 1);

  // Attempting to select an eliminated option is ignored
  const before = state;
  state = submitAnswer(state, state.eliminatedOptions[0]);
  assert.equal(state, before);

  // Hint reveals hint and decrements count
  state = useHint(state);
  assert.equal(state.hintRevealed, true);
  assert.equal(state.coopHintLeft, 1);
});

test('2-Team Battle alternates turns, tracks separate scores, and doubles round 10 points', () => {
  let state = startGame({
    mode: 'teams',
    teamNames: ['Eagles', 'Owls'],
    timerEnabled: false,
    timerSeconds: 30,
  });

  // Play all 10 rounds: Team 0 gets 4 right, Team 1 gets all 5 right (including round 10 x2)
  for (let i = 0; i < 10; i++) {
    const expectedTeam = i % 2 === 0 ? 0 : 1;
    assert.equal(state.activeTeamIndex, expectedTeam);

    const q = getCurrentQuestion(state);
    const pick = i === 0 ? (q.correctIndex + 1) % 4 : q.correctIndex;
    state = submitAnswer(state, pick);

    if (i === 9) {
      assert.equal(state.lastPointsAwarded, DOUBLE_POINTS);
    }
    state = nextRound(state);
  }

  assert.equal(state.phase, 'gameover');
  assert.equal(state.outcome, 'pardon');
  assert.equal(state.barnabyPosition, TRACK_MAX);
  assert.equal(state.teams[0].score, 400);
  assert.equal(state.teams[1].score, 4 * BASE_POINTS + DOUBLE_POINTS);
  assert.equal(getTeamWinner(state).winnerName, 'Owls');
  assert.equal(getBarnabyEmotion(state), 'triumphant');
});

test('failing below pardon threshold triggers comedic parachute & pizza ending', () => {
  let state = startGame({
    mode: 'coop',
    teamNames: ['Pilgrims', 'Pumpkins'],
    timerEnabled: false,
    timerSeconds: 30,
  });

  // Get only 3 right out of 10 -> finishes well below WIN_POSITION_THRESHOLD
  for (let i = 0; i < 10; i++) {
    const q = getCurrentQuestion(state);
    const pick = i < 3 ? q.correctIndex : (q.correctIndex + 1) % 4;
    state = submitAnswer(state, pick);
    if (i < 9) {
      state = nextRound(state);
    }
  }

  assert.ok(state.barnabyPosition < WIN_POSITION_THRESHOLD);
  state = nextRound(state);
  assert.equal(state.phase, 'gameover');
  assert.equal(state.outcome, 'parachute');
  assert.equal(getBarnabyEmotion(state), 'panicking');
});

test('pause and resume preserve active phase', () => {
  let state = startGame(createInitialState().config);
  state = togglePause(state);
  assert.equal(state.phase, 'paused');
  state = togglePause(state);
  assert.equal(state.phase, 'playing');
});
