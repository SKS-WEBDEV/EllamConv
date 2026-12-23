import React from 'react';
import QueueRow from './QueueRow.jsx';

export default function QueueList({ items, onRemove }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id}>
          <QueueRow item={item} onRemove={onRemove} />
        </li>
      ))}
    </ul>
  );
}
