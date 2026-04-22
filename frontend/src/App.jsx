import React, { useState, useEffect, createContext, useContext } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Assistant from './pages/Assistant';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import NotificationsPanel from './components/NotificationsPanel';
import Toast from './components/Toast';
import { AuthProvider, AuthContext } from './hooks/useAuth';
import './index.css';

// Toast Context
export const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

function AppContent() {
  const { user, loading } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Protect routes - redirect to login if not authenticated
  if (loading) {
    return (
      <div className="loading-spinner" style={{ height: '100vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="app">
        {currentPage === 'register' ? (
          <Register setCurrentPage={setCurrentPage} showToast={showToast} />
        ) : (
          <Login setCurrentPage={setCurrentPage} showToast={showToast} />
        )}
        <ToastContext.Provider value={{ showToast }}>
          <div className="toast-container">
            {toasts.map(toast => (
              <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
            ))}
          </div>
        </ToastContext.Provider>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard showToast={showToast} />;
      case 'analytics':
        return <Analytics showToast={showToast} />;
      case 'assistant':
        return <Assistant showToast={showToast} />;
      case 'settings':
        return <Settings showToast={showToast} />;
      default:
        return <Dashboard showToast={showToast} />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'dashboard': return 'Dashboard';
      case 'analytics': return 'Analytics';
      case 'assistant': return 'AI Assistant';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="app">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />

      <main className="main-content">
        <Navbar
          title={getPageTitle()}
          onMobileMenu={() => setMobileMenuOpen(true)}
          onNotifications={() => setNotificationsOpen(true)}
        />

        <div className="page">
          {renderPage()}
        </div>
      </main>

      <NotificationsPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />

      <ToastContext.Provider value={{ showToast }}>
        <div className="toast-container">
          {toasts.map(toast => (
            <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
          ))}
        </div>
      </ToastContext.Provider>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="notifications-overlay open"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
