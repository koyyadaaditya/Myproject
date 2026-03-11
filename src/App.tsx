import React, { useState } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { DifficultySelector } from './components/DifficultySelector';
import { QuizInterface } from './components/QuizInterface';
import { QuizResults } from './components/QuizResults';
import { Analytics } from './components/Analytics';
import { QuizHistory } from './components/QuizHistory';
import { generateQuizFromAPI } from './utils/quizGenerator';
import { saveQuizAttempt } from './utils/storage';
import { QuizData, QuizAttempt, DifficultyLevel } from './types/quiz';
import { Loader2 } from 'lucide-react';

type AppState = 'upload' | 'difficulty' | 'generating' | 'quiz' | 'results';
type TabState = 'upload' | 'analytics' | 'history';

function App() {
  const [activeTab, setActiveTab] = useState<TabState>('upload');
  const [appState, setAppState] = useState<AppState>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Medium');
  const [currentQuiz, setCurrentQuiz] = useState<QuizData | null>(null);
  const [currentAttempt, setCurrentAttempt] = useState<QuizAttempt | null>(null);

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    if (file) {
      setAppState('difficulty');
    } else {
      setAppState('upload');
    }
  };

  const handleGenerateQuiz = async () => {
    if (!selectedFile) return;

    setAppState('generating');
    
    try {
      const quizData = await generateQuizFromAPI(selectedFile, difficulty);
      setCurrentQuiz(quizData);
      setAppState('quiz');
    } catch (error) {
      console.error('Failed to generate quiz:', error);
      setAppState('difficulty');
    }
  };

  const handleQuizSubmit = (answers: Record<number, string>, timeSpent: number) => {
    if (!currentQuiz) return;

    const score = Object.entries(answers).reduce((total, [questionIndex, answer]) => {
      const questionIdx = parseInt(questionIndex);
      const correct = currentQuiz.questions[questionIdx]?.correct_answer === answer;
      return total + (correct ? 1 : 0);
    }, 0);

    const attempt: QuizAttempt = {
      id: Date.now().toString(),
      quizData: currentQuiz,
      userAnswers: answers,
      score,
      completedAt: new Date(),
      timeSpent
    };

    saveQuizAttempt(attempt);
    setCurrentAttempt(attempt);
    setAppState('results');
  };

  const handleRestart = () => {
    setSelectedFile(null);
    setCurrentQuiz(null);
    setCurrentAttempt(null);
    setAppState('upload');
    setActiveTab('upload');
  };

  const renderQuizFlow = () => {
    switch (appState) {
      case 'upload':
        return (
          <div className="text-center space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Generate Quiz from PDF
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Upload a PDF document and our AI will create personalized quiz questions 
                based on the content. Choose your difficulty level and test your knowledge!
              </p>
            </div>
            <FileUpload
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              isGenerating={false}
            />
          </div>
        );

      case 'difficulty':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Choose Difficulty Level
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Select how challenging you want your quiz to be
              </p>
            </div>
            <DifficultySelector
              selected={difficulty}
              onSelect={setDifficulty}
            />
            <div className="text-center">
              <button
                onClick={handleGenerateQuiz}
                className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors text-lg"
              >
                Generate Quiz
              </button>
            </div>
          </div>
        );

      case 'generating':
        return (
          <div className="text-center py-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Loader2 className="animate-spin text-blue-500" size={32} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Generating Your Quiz
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Our AI is analyzing your PDF and creating personalized questions...
            </p>
            <div className="max-w-md mx-auto bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }} />
            </div>
          </div>
        );

      case 'quiz':
        return currentQuiz ? (
          <QuizInterface
            quizData={currentQuiz}
            onSubmit={handleQuizSubmit}
          />
        ) : null;

      case 'results':
        return currentAttempt ? (
          <QuizResults
            attempt={currentAttempt}
            onRestart={handleRestart}
          />
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'upload' && renderQuizFlow()}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'history' && <QuizHistory />}
      </main>
    </div>
  );
}

export default App;
