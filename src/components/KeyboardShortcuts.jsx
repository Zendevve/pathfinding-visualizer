import React from 'react';
import { X } from 'lucide-react';

export default function KeyboardShortcuts({ onClose }) {
  const shortcuts = [
    { key: 'V', action: 'Visualize algorithm' },
    { key: 'C', action: 'Clear path' },
    { key: 'X', action: 'Clear board' },
    { key: 'W', action: 'Wall mode' },
    { key: 'E', action: 'Weight mode' },
    { key: 'I', action: 'Toggle instant mode' },
    { key: 'S', action: 'Toggle sidebar' },
    { key: '1', action: 'A* algorithm' },
    { key: '2', action: 'Dijkstra algorithm' },
    { key: '3', action: 'BFS algorithm' },
    { key: 'R', action: 'Random maze' },
    { key: '?', action: 'Show shortcuts' },
  ];

  return (
    <div className="keyboard-shortcuts-overlay" onClick={onClose}>
      <div className="keyboard-shortcuts-panel" onClick={(e) => e.stopPropagation()}>
        <div className="shortcuts-header">
          <h2>Keyboard Shortcuts</h2>
          <button onClick={onClose} className="close-button">
            <X size={20} />
          </button>
        </div>
        <div className="shortcuts-grid">
          {shortcuts.map((shortcut, index) => (
            <div key={index} className="shortcut-item">
              <kbd className="shortcut-key">{shortcut.key}</kbd>
              <span className="shortcut-action">{shortcut.action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
