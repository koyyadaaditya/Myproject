// src/utils/storage.ts
import { QuizAttempt, QuizStats } from '../types/quiz';

const STORAGE_KEYS = {
  QUIZ_ATTEMPTS: 'quiz_attempts',
  THEME: 'theme_preference'
};

export const saveQuizAttempt = (attempt: QuizAttempt): void => {
  const attempts = getQuizAttempts();
  attempts.push(attempt);
  localStorage.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, JSON.stringify(attempts));
};

export const getQuizAttempts = (): QuizAttempt[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS);
  if (!stored) return [];

  try {
    const attempts = JSON.parse(stored);
    return attempts.map((attempt: any) => ({
      ...attempt,
      completedAt: new Date(attempt.completedAt),
      quizData: {
        ...attempt.quizData,
        metadata: {
          ...attempt.quizData.metadata,
          generatedAt: new Date(attempt.quizData.metadata.generatedAt),
          fileName: attempt.quizData.metadata.fileName
        }
      }
    }));
  } catch {
    return [];
  }
};

export const getQuizStats = (): QuizStats => {
  const attempts = getQuizAttempts();

  if (attempts.length === 0) {
    return {
      totalQuizzes: 0,
      averageScore: 0,
      scoresByDifficulty: { Easy: [], Medium: [], Hard: [] },
      accuracyOverTime: []
    };
  }

  const totalQuizzes = attempts.length;
  const averageScore = attempts.reduce((sum, attempt) => sum + attempt.score, 0) / totalQuizzes;

  const scoresByDifficulty = attempts.reduce((acc, attempt) => {
    const difficulty = attempt.quizData.metadata.difficulty;
    if (!acc[difficulty]) acc[difficulty] = [];
    acc[difficulty].push(attempt.score);
    return acc;
  }, {} as Record<string, number[]>);

  const accuracyOverTime = attempts
    .sort((a, b) => a.completedAt.getTime() - b.completedAt.getTime())
    .map(attempt => ({
      date: attempt.completedAt,
      score: attempt.score
    }));

  return {
    totalQuizzes,
    averageScore,
    scoresByDifficulty,
    accuracyOverTime
  };
};

export const saveTheme = (theme: 'light' | 'dark'): void => {
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
};

export const getTheme = (): 'light' | 'dark' => {
  const stored = localStorage.getItem(STORAGE_KEYS.THEME);
  return (stored as 'light' | 'dark') || 'light';
};
