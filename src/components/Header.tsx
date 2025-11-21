import React from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user?: {
    email: string;
    name: string;
    role: 'user' | 'admin';
  } | null;
  onLogout: () => void;
}

export function Header({ currentPage, onNavigate, user, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded mr-3"></div>
            <h1 className="text-xl font-semibold">Perpustakaan Digital</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 rounded-md ${currentPage === 'home' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Beranda
            </button>
            <button 
              onClick={() => onNavigate('collection')}
              className={`px-3 py-2 rounded-md ${currentPage === 'collection' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Koleksi
            </button>
            {user?.role === 'admin' && (
              <button 
                onClick={() => onNavigate('admin')}
                className={`px-3 py-2 rounded-md ${currentPage === 'admin' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
              >
                Admin Panel
              </button>
            )}
          </nav>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">Halo, {user.name}</span>
                <button 
                  onClick={onLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => onNavigate('login')}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}