import React from 'react';

export default function Toast({ message, type, onClose }) {
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
  };

  return (
    <div className={`toast ${type}`}>
      <span className="toast-icon">{icons[type] || 'ℹ'}</span>
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose}>✕</button>
    </div>
  );
}
