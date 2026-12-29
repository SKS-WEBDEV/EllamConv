import React from 'react';
import { extensionOf, targetsFor } from '../formats.js';
import { kindOf } from '../kinds.js';

export const formatSize = (bytes) =>
  bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1048576).toFixed(1)} MB`;

function Row({ item, running, onEdit, onRemove }) {
  const { file, target, status, progress, error, result } = item;
  const ext = extensionOf(file.name);

  return (
    <li className={`kind-${kindOf(ext)} row`}>
      {status === 'working' && (
        <span aria-hidden="true" className={`row-fill ${progress ? '' : 'animate-pulse'}`} style={{ width: `${progress || 100}%` }} />
      )}
      <span aria-hidden="true" className="tile row-tile">{ext.slice(0, 4).toUpperCase() || '?'}</span>

      <div className="min-w-0">
        <p className="truncate font-semibold" title={file.name}>{file.name}</p>
        <p className="text-sm text-mist" role="status">
          {status === 'done' ? `${formatSize(file.size)} became ${formatSize(result.blob.size)}` : formatSize(file.size)}
          {status === 'working' && `, converting ${progress ? progress + '%' : ''}`}
        </p>
        {status === 'error' && <p role="alert" className="text-sm text-danger">{error}</p>}
      </div>

      <div className="row-actions">
        {target && (
          <>
            <label className="sr-only" htmlFor={`target-${item.id}`}>Output format for {file.name}</label>
            <select id={`target-${item.id}`} value={target} disabled={running} onChange={(e) => onEdit(item, e.target.value)} className="control w-20 md:w-24">
              {targetsFor(file.name).map((t) => (
                <option key={t} value={t}>{t.toUpperCase()}</option>
              ))}
            </select>
            <button type="button" disabled={running} onClick={() => onEdit(item, target)} className="btn-ghost" aria-label={`Settings for ${file.name}`}>
              Settings
            </button>
          </>
        )}
        {status === 'done' && (
          <a href={result.url} download={result.name} className="btn-primary">Download</a>
        )}
        <button type="button" disabled={running} onClick={() => onRemove(item.id)} className="btn-ghost" aria-label={`Remove ${file.name}`}>
          ✕
        </button>
      </div>
    </li>
  );
}

export default function Queue({ items, running, onEdit, onRemove }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <Row key={item.id} item={item} running={running} onEdit={onEdit} onRemove={onRemove} />
      ))}
    </ul>
  );
}
