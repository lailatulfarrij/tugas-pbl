import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { CollectionPage } from './components/CollectionPage';
import { DocumentDetail } from './components/DocumentDetail';
import { AdminPage } from './components/AdminPage';
import { LoginPage } from './components/LoginPage';

interface User {
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | undefined>();
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleNavigate = (page: string, itemId?: string) => {
    // Check if admin page access is allowed
    if (page === 'admin' && (!user || user.role !== 'admin')) {
      setCurrentPage('login');
      return;
    }

    setCurrentPage(page);
    if (itemId) {
      setSelectedDocumentId(itemId);
    }
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCurrentPage('home');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;
      case 'home':
        return <HomePage onNavigate={handleNavigate} user={user} />;
      case 'collection':
        return <CollectionPage onNavigate={handleNavigate} user={user} />;
      case 'detail':
        return <DocumentDetail documentId={selectedDocumentId} onNavigate={handleNavigate} user={user} />;
      case 'admin':
        return user?.role === 'admin' ? <AdminPage onNavigate={handleNavigate} /> : <HomePage onNavigate={handleNavigate} user={user} />;
      default:
        return <HomePage onNavigate={handleNavigate} user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage !== 'login' && (
        <Header 
          currentPage={currentPage} 
          onNavigate={handleNavigate}
          user={user}
          onLogout={handleLogout}
        />
      )}
      <main>
        {renderCurrentPage()}
      </main>
    </div>
  );
}