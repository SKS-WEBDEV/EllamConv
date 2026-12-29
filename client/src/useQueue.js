import { useCallback, useEffect, useRef, useState } from 'react';
import { convertFile } from './convert.js';
import { extensionOf, targetsFor } from './formats.js';
import { rememberSettings, resolveSettings, savedSettings } from './settings.js';

let nextId = 0;
const fresh = { status: 'ready', progress: 0, error: '', result: null };
const release = (item) => item.result && URL.revokeObjectURL(item.result.url);

export function useQueue(onLog) {
  const [items, setItems] = useState([]);
  const [running, setRunning] = useState(false);
  const itemsRef = useRef(items);
  const stopRef = useRef(false);
  itemsRef.current = items;

  useEffect(() => () => itemsRef.current.forEach(release), []);

  const patch = useCallback((id, changes) => {
    setItems((list) => list.map((item) => (item.id === id ? { ...item, ...changes } : item)));
  }, []);

  const add = useCallback(
    (files) => {
      const added = Array.from(files, (file) => {
        const target = targetsFor(file.name)[0] || '';
        return {
          ...fresh,
          id: ++nextId,
          file,
          target,
          settings: target ? savedSettings(file.name, target) : {},
          ...(target ? {} : { status: 'error', error: `.${extensionOf(file.name) || '?'} files are not supported` }),
        };
      });
      setItems((list) => [...list, ...added]);
      if (added.length) onLog('info', 'Files added', { count: added.length });
    },
    [onLog],
  );

  const remove = (id) => {
    setItems((list) => {
      list.filter((i) => i.id === id).forEach(release);
      return list.filter((i) => i.id !== id);
    });
  };

  const clear = () => {
    items.forEach(release);
    setItems([]);
  };

  // Save a format and its options on one file, or on every file that can produce that format.
  const configure = (id, target, settings, toAll) => {
    rememberSettings(target, settings);
    setItems((list) =>
      list.map((item) => {
        const applies = item.id === id || (toAll && targetsFor(item.file.name).includes(target));
        if (!applies) return item;
        release(item);
        return { ...item, ...fresh, target, settings: resolveSettings(item.file.name, target, settings) };
      }),
    );
  };

  // One file at a time: FFmpeg has a single instance and memory is limited.
  const convertAll = async () => {
    const pending = itemsRef.current.filter((i) => i.target && i.status !== 'done');
    stopRef.current = false;
    setRunning(true);
    for (const item of pending) {
      if (stopRef.current) break;
      patch(item.id, { ...fresh, status: 'working' });
      try {
        const { blob, name } = await convertFile(item.file, item.target, item.settings, (progress) =>
          patch(item.id, { progress }),
        );
        patch(item.id, { status: 'done', progress: 100, result: { blob, name, url: URL.createObjectURL(blob) } });
        onLog('info', 'Conversion finished', { file: name });
      } catch (err) {
        const error = err?.message || String(err) || 'Conversion failed';
        patch(item.id, { status: 'error', error });
        onLog('error', 'Conversion failed', { file: item.file.name, error });
      }
    }
    setRunning(false);
  };

  const stop = () => {
    stopRef.current = true;
  };

  return { items, running, add, remove, clear, configure, convertAll, stop };
}
