import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { TrendingUp, Target, Clock, Award } from 'lucide-react';
import { getQuizStats } from '../utils/storage';
import { format } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export const Analytics: React.FC = () => {
  const stats = useMemo(() => getQuizStats(), []);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
      },
    },
  };

  const lineChartData = {
    labels: stats.accuracyOverTime.map(item => format(item.date, 'MMM dd')),
    datasets: [
      {
        label: 'Quiz Scores',
        data: stats.accuracyOverTime.map(item => item.score),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
      },
    ],
  };

  const barChartData = {
    labels: ['Easy', 'Medium', 'Hard'],
    datasets: [
      {
        label: 'Average Score',
        data: [
          stats.scoresByDifficulty.Easy?.length ? 
            stats.scoresByDifficulty.Easy.reduce((a, b) => a + b, 0) / stats.scoresByDifficulty.Easy.length : 0,
          stats.scoresByDifficulty.Medium?.length ? 
            stats.scoresByDifficulty.Medium.reduce((a, b) => a + b, 0) / stats.scoresByDifficulty.Medium.length : 0,
          stats.scoresByDifficulty.Hard?.length ? 
            stats.scoresByDifficulty.Hard.reduce((a, b) => a + b, 0) / stats.scoresByDifficulty.Hard.length : 0,
        ],
        backgroundColor: ['rgba(34, 197, 94, 0.8)', 'rgba(234, 179, 8, 0.8)', 'rgba(239, 68, 68, 0.8)'],
        borderColor: ['rgb(34, 197, 94)', 'rgb(234, 179, 8)', 'rgb(239, 68, 68)'],
        borderWidth: 1,
      },
    ],
  };

  const doughnutData = {
    labels: ['Easy', 'Medium', 'Hard'],
    datasets: [
      {
        data: [
          stats.scoresByDifficulty.Easy?.length || 0,
          stats.scoresByDifficulty.Medium?.length || 0,
          stats.scoresByDifficulty.Hard?.length || 0,
        ],
        backgroundColor: ['rgba(34, 197, 94, 0.8)', 'rgba(234, 179, 8, 0.8)', 'rgba(239, 68, 68, 0.8)'],
        borderColor: ['rgb(34, 197, 94)', 'rgb(234, 179, 8)', 'rgb(239, 68, 68)'],
        borderWidth: 2,
      },
    ],
  };

  if (stats.totalQuizzes === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp size={32} className="text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No Analytics Yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Take some quizzes to see your performance analytics here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Performance Analytics</h2>
        <p className="text-gray-600 dark:text-gray-400">Track your quiz performance over time</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center">
              <Award size={24} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Quizzes</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalQuizzes}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-lg flex items-center justify-center">
              <Target size={24} className="text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round(stats.averageScore * 10)}/10
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Accuracy Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round((stats.averageScore / 10) * 100)}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/40 rounded-lg flex items-center justify-center">
              <Clock size={24} className="text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Best Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.max(...stats.accuracyOverTime.map(item => item.score))}/10
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Score Progression</h3>
          <Line data={lineChartData} options={chartOptions} />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Average by Difficulty</h3>
          <Bar data={barChartData} options={chartOptions} />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quiz Distribution</h3>
          <div className="max-w-sm mx-auto">
            <Doughnut data={doughnutData} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Performance Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Easy Quizzes</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {stats.scoresByDifficulty.Easy?.length || 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Medium Quizzes</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {stats.scoresByDifficulty.Medium?.length || 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Hard Quizzes</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {stats.scoresByDifficulty.Hard?.length || 0}
              </span>
            </div>
            <hr className="border-gray-200 dark:border-gray-700" />
            <div className="flex justify-between items-center font-semibold">
              <span className="text-gray-900 dark:text-white">Total Completed</span>
              <span className="text-gray-900 dark:text-white">{stats.totalQuizzes}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};