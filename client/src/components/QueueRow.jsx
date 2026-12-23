import React from 'react';

export default function QueueRow({ item, onRemove }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white border border-lavender-light rounded-xl">
      <div className="flex items-center gap-4 flex-1">
        <span className="text-sm text-dark-navy truncate max-w-[200px]">{item.file.name}</span>
        <span className="text-xs font-medium text-slate-500">{item.status}</span>
        {item.status === 'converting' && (
          <span className="text-xs text-electric-purple">{item.progress}%</span>
        )}
      </div>
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        className="text-xs text-slate-400 hover:text-electric-purple transition-colors"
      >
        Remove
      </button>
    </div>
  );
}
