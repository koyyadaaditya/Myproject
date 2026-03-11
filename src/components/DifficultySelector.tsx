import React from 'react';
import { Brain, Zap, Target } from 'lucide-react';
import { DifficultyLevel } from '../types/quiz';

interface DifficultySelectorProps {
  selected: DifficultyLevel;
  onSelect: (difficulty: DifficultyLevel) => void;
  disabled?: boolean;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({ 
  selected, 
  onSelect, 
  disabled = false 
}) => {
  const difficulties: Array<{
    level: DifficultyLevel;
    icon: React.ReactNode;
    description: string;
    color: string;
  }> = [
    {
      level: 'Easy',
      icon: <Zap size={20} />,
      description: 'Factual questions from the text',
      color: 'green'
    },
    {
      level: 'Medium',
      icon: <Brain size={20} />,
      description: 'Conceptual understanding required',
      color: 'yellow'
    },
    {
      level: 'Hard',
      icon: <Target size={20} />,
      description: 'Analytical and critical thinking',
      color: 'red'
    }
  ];

  const getColorClasses = (color: string, isSelected: boolean) => {
    const baseClasses = "flex-1 p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer";
    
    if (disabled) {
      return `${baseClasses} opacity-50 cursor-not-allowed border-gray-200 dark:border-gray-700`;
    }

    switch (color) {
      case 'green':
        return `${baseClasses} ${
          isSelected
            ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
            : 'border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-600'
        }`;
      case 'yellow':
        return `${baseClasses} ${
          isSelected
            ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
            : 'border-gray-200 dark:border-gray-700 hover:border-yellow-300 dark:hover:border-yellow-600'
        }`;
      case 'red':
        return `${baseClasses} ${
          isSelected
            ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
            : 'border-gray-200 dark:border-gray-700 hover:border-red-300 dark:hover:border-red-600'
        }`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
        Select Difficulty Level
      </h3>
      <div className="flex flex-col sm:flex-row gap-3">
        {difficulties.map(({ level, icon, description, color }) => (
          <div
            key={level}
            onClick={() => !disabled && onSelect(level)}
            className={getColorClasses(color, selected === level)}
          >
            <div className="flex items-center space-x-3 mb-2">
              {icon}
              <span className="font-medium">{level}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};