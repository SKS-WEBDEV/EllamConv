import React from 'react';

export default function FileInput({ onFiles }) {
  return (
    <section className="max-w-xl mb-6">
      <label htmlFor="file-input" className="block mb-2 text-sm font-medium text-gray-300">
        Add files
      </label>
      <input
        id="file-input"
        type="file"
        multiple
        onChange={(e) => onFiles && onFiles(Array.from(e.target.files || []))}
        className="block w-full text-gray-400"
      />
    </section>
  );
}
