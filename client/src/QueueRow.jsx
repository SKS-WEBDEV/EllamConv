import React from 'react';

export default function QueueRow({ item, onRemove }) {
  return (
    <div className="flex items-center justify-between p-2 bg-gray-800 border border-gray-700 rounded">
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-200 truncate w-48">{item.file.name}</span>
        <span className="text-xs text-gray-500">{item.status}</span>
        {item.status === 'converting' && (
          <span className="text-xs text-cyan-400">{item.progress}%</span>
        )}
      </div>
      <button
        type="button"
        onClick={() => onRemove && onRemove(item.id)}
        className="text-xs text-red-400 hover:text-red-300"
      >
        Remove
      </button>
    </div>
  );
}
