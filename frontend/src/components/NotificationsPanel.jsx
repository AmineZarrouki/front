import React, { useState } from 'react';
import { sampleData } from '../utils/api';

export default function NotificationsPanel({ isOpen, onClose }) {
  const [notifications, setNotifications] = useState(sampleData.notifications);

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, unread: false } : n)
    );
  };

  const clearAll = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'spike': return '📈';
      case 'drop': return '📉';
      default: return 'ℹ️';
    }
  };

  return (
    <>
      <div
        className={`notifications-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      <div className={`notifications-panel ${isOpen ? 'open' : ''}`}>
        <div className="notifications-header">
          <h2 className="notifications-title">Notifications</h2>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button className="btn btn-ghost" onClick={clearAll} style={{ padding: '8px 12px', fontSize: '13px' }}>
              Clear All
            </button>
            <button className="notifications-close" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <div className="notifications-list">
          {notifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔔</div>
              <div className="empty-state-title">No notifications</div>
              <div className="empty-state-message">
                You're all caught up! We'll notify you when something important happens.
              </div>
            </div>
          ) : (
            notifications.map(notification => (
              <div
                key={notification.id}
                className={`notification-item ${notification.unread ? 'unread' : ''}`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className={`notification-icon ${notification.type}`}>
                  {getIcon(notification.type)}
                </div>
                <div className="notification-content">
                  <div className="notification-title">{notification.title}</div>
                  <div className="notification-message">{notification.message}</div>
                  <div className="notification-time">{notification.time}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
