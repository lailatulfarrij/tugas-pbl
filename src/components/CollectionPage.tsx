import React, { useState } from 'react';

interface CollectionPageProps {
  onNavigate: (page: string, itemId?: string) => void;
  user?: {
    email: string;
    name: string;
    role: 'user' | 'admin';
  } | null;
}

interface Document {
  id: string;
  title: string;
  author: string;
  category: string;
  type: string;
  date: string;
  downloads: number;
  abstract: string;
}

export function CollectionPage({ onNavigate, user }: CollectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const documents: Document[] = [
    {
      id: '1',
      title: 'Implementasi Machine Learning dalam Analisis Data Kesehatan',
      author: 'Dr. Ahmad Hidayat, M.Kom',
      category: 'Teknologi Informasi',
      type: 'Jurnal',
      date: '2024-01-15',
      downloads: 1234,
      abstract: 'Penelitian ini membahas implementasi algoritma machine learning untuk analisis data kesehatan dengan fokus pada prediksi penyakit...'
    },
    {
      id: '2',
      title: 'Strategi Pengembangan UMKM di Era Digital',
      author: 'Prof. Sari Wijayanti, Ph.D',
      category: 'Ekonomi',
      type: 'Buku',
      date: '2024-02-20',
      downloads: 892,
      abstract: 'Buku ini menguraikan berbagai strategi yang dapat digunakan oleh UMKM untuk berkembang dalam era transformasi digital...'
    },
    {
      id: '3',
      title: 'Pengaruh Metode Pembelajaran Blended Learning',
      author: 'Dr. Maya Sari, M.Pd',
      category: 'Pendidikan',
      type: 'Tesis',
      date: '2024-03-10',
      downloads: 567,
      abstract: 'Penelitian eksperimental tentang efektivitas metode blended learning dalam meningkatkan prestasi akademik siswa...'
    },
    {
      id: '4',
      title: 'Analisis Struktur Bangunan Tahan Gempa',
      author: 'Ir. Budi Santoso, M.T',
      category: 'Teknik',
      type: 'Jurnal',
      date: '2024-01-30',
      downloads: 743,
      abstract: 'Studi tentang analisis struktur bangunan tahan gempa menggunakan metode finite element untuk optimasi desain...'
    },
    {
      id: '5',
      title: 'Terapi Gen untuk Pengobatan Kanker',
      author: 'Dr. dr. Lisa Permata, Sp.PD',
      category: 'Kedokteran',
      type: 'Jurnal',
      date: '2024-02-05',
      downloads: 1456,
      abstract: 'Tinjauan sistematik tentang perkembangan terapi gen dalam pengobatan berbagai jenis kanker dan efektivitasnya...'
    }
  ];

  const categories = ['all', 'Teknologi Informasi', 'Ekonomi', 'Pendidikan', 'Teknik', 'Kedokteran'];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Jurnal': return 'bg-blue-100 text-blue-800';
      case 'Buku': return 'bg-green-100 text-green-800';
      case 'Tesis': return 'bg-purple-100 text-purple-800';
      case 'Laporan': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Koleksi Dokumen</h1>
          <p className="text-gray-600">Jelajahi {documents.length} dokumen penelitian yang tersedia</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <input
                type="text"
                placeholder="Cari berdasarkan judul atau penulis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Semua Kategori</option>
                {categories.slice(1).map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            Menampilkan {filteredDocuments.length} dari {documents.length} dokumen
          </p>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredDocuments.map((document) => (
            <div key={document.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(document.type)}`}>
                        {document.type}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">
                        {document.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {document.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      oleh {document.author} • {new Date(document.date).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {document.abstract}
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {document.downloads.toLocaleString()} downloads
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onNavigate('detail', document.id)}
                      className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-sm"
                    >
                      Detail
                    </button>
                    {user ? (
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                        Download
                      </button>
                    ) : (
                      <button 
                        onClick={() => onNavigate('login')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                      >
                        Login untuk Download
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDocuments.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Tidak ada dokumen ditemukan</h3>
            <p className="text-gray-600 mb-4">
              Coba ubah kata kunci atau filter yang digunakan
            </p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}