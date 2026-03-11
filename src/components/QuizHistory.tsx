import React, { useState } from 'react';
import { Calendar, Clock, Target, Eye, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { getQuizAttempts } from '../utils/storage';
import { QuizAttempt } from '../types/quiz';
import { QuizResults } from './QuizResults';

export const QuizHistory: React.FC = () => {
  const [attempts] = useState<QuizAttempt[]>(() => getQuizAttempts());
  const [selectedAttempt, setSelectedAttempt] = useState<QuizAttempt | null>(null);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return 'text-green-600 dark:text-green-400';
    if (percentage >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300';
      case 'Medium': return 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300';
      case 'Hard': return 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  if (selectedAttempt) {
    return (
      <div>
        <button
          onClick={() => setSelectedAttempt(null)}
          className="mb-6 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          ← Back to History
        </button>
        <QuizResults 
          attempt={selectedAttempt} 
          onRestart={() => setSelectedAttempt(null)} 
        />
      </div>
    );
  }

  if (attempts.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar size={32} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No Quiz History
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Your completed quizzes will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Quiz History</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Review your past quiz attempts and performance
        </p>
      </div>

      <div className="space-y-4">
        {attempts
          .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime())
          .map((attempt) => (
            <div
              key={attempt.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {attempt.quizData.metadata.fileName}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(attempt.quizData.metadata.difficulty)}`}>
                      {attempt.quizData.metadata.difficulty}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{format(attempt.completedAt, 'MMM dd, yyyy')}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{formatTime(attempt.timeSpent)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target size={14} />
                      <span className={getScoreColor(attempt.score, attempt.quizData.questions.length)}>
                        {attempt.score}/{attempt.quizData.questions.length} ({Math.round((attempt.score / attempt.quizData.questions.length) * 100)}%)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                  <button
                    onClick={() => setSelectedAttempt(attempt)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    <Eye size={16} />
                    <span>Review</span>
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};