import React, { useEffect, useState } from 'react';
import { downloadForOffline, offlineStatus, supported } from '../offline.js';

export default function OfflineCard() {
  const [status, setStatus] = useState(null);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!supported()) return;
    let alive = true;
    // No file list (development server) simply hides the card
    offlineStatus().then((s) => alive && setStatus(s), () => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!status) return null;

  const download = async () => {
    setError('');
    setProgress(0);
    try {
      await downloadForOffline(setProgress);
      setStatus(await offlineStatus());
    } catch (err) {
      setError(err.message || 'Download failed. Check your connection and free space.');
    }
    setProgress(null);
  };

  return (
    <section className="wrap pb-8" aria-labelledby="offline-title">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-panel p-4">
        <div className="min-w-[14rem] flex-1">
          <h2 id="offline-title" className="font-semibold">
            {status.ready ? 'Ready to use offline' : 'Use it without a connection'}
          </h2>
          <p className="text-sm text-mist" role="status">
            {status.ready
              ? 'Every converter is saved on this device.'
              : progress === null
                ? `Save every converter on this device (about ${Math.ceil(status.bytes / 1048576)} MB).`
                : `Downloading ${progress}%`}
          </p>
          {error && <p role="alert" className="text-sm text-danger">{error}</p>}
          {progress !== null && <progress max="100" value={progress} className="mt-2 h-2 w-full accent-marigold" />}
        </div>
        {!status.ready && (
          <button type="button" onClick={download} disabled={progress !== null} className="btn-primary">
            Download for offline use
          </button>
        )}
      </div>
    </section>
  );
}
