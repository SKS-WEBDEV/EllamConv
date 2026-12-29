import React, { useState, useSyncExternalStore } from 'react';
import { canPrompt, isInstalled, isIos, promptInstall, subscribe } from '../install.js';

const KEY = 'ellamconv-install-dismissed';
const SNOOZE = 14 * 24 * 60 * 60 * 1000;

function recentlyDismissed() {
  try {
    return Date.now() - Number(localStorage.getItem(KEY) || 0) < SNOOZE;
  } catch {
    return false;
  }
}

export default function InstallPrompt() {
  const available = useSyncExternalStore(subscribe, canPrompt);
  const [dismissed, setDismissed] = useState(recentlyDismissed);
  const ios = isIos();

  if (dismissed || isInstalled() || (!available && !ios)) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {
      // storage blocked: hidden until the next visit
    }
  };

  return (
    <aside aria-label="Install EllamConv" className="wrap">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-panel p-4">
        <img src="/icon.svg" alt="" className="h-10 w-10" />
        <div className="min-w-[12rem] flex-1">
          <p className="font-semibold">Install EllamConv</p>
          <p className="text-sm text-mist">
            {available ? 'Open it from your home screen or desktop, like any other app.' : 'Tap Share, then "Add to Home Screen".'}
          </p>
        </div>
        <button type="button" onClick={dismiss} className="btn-ghost">Not now</button>
        {available && <button type="button" onClick={promptInstall} className="btn-primary">Install</button>}
      </div>
    </aside>
  );
}
