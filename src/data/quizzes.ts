import type { Locale } from '../i18n/locale';
import type { QuizQuestion } from '../types';
import { EN_QUIZZES } from './quizzes.en';
import { ZH_QUIZZES } from './quizzes.zh';

const QUIZZES_BY_LOCALE: Record<Locale, Record<string, QuizQuestion[]>> = {
  en: EN_QUIZZES,
  zh: ZH_QUIZZES,
};

export const QUIZZES = EN_QUIZZES;

export function getQuizzes(locale: Locale): Record<string, QuizQuestion[]> {
  return QUIZZES_BY_LOCALE[locale] ?? EN_QUIZZES;
}

export function getQuiz(locale: Locale, moduleId: string): QuizQuestion[] {
  const englishQuiz = EN_QUIZZES[moduleId];
  const localizedQuiz = getQuizzes(locale)[moduleId];

  if (!englishQuiz) return localizedQuiz ?? [];
  if (!localizedQuiz) return englishQuiz;

  const localizedQuestionsById = new Map(localizedQuiz.map(question => [question.id, question]));
  return englishQuiz.map(question => localizedQuestionsById.get(question.id) ?? question);
}
