export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface QuizData {
  questions: {
    question: string;
    options: {
      A: string;
      B: string;
      C: string;
      D: string;
    };
    correct_answer: string;
    explanation: string;
  }[];
  metadata: {
    difficulty: DifficultyLevel;
    generatedAt: Date;
   fileName: string;
  };
}

export interface QuizAttempt {
  id: string;
  quizData: QuizData;
  userAnswers: Record<number, string>;
  score: number;
  completedAt: Date;
  timeSpent: number;
}

export interface QuizStats {
  totalQuizzes: number;
  averageScore: number;
  scoresByDifficulty: Record<string, number[]>;
  accuracyOverTime: {
    date: Date;
    score: number;
  }[];
}
