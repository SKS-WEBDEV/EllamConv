import React from 'react';

const EXTENSION_CATEGORIES = {
  image: ['png', 'jpeg', 'jpg', 'webp', 'svg', 'gif', 'bmp'],
  media: ['mp3', 'mp4', 'wav', 'aac', 'flac', 'ogg', 'm4a', 'webm'],
  data: ['json', 'jsonl', 'yaml', 'yml', 'csv', 'tsv', 'xlsx', 'xls'],
  document: ['pdf', 'html', 'txt', 'docx', 'doc'],
  archive: ['zip'],
};

const CATEGORY_TARGETS = {
  image: ['png', 'jpeg', 'webp', 'pdf'],
  media: ['mp3', 'mp4', 'gif', 'wav', 'aac', 'flac', 'ogg', 'm4a'],
  data: ['json', 'jsonl', 'yaml', 'csv', 'tsv', 'xlsx'],
  document: ['html', 'pdf'],
  archive: ['zip'],
};

function getCategory(ext) {
  for (const [category, extensions] of Object.entries(EXTENSION_CATEGORIES)) {
    if (extensions.includes(ext.toLowerCase())) {
      return category;
    }
  }
  return null;
}

export default function FormatSelector({ file, onFormatSelect }) {
  const ext = file.name.split('.').pop();
  const category = getCategory(ext);
  const targets = category ? CATEGORY_TARGETS[category] : [];
  const defaultTarget = targets[0] || '';

  return (
    <div className="max-w-2xl mx-auto px-6 mb-6">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-dark-navy">Convert to</h3>
          <span className="text-xs font-medium text-gray-400 capitalize">
            {file.name}
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {targets.map((target) => {
            const id = `format-${file.id}-${target}`;
            return (
              <label key={target} className="flex items-center gap-2 p-3 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-700 hover:border-cyan-500 transition-all">
                <input
                  type="radio"
                  name={`format-${file.id}`}
                  id={id}
                  value={target}
                  defaultChecked={target === defaultTarget}
                  onChange={() => onFormatSelect(target)}
                  className="w-4 h-4 text-cyan-600 border-gray-600 rounded text-cyan-600 focus:ring-cyan-500"
                />
                <span className="text-xs text-gray-300 uppercase">{target.toUpperCase()}</span>
              </label>
            );
          })}
        </div>
        {targets.length === 0 && (
          <p className="text-xs text-gray-500 text-center">
            No conversion targets available for this file type.
          </p>
        )}
      </div>
    </div>
  );
}
