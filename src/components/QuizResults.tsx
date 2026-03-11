import React from 'react';
import { CheckCircle, XCircle, RotateCcw, Download } from 'lucide-react';
import { QuizAttempt } from '../types/quiz';

interface QuizResultsProps {
  attempt: QuizAttempt;
  onRestart: () => void;
}

export const QuizResults: React.FC<QuizResultsProps> = ({ attempt, onRestart }) => {
  const { quizData, userAnswers, score, timeSpent } = attempt;
  const percentage = Math.round((score / quizData.questions.length) * 100);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600 dark:text-green-400';
    if (percentage >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreBgColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-100 dark:bg-green-900/20';
    if (percentage >= 60) return 'bg-yellow-100 dark:bg-yellow-900/20';
    return 'bg-red-100 dark:bg-red-900/20';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Score Summary */}
      <div className={`${getScoreBgColor(percentage)} rounded-lg p-6 text-center`}>
        <div className={`text-6xl font-bold ${getScoreColor(percentage)} mb-2`}>
          {percentage}%
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Quiz Complete!
        </h2>
        <div className="flex justify-center items-center space-x-6 text-gray-600 dark:text-gray-400">
          <span>Score: {score}/{quizData.questions.length}</span>
          <span>Time: {formatTime(timeSpent)}</span>
          <span>Difficulty: {quizData.metadata.difficulty}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={onRestart}
          className="flex items-center space-x-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          <RotateCcw size={18} />
          <span>Take Another Quiz</span>
        </button>
        <button className="flex items-center space-x-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors">
          <Download size={18} />
          <span>Export Results</span>
        </button>
      </div>

      {/* Detailed Results */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Question Review</h3>
        {quizData.questions.map((question, index) => {
          const userAnswer = userAnswers[index];
          const isCorrect = userAnswer === question.correct_answer;
          
          return (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-start space-x-3 mb-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isCorrect 
                    ? 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
                }`}>
                  {isCorrect ? <CheckCircle size={18} /> : <XCircle size={18} />}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Question {index + 1}: {question.question}
                  </h4>
                  
                  <div className="space-y-2 mb-4">
                    {Object.entries(question.options).map(([key, value]) => (
                      <div
                        key={key}
                        className={`p-3 rounded-lg border ${
                          key === question.correct_answer
                            ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                            : key === userAnswer && !isCorrect
                              ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                              : 'border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        <span className="font-medium">{key}. </span>
                        {value}
                        {key === question.correct_answer && (
                          <span className="ml-2 text-sm font-medium text-green-600 dark:text-green-400">
                            (Correct)
                          </span>
                        )}
                        {key === userAnswer && !isCorrect && (
                          <span className="ml-2 text-sm font-medium text-red-600 dark:text-red-400">
                            (Your answer)
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h5 className="font-medium text-blue-900 dark:text-blue-300 mb-2">Explanation:</h5>
                    <p className="text-blue-800 dark:text-blue-200">{question.explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};