import React, { useState, useCallback } from 'react';

export default function UploadArea({ onFiles, accept }) {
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
      e.target.value = '';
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
          ? 'bg-cyan-50 border-2 border-cyan-500'
          : 'bg-white border-2 border-dashed border-slate-300 hover:border-cyan-400'
      }`}
    >
      <div className="w-16 h-16 bg-cyan-50 rounded-full flex items-center justify-center mb-6 mx-auto">
        <svg className="w-8 h-8 text-cyan-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      </div>

      <div className="text-center mb-4">
        <p className="text-lg font-medium text-slate-900">
          Drop files here <span className="text-cyan-600 font-bold">or browse</span>
        </p>
      </div>

      <button
        onClick={() => document.getElementById('file-input').click()}
        className="mx-auto mb-2 flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-xl font-medium text-sm hover:bg-cyan-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-white"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3 2-3h5a2 2 0 012 2z" />
        </svg>
        Choose files
      </button>
        <input
          id="file-input"
          type="file"
          
          accept={accept}
          className="hidden"
          onChange={handleFileInputChange}
        />

      <p className="text-xs text-slate-500 text-center mt-4">
        No account required&nbsp;&nbsp;·&nbsp;&nbsp;Files stay private
      </p>
    </div>
  );
}
