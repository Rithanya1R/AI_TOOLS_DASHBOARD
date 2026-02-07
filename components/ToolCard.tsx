'use client';

import { AITool } from '@/types';

interface ToolCardProps {
  tool: AITool;
}

const categoryColors: Record<string, string> = {
  Text: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  Image: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  Audio: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  Video: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  Code: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  Productivity: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
  Other: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300',
};

export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <div className="glass-effect rounded-xl p-6 card-hover animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{tool.icon || '🤖'}</div>
          <div>
            <h3 className="text-lg font-semibold">{tool.name}</h3>
          </div>
        </div>
        <span className={`badge ${categoryColors[tool.category]}`}>
          {tool.category}
        </span>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {tool.description}
      </p>

      {tool.tags && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <a
        href={tool.website}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary w-full text-center inline-block"
      >
        Visit Tool →
      </a>
    </div>
  );
}