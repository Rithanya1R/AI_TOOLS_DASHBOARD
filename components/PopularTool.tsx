'use client';

import { AITool } from '@/types';

interface PopularToolsProps {
  tools: AITool[];
}

export default function PopularTools({ tools }: PopularToolsProps) {
  const featured = tools.filter(t => t.featured).slice(0, 5);

  return (
    <div className="glass-effect rounded-xl p-6 mb-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center space-x-2">
        <span>🔥</span>
        <span>Most Popular</span>
      </h2>
      <div className="space-y-3">
        {featured.map((tool) => (
          <div
            key={tool.id}
            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          >
            <span className="text-2xl">{tool.icon || '🤖'}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{tool.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{tool.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}