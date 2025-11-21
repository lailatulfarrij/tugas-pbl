import React from 'react';

interface DocumentDetailProps {
  documentId?: string;
  onNavigate: (page: string) => void;
  user?: {
    email: string;
    name: string;
    role: 'user' | 'admin';
  } | null;
}

export function DocumentDetail({ documentId, onNavigate, user }: DocumentDetailProps) {
  // Mock document data
  const documents = [
    {
      id: '1',
      title: 'Implementasi Machine Learning dalam Analisis Data Kesehatan',
      author: 'Dr. Ahmad Hidayat, M.Kom',
      coAuthors: ['Dr. Siti Nurhaliza, M.T', 'Prof. Budi Santoso, Ph.D'],
      category: 'Teknologi Informasi',
      type: 'Jurnal',
      publishedDate: '2024-01-15',
      downloads: 1234,
      abstract: 'Penelitian ini membahas implementasi algoritma machine learning untuk analisis data kesehatan dengan fokus pada prediksi penyakit. Metode yang digunakan meliputi supervised learning dengan algoritma Random Forest, Support Vector Machine, dan Neural Network. Dataset yang digunakan berisi 10,000 record pasien dengan 25 fitur medis. Hasil penelitian menunjukkan bahwa algoritma Random Forest memberikan akurasi terbaik sebesar 94.2% dalam memprediksi risiko penyakit jantung.',
      keywords: ['Machine Learning', 'Healthcare', 'Data Analysis', 'Predictive Modeling', 'Random Forest'],
      pages: 15,
      language: 'Bahasa Indonesia',
      publisher: 'Jurnal Teknologi Kesehatan Indonesia',
      doi: '10.1234/jtki.2024.01.001'
    },
    {
      id: '2',
      title: 'Strategi Pengembangan UMKM di Era Digital',
      author: 'Prof. Sari Wijayanti, Ph.D',
      coAuthors: ['Dr. Eko Prasetyo, M.M', 'Dr. Maya Sari, S.E'],
      category: 'Ekonomi',
      type: 'Buku',
      publishedDate: '2024-02-20',
      downloads: 892,
      abstract: 'Buku ini menguraikan berbagai strategi yang dapat digunakan oleh UMKM untuk berkembang dalam era transformasi digital. Pembahasan meliputi analisis pasar digital, strategi pemasaran online, manajemen keuangan digital, dan implementasi teknologi dalam operasional UMKM. Buku ini dilengkapi dengan studi kasus dari 50 UMKM yang berhasil bertransformasi digital serta panduan praktis implementasi.',
      keywords: ['UMKM', 'Digital Marketing', 'Business Strategy', 'E-commerce', 'Digital Transformation'],
      pages: 248,
      language: 'Bahasa Indonesia',
      publisher: 'Penerbit Ekonomi Digital',
      isbn: '978-602-1234-56-7'
    }
  ];

  const document = documents.find(doc => doc.id === documentId);

  if (!document) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Dokumen tidak ditemukan</h2>
          <p className="text-gray-600 mb-4">Dokumen yang Anda cari tidak tersedia</p>
          <button 
            onClick={() => onNavigate('collection')}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Kembali ke Koleksi
          </button>
        </div>
      </div>
    );
  }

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
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button 
            onClick={() => onNavigate('collection')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Kembali ke Koleksi
          </button>
        </div>

        {/* Document Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(document.type)}`}>
                  {document.type}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                  {document.category}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-3">
                {document.title}
              </h1>
              <div className="text-gray-600 space-y-1">
                <p><strong>Penulis:</strong> {document.author}</p>
                {document.coAuthors && document.coAuthors.length > 0 && (
                  <p><strong>Co-Authors:</strong> {document.coAuthors.join(', ')}</p>
                )}
                <p><strong>Tanggal Publikasi:</strong> {new Date(document.publishedDate).toLocaleDateString('id-ID')}</p>
                <p><strong>Diunduh:</strong> {document.downloads.toLocaleString()} kali</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {user ? (
              <>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
                  Download PDF
                </button>
                <button className="border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-50">
                  Bookmark
                </button>
                <button className="border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-50">
                  Bagikan
                </button>
              </>
            ) : (
              <button 
                onClick={() => onNavigate('login')}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
              >
                Login untuk Download
              </button>
            )}
          </div>
        </div>

        {/* Document Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Abstract */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Abstrak</h2>
              <p className="text-gray-700 leading-relaxed">{document.abstract}</p>
            </div>

            {/* Keywords */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Kata Kunci</h2>
              <div className="flex flex-wrap gap-2">
                {document.keywords.map((keyword, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Document Info */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-4">Informasi Dokumen</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Halaman:</span>
                  <span>{document.pages}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bahasa:</span>
                  <span>{document.language}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Penerbit:</span>
                  <span>{document.publisher}</span>
                </div>
                {document.doi && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">DOI:</span>
                    <span className="text-blue-600">{document.doi}</span>
                  </div>
                )}
                {document.isbn && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">ISBN:</span>
                    <span>{document.isbn}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-4">Statistik</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Download</span>
                  <span className="font-medium">{document.downloads.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Ditambahkan</span>
                  <span className="font-medium">{new Date(document.publishedDate).toLocaleDateString('id-ID')}</span>
                </div>
              </div>
            </div>

            {/* Related Documents */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold mb-4">Dokumen Terkait</h3>
              <div className="space-y-3">
                <div className="border-b border-gray-200 pb-3">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">
                    Analisis Big Data dalam Kesehatan
                  </h4>
                  <p className="text-xs text-gray-600">Dr. Lisa Permata, M.Kom</p>
                </div>
                <div className="border-b border-gray-200 pb-3">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">
                    AI untuk Prediksi Medis
                  </h4>
                  <p className="text-xs text-gray-600">Prof. Ahmad Rahman, Ph.D</p>
                </div>
              </div>
              
              <button 
                onClick={() => onNavigate('collection')}
                className="w-full mt-4 text-center text-blue-600 hover:text-blue-700 text-sm"
              >
                Lihat Semua Dokumen Terkait
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}