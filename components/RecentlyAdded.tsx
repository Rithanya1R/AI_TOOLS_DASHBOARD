'use client';

import { AITool } from '@/types';

interface RecentlyAddedProps {
  tools: AITool[];
}

export default function RecentlyAdded({ tools }: RecentlyAddedProps) {
  const recent = [...tools]
    .sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || ''))
    .slice(0, 3);

  return (
    <div className="glass-effect rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center space-x-2">
        <span>✨</span>
        <span>Recently Added</span>
      </h2>
      <div className="space-y-4">
        {recent.map((tool) => (
          <div
            key={tool.id}
            className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-colors"
          >
            <div className="flex items-start space-x-3">
              <span className="text-2xl">{tool.icon || '🤖'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium mb-1">{tool.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                  {tool.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}