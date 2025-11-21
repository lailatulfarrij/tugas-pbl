import React from 'react';

interface HomePageProps {
  onNavigate: (page: string) => void;
  user?: {
    email: string;
    name: string;
    role: 'user' | 'admin';
  } | null;
}

export function HomePage({ onNavigate, user }: HomePageProps) {
  const stats = [
    { label: 'Total Dokumen', value: '1,247' },
    { label: 'Kategori', value: '12' },
    { label: 'Pengguna Aktif', value: '856' }
  ];

  const categories = [
    { name: 'Teknologi Informasi', count: 234, color: 'bg-blue-100 text-blue-800' },
    { name: 'Kedokteran', count: 189, color: 'bg-green-100 text-green-800' },
    { name: 'Ekonomi', count: 156, color: 'bg-purple-100 text-purple-800' },
    { name: 'Pendidikan', count: 143, color: 'bg-orange-100 text-orange-800' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Selamat Datang di Perpustakaan Digital
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Akses ribuan dokumen penelitian dan jurnal ilmiah dalam satu platform
          </p>
          
          {user ? (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
              <p className="text-blue-800">
                Selamat datang kembali, <strong>{user.name}</strong>! 
                {user.role === 'admin' && ' Anda masuk sebagai Administrator.'}
              </p>
            </div>
          ) : null}

          <button 
            onClick={() => onNavigate('collection')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 text-lg"
          >
            Jelajahi Koleksi
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-semibold mb-6">Kategori Populer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <div key={index} className="border rounded-lg p-4 hover:shadow-md cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{category.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${category.color}`}>
                    {category.count}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{category.count} dokumen tersedia</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Documents */}
        <div className="bg-white rounded-lg shadow p-6 mt-8">
          <h2 className="text-2xl font-semibold mb-6">Dokumen Terbaru</h2>
          <div className="space-y-4">
            {[
              { title: 'Implementasi Machine Learning dalam Analisis Data', author: 'Dr. Ahmad Hidayat', date: '2024-01-15' },
              { title: 'Strategi Pengembangan UMKM di Era Digital', author: 'Prof. Sari Wijayanti', date: '2024-01-10' },
              { title: 'Pengaruh Media Sosial terhadap Perilaku Konsumen', author: 'Dr. Maya Sari', date: '2024-01-05' }
            ].map((doc, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0">
                <h3 className="font-medium text-gray-900 mb-1">{doc.title}</h3>
                <p className="text-sm text-gray-600">
                  oleh {doc.author} • {new Date(doc.date).toLocaleDateString('id-ID')}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <button 
              onClick={() => onNavigate('collection')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Lihat Semua Dokumen →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}