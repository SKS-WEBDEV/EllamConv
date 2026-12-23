import React, { useState, useCallback } from 'react';

export default function UploadArea({ onFiles }) {
  const [isDragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files.length) {
      onFiles(e.dataTransfer.files);
    }
  }, [onFiles]);

  const handleFileInputChange = useCallback((e) => {
    if (e.target.files.length) {
      onFiles(e.target.files);
    }
  }, [onFiles]);

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`max-w-2xl mx-auto px-6 rounded-2xl p-8 transition-all duration-200 ${
        isDragActive
          ? 'bg-electric-purple/5 border-2 border-electric-purple shadow-[0_0_40px_rgba(89,56,245,0.15)]'
          : 'bg-lavender-light border-2 border-dashed border-electric-purple/30 hover:border-electric-purple/50 hover:shadow-[0_0_40px_rgba(89,56,245,0.1)]'
      }`}
    >
      <div className="w-16 h-16 bg-electric-purple/10 rounded-full flex items-center justify-center mb-6 mx-auto">
        <svg className="w-8 h-8 text-electric-purple" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </div>

      <div className="text-center mb-4">
        <p className="text-lg font-medium text-dark-navy">
          Drop files here <span className="text-electric-purple font-bold">or browse</span>
        </p>
      </div>

      <button
        onClick={() => document.getElementById('file-input').click()}
        className="mx-auto mb-2 flex items-center gap-2 px-6 py-3 bg-electric-purple text-white rounded-xl font-medium text-sm hover:bg-electric-purple/90 transition-colors focus:outline-none focus:ring-2 focus:ring-electric-purple focus:ring-offset-2 focus:ring-offset-white"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3 2-3h5a2 2 0 012 2z" />
        </svg>
        Choose files
        <input
          id="file-input"
          type="file"
          multiple
          className="hidden"
          onChange={handleFileInputChange}
        />
      </button>

      <p className="text-xs text-slate-500 text-center mt-4">
        No account required&nbsp;&nbsp;·&nbsp;&nbsp;Files stay private
      </p>
    </div>
  );
}
