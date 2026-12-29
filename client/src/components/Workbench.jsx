import React, { useState } from 'react';
import JSZip from 'jszip';
import Hero from './Hero.jsx';
import UploadArea from './UploadArea.jsx';
import Queue from './Queue.jsx';
import SettingsModal from './SettingsModal.jsx';
import { TARGETS, targetsFor } from '../formats.js';
import { zipCollisionFreeName } from '../zip-tools.js';
import { useQueue } from '../useQueue.js';

const ACCEPT = Object.keys(TARGETS).map((ext) => '.' + ext).join(',');

async function downloadZip(results) {
  const zip = new JSZip();
  const names = [];
  for (const { name, blob } of results) {
    const unique = zipCollisionFreeName(name, names);
    names.push(unique);
    zip.file(unique, await blob.arrayBuffer());
  }
  const url = URL.createObjectURL(await zip.generateAsync({ type: 'blob' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: 'ellamconv-files.zip' });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export default function Workbench({ onLog }) {
  const { items, running, add, remove, clear, configure, convertAll, stop } = useQueue(onLog);
  const [editing, setEditing] = useState(null);
  const pending = items.filter((i) => i.target && i.status !== 'done').length;
  const results = items.filter((i) => i.result).map((i) => i.result);
  const edit = (item, target) => setEditing({ id: item.id, target });
  const editingItem = editing && items.find((i) => i.id === editing.id);

  return (
    <main className="wrap">
      {items.length === 0 ? (
        <section className="grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-20">
          <Hero />
          <UploadArea onFiles={add} accept={ACCEPT} />
        </section>
      ) : (
        <section className="py-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h1 className="font-display text-3xl font-extrabold">
              {items.length} {items.length === 1 ? 'file' : 'files'}
              {results.length > 0 && <span className="text-mist">, {results.length} converted</span>}
            </h1>
            <button type="button" onClick={clear} disabled={running} className="btn-ghost">Clear list</button>
          </div>
          <Queue items={items} running={running} onEdit={edit} onRemove={remove} />
          <div className="mt-3">
            <UploadArea compact onFiles={add} accept={ACCEPT} />
          </div>
          <div className="action-bar">
            {results.length > 1 && (
              <button type="button" disabled={running} onClick={() => downloadZip(results)} className="btn-ghost">
                Download all as ZIP
              </button>
            )}
            {running ? (
              <button type="button" onClick={stop} className="btn-ghost">Stop after this file</button>
            ) : (
              <button type="button" onClick={convertAll} disabled={pending === 0} className="btn-primary">
                {pending > 1 ? `Convert ${pending} files` : 'Convert'}
              </button>
            )}
          </div>
        </section>
      )}

      {editingItem && (
        <SettingsModal
          item={editingItem}
          initialTarget={editing.target}
          countFor={(target) => items.filter((i) => targetsFor(i.file.name).includes(target)).length}
          onSave={(target, settings, toAll) => {
            configure(editingItem.id, target, settings, toAll);
            setEditing(null);
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </main>
  );
}
