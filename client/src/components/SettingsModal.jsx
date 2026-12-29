import React, { useEffect, useRef, useState } from 'react';
import { extensionOf, targetsFor } from '../formats.js';
import { fieldsFor, resolveSettings, savedSettings } from '../settings.js';

function Field({ field, value, onChange }) {
  const id = `setting-${field.key}`;
  if (field.type === 'checkbox') {
    return (
      <label className="flex items-center gap-3">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-marigold" />
        {field.label}
      </label>
    );
  }
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex justify-between text-sm font-semibold">
        {field.label}
        {field.type === 'range' && <span className="text-marigold">{value}{field.unit}</span>}
      </label>
      {field.type === 'select' ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="control">
          {field.options.map(([v, label]) => (
            <option key={v} value={v}>{label}</option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={field.type}
          min={field.min}
          max={field.max}
          step={field.type === 'number' ? 'any' : 1}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => onChange(field.type === 'range' ? Number(e.target.value) : e.target.value)}
          className={field.type === 'range' ? 'w-full accent-marigold' : field.type === 'color' ? 'h-10 w-16 cursor-pointer rounded-lg bg-transparent' : 'control'}
        />
      )}
      {field.hint && <p className="mt-1 text-sm text-mist">{field.hint}</p>}
    </div>
  );
}

// `count` is how many files in the queue can be converted to the chosen format.
export default function SettingsModal({ item, initialTarget, countFor, onSave, onClose }) {
  const ref = useRef(null);
  const [target, setTarget] = useState(initialTarget);
  const [values, setValues] = useState(() =>
    initialTarget === item.target ? item.settings : savedSettings(item.file.name, initialTarget),
  );
  const fields = fieldsFor(extensionOf(item.file.name), target);
  const count = countFor(target);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal?.();
  }, []);

  const chooseTarget = (next) => {
    setTarget(next);
    setValues(next === item.target ? item.settings : savedSettings(item.file.name, next));
  };

  const save = (toAll) => onSave(target, resolveSettings(item.file.name, target, values), toAll);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="settings-title" className="sheet">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save(false);
        }}
        className="flex max-h-[85vh] flex-col"
      >
        <div className="border-b border-line p-5">
          <h2 id="settings-title" className="font-display text-xl font-bold">Conversion settings</h2>
          <p className="truncate text-sm text-mist">{item.file.name}</p>
        </div>

        <div className="space-y-5 overflow-y-auto p-5">
          <div>
            <label htmlFor="setting-target" className="mb-1.5 block text-sm font-semibold">Convert to</label>
            <select id="setting-target" value={target} onChange={(e) => chooseTarget(e.target.value)} className="control">
              {targetsFor(item.file.name).map((t) => (
                <option key={t} value={t}>{t.toUpperCase()}</option>
              ))}
            </select>
          </div>
          {fields.map((field) => (
            <Field key={`${target}-${field.key}`} field={field} value={values[field.key] ?? field.value} onChange={(v) => setValues((s) => ({ ...s, [field.key]: v }))} />
          ))}
          {fields.length === 0 && <p className="text-sm text-mist">This conversion has no extra settings.</p>}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line p-5">
          {fields.length > 0 && (
            <button type="button" onClick={() => setValues(resolveSettings(item.file.name, target))} className="mr-auto text-sm text-mist underline">
              Reset to defaults
            </button>
          )}
          <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
          {count > 1 && (
            <button type="button" onClick={(e) => e.currentTarget.form.reportValidity() && save(true)} className="btn-ghost">
              Apply to all {count} files
            </button>
          )}
          <button type="submit" className="btn-primary">Save</button>
        </div>
      </form>
    </dialog>
  );
}
