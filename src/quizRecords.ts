import type { ContinentKey, Difficulty } from './engine/pool';

export type RecordStore = Pick<Storage, 'getItem' | 'setItem'>;

export interface QuizRecord {
  bestScore?: number;
  bestTimeMs?: number;
  completed?: true;
}

export type QuizRecords<L extends string = Difficulty> = Partial<Record<ContinentKey, Partial<Record<L, QuizRecord>>>>;

export interface QuizOutcome {
  score: number;
  timeMs: number;
  finished: boolean;
  errors: number;
}

export interface NewRecords {
  score: boolean;
  time: boolean;
}

const STORAGE_KEY = 'flags-quiz:quiz-records-v2';

export function loadQuizRecords(store: RecordStore): QuizRecords {
  const raw = store.getItem(STORAGE_KEY);
  return raw === null ? {} : (JSON.parse(raw) as QuizRecords);
}

export function quizRecord<L extends string>(records: QuizRecords<L>, continent: ContinentKey, level: L): QuizRecord {
  return records[continent]?.[level] ?? {};
}

// a best time is only ever saved for a finished quiz, so records written before `completed` existed still prove completion
export function isCompleted(record: QuizRecord): boolean {
  return record.completed === true || record.bestTimeMs !== undefined;
}

export function mergeQuizOutcome(previous: QuizRecord, outcome: QuizOutcome): { next: QuizRecord; newRecords: NewRecords } {
  const timeMs = Math.floor(outcome.timeMs / 1000) * 1000;
  const score = previous.bestScore === undefined || outcome.score > previous.bestScore;
  // score outranks time, as in the online ranking: a flawless quiz that scores more (the level gained countries) sets the time even if slower
  const fasterAtSameScore = outcome.score === previous.bestScore && timeMs < (previous.bestTimeMs ?? Infinity);
  const time = outcome.finished && outcome.errors === 0 && (previous.bestTimeMs === undefined || score || fasterAtSameScore);
  const next: QuizRecord = { ...previous };
  if (score) next.bestScore = outcome.score;
  if (time) next.bestTimeMs = timeMs;
  if (outcome.finished) next.completed = true;
  return { next, newRecords: { score, time } };
}

export function saveQuizOutcome(store: RecordStore, continent: ContinentKey, difficulty: Difficulty, outcome: QuizOutcome): NewRecords {
  const records = loadQuizRecords(store);
  const { next, newRecords } = mergeQuizOutcome(quizRecord(records, continent, difficulty), outcome);
  records[continent] = { ...records[continent], [difficulty]: next };
  store.setItem(STORAGE_KEY, JSON.stringify(records));
  return newRecords;
}
