import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (user: { email: string; name: string; role: 'user' | 'admin' }) => void;
  onNavigate: (page: string) => void;
}

export function LoginPage({ onLogin, onNavigate }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Mock users for demo
  const mockUsers = [
    { email: 'admin@perpus.ac.id', password: 'admin123', name: 'Administrator', role: 'admin' as const },
    { email: 'user@student.ac.id', password: 'user123', name: 'Mahasiswa', role: 'user' as const }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = mockUsers.find(u => u.email === email && u.password === password);

    if (user) {
      onLogin({
        email: user.email,
        name: user.name,
        role: user.role
      });
    } else {
      setError('Email atau password salah');
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4"></div>
          <h1 className="text-2xl font-semibold mb-2">Perpustakaan Digital</h1>
          <p className="text-gray-600">Masuk ke akun Anda</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="email@contoh.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Password"
              required
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Masuk
          </button>
        </form>

        {/* Demo Accounts */}
        <div className="mt-6 p-4 bg-gray-50 rounded-md">
          <p className="text-sm font-medium text-gray-700 mb-2">Akun Demo:</p>
          <div className="text-sm text-gray-600 space-y-1">
            <div><strong>Admin:</strong> admin@perpus.ac.id / admin123</div>
            <div><strong>User:</strong> user@student.ac.id / user123</div>
          </div>
        </div>

        {/* Guest Access */}
        <div className="mt-4 text-center">
          <button 
            onClick={() => onNavigate('home')}
            className="text-blue-600 hover:text-blue-700 text-sm"
          >
            Lanjutkan sebagai Tamu
          </button>
        </div>
      </div>
    </div>
  );
}