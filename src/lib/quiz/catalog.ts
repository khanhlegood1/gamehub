/**
 * The list behind the quiz hub (/chip/quiz): every game with a "Chip đố bạn" quiz. Server only, so the
 * questions and the game descriptions never reach the browser with the list.
 */
import { quizGameIds } from '@/src/lib/quiz/daily';
import { ownGames } from '@/src/data/own-games';
import { playPath } from '@/src/data/play-path';

/** Filter groups: the big categories keep their own, the ones with one or two games share "other". */
export const QUIZ_GROUPS = ['puzzle', 'arcade', 'quiz', 'other'] as const;
export type QuizGroup = (typeof QUIZ_GROUPS)[number];

export const quizGroupOf = (category: string): QuizGroup => (QUIZ_GROUPS as readonly string[]).includes(category) ? (category as QuizGroup) : 'other';

/** The English address of a game's quiz: the same word as its play page. */
export const quizSlug = (gameId: string): string => playPath(gameId).slice('/play/'.length);
export const quizPath = (gameId: string): string => `/chip/quiz/${quizSlug(gameId)}`;

/** Every quiz with its game, in the hub's order. */
export const quizGames = () => quizGameIds.flatMap((id) => ownGames.filter((g) => g.id === id));
