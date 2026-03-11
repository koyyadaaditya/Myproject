import { QuizData, DifficultyLevel } from '../types/quiz';

export async function generateQuizFromAPI(file: File, difficulty: DifficultyLevel): Promise<QuizData> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("difficulty", difficulty);

  const response = await fetch("http://localhost:8000/generate-quiz/", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch quiz");
  }

  const rawQuiz = await response.json();

  return {
    ...rawQuiz,
    metadata: {
      difficulty,
      generatedAt: new Date(),
      fileName: file.name
    }
  };
}
