"use client";

import { useState } from "react";

export default function FitnessDashboard() {
  const [heightData] = useState([
    { date: "Jan", height: 168.5 },
    { date: "Feb", height: 169.0 },
    { date: "Mar", height: 169.2 },
    { date: "Apr", height: 169.5 },
    { date: "May", height: 170.0 },
    { date: "Jun", height: 170.3 },
  ]);

  const currentHeight = heightData[heightData.length - 1].height;
  const startHeight = heightData[0].height;
  const totalGrowth = currentHeight - startHeight;
  const maxHeight = Math.max(...heightData.map(d => d.height));
  const minHeight = Math.min(...heightData.map(d => d.height));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            Fitness Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your height progress over time
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Current Height
                </p>
                <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                  {currentHeight} cm
                </p>
              </div>
              <div className="h-12 w-12 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Total Growth
                </p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                  +{totalGrowth.toFixed(1)} cm
                </p>
              </div>
              <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Starting Height
                </p>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  {startHeight} cm
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Height Progress Chart
          </h2>
          
          <div className="relative h-80">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 w-16 flex flex-col justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>{maxHeight.toFixed(1)}</span>
              <span>{((maxHeight + minHeight) / 2).toFixed(1)}</span>
              <span>{minHeight.toFixed(1)}</span>
            </div>

            {/* Chart area */}
            <div className="ml-20 h-full relative">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map(i => (
                  <div key={i} className="border-t border-gray-200 dark:border-gray-700" />
                ))}
              </div>

              {/* Data visualization */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                {/* Area fill */}
                <defs>
                  <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="rgb(99, 102, 241)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Line path */}
                <polyline
                  points={heightData.map((d, i) => {
                    const x = (i / (heightData.length - 1)) * 100;
                    const y = ((maxHeight - d.height) / (maxHeight - minHeight)) * 100;
                    return `${x}%,${y}%`;
                  }).join(' ')}
                  fill="none"
                  stroke="rgb(99, 102, 241)"
                  strokeWidth="3"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Area fill path */}
                <polygon
                  points={
                    heightData.map((d, i) => {
                      const x = (i / (heightData.length - 1)) * 100;
                      const y = ((maxHeight - d.height) / (maxHeight - minHeight)) * 100;
                      return `${x}%,${y}%`;
                    }).join(' ') + ` 100%,100% 0%,100%`
                  }
                  fill="url(#areaGradient)"
                />

                {/* Data points */}
                {heightData.map((d, i) => {
                  const x = (i / (heightData.length - 1)) * 100;
                  const y = ((maxHeight - d.height) / (maxHeight - minHeight)) * 100;
                  return (
                    <circle
                      key={i}
                      cx={`${x}%`}
                      cy={`${y}%`}
                      r="4"
                      fill="rgb(99, 102, 241)"
                      vectorEffect="non-scaling-stroke"
                    />
                  );
                })}
              </svg>
            </div>

            {/* X-axis labels */}
            <div className="absolute bottom-0 left-20 right-0 flex justify-between pt-4 text-sm text-gray-600 dark:text-gray-400">
              {heightData.map((d, i) => (
                <span key={i} className="flex-1 text-center">{d.date}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Measurements */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Recent Measurements
          </h2>
          <div className="space-y-3">
            {heightData.slice().reverse().map((d, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {d.date}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">
                      {d.height} cm
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Height measurement
                    </p>
                  </div>
                </div>
                {i < heightData.length - 1 && (
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">
                    +{(d.height - heightData[heightData.length - i - 2].height).toFixed(1)} cm
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
