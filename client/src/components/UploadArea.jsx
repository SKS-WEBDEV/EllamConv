import React, { useState } from 'react';

export default function UploadArea({ onFiles, accept, compact = false, id = 'file-input', multiple = true, title = 'Drop files here' }) {
  const [active, setActive] = useState(false);

  const over = (e) => {
    e.preventDefault();
    setActive(true);
  };

  return (
    <div
      onDragEnter={over}
      onDragOver={over}
      onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setActive(false)}
      onDrop={(e) => {
        e.preventDefault();
        setActive(false);
        if (e.dataTransfer.files.length) onFiles(e.dataTransfer.files);
      }}
      className={`dropzone ${active ? 'dropzone-active' : ''} ${compact ? 'flex flex-wrap items-center justify-between gap-3 p-4' : 'grid min-h-72 place-content-center p-8 text-center'}`}
    >
      <p className={compact ? 'text-mist' : 'font-display text-2xl font-bold'}>
        {compact ? 'Drop more files here' : title}
      </p>
      {!compact && <p className="mb-6 mt-1 text-mist">or browse your device. Pick as many as you like.</p>}
      <label className={`${compact ? 'btn-ghost' : 'btn-primary mx-auto'} cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-marigold`}>
        {compact ? 'Add files' : 'Choose files'}
        <input
          id={id}
          type="file"
          multiple={multiple}
          accept={accept}
          className="sr-only"
          onChange={(e) => {
            if (e.target.files.length) onFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </label>
    </div>
  );
}
