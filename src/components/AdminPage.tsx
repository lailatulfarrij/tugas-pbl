import React, { useState } from 'react';

interface AdminPageProps {
  onNavigate: (page: string) => void;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const [activeTab, setActiveTab] = useState('upload');
  const [showSuccess, setShowSuccess] = useState(false);

  // Form states
  const [documentForm, setDocumentForm] = useState({
    title: '',
    author: '',
    category: '',
    type: '',
    abstract: ''
  });

  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: ''
  });

  // Mock categories
  const [categories, setCategories] = useState([
    { id: '1', name: 'Teknologi Informasi', documentCount: 234 },
    { id: '2', name: 'Kedokteran', documentCount: 189 },
    { id: '3', name: 'Ekonomi', documentCount: 156 },
    { id: '4', name: 'Pendidikan', documentCount: 143 }
  ]);

  const handleDocumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate success
    setShowSuccess(true);
    setDocumentForm({
      title: '',
      author: '',
      category: '',
      type: '',
      abstract: ''
    });
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newCategory = {
      id: Date.now().toString(),
      name: categoryForm.name,
      documentCount: 0
    };
    
    setCategories([...categories, newCategory]);
    setCategoryForm({ name: '', description: '' });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Panel Administrator</h1>
          <p className="text-gray-600">Kelola koleksi dokumen dan kategori perpustakaan</p>
        </div>

        {/* Success Alert */}
        {showSuccess && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-6">
            Operasi berhasil dilakukan!
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('upload')}
                className={`px-6 py-3 font-medium text-sm ${
                  activeTab === 'upload' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Upload Dokumen
              </button>
              <button
                onClick={() => setActiveTab('categories')}
                className={`px-6 py-3 font-medium text-sm ${
                  activeTab === 'categories' 
                    ? 'border-b-2 border-blue-500 text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Kelola Kategori
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Upload Document Tab */}
            {activeTab === 'upload' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Upload Dokumen Baru</h2>
                <form onSubmit={handleDocumentSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Judul Dokumen *
                      </label>
                      <input
                        type="text"
                        value={documentForm.title}
                        onChange={(e) => setDocumentForm({...documentForm, title: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Masukkan judul dokumen"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Penulis *
                      </label>
                      <input
                        type="text"
                        value={documentForm.author}
                        onChange={(e) => setDocumentForm({...documentForm, author: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Nama penulis"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Kategori *
                      </label>
                      <select
                        value={documentForm.category}
                        onChange={(e) => setDocumentForm({...documentForm, category: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Pilih kategori</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Jenis Dokumen *
                      </label>
                      <select
                        value={documentForm.type}
                        onChange={(e) => setDocumentForm({...documentForm, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        <option value="">Pilih jenis</option>
                        <option value="journal">Jurnal</option>
                        <option value="book">Buku</option>
                        <option value="thesis">Tesis</option>
                        <option value="report">Laporan</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Abstrak *
                    </label>
                    <textarea
                      value={documentForm.abstract}
                      onChange={(e) => setDocumentForm({...documentForm, abstract: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      placeholder="Masukkan abstrak dokumen"
                      required
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      File Dokumen *
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-4"></div>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <span className="text-blue-600 hover:text-blue-700">Klik untuk upload</span> atau drag & drop
                      </label>
                      <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX (Max. 10MB)</p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
                    >
                      Upload Dokumen
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Categories Management Tab */}
            {activeTab === 'categories' && (
              <div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Add New Category */}
                  <div>
                    <h2 className="text-xl font-semibold mb-4">Tambah Kategori Baru</h2>
                    <form onSubmit={handleCategorySubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Kategori *
                        </label>
                        <input
                          type="text"
                          value={categoryForm.name}
                          onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Nama kategori"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Deskripsi
                        </label>
                        <textarea
                          value={categoryForm.description}
                          onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          rows={3}
                          placeholder="Deskripsi kategori"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
                      >
                        Tambah Kategori
                      </button>
                    </form>
                  </div>

                  {/* Existing Categories */}
                  <div>
                    <h2 className="text-xl font-semibold mb-4">Kategori Yang Ada</h2>
                    <div className="space-y-3">
                      {categories.map((category) => (
                        <div key={category.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium">{category.name}</h3>
                              <p className="text-sm text-gray-600">{category.documentCount} dokumen</p>
                            </div>
                            <button
                              onClick={() => handleDeleteCategory(category.id)}
                              className="text-red-600 hover:text-red-700 text-sm"
                            >
                              Hapus
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <button 
            onClick={() => onNavigate('home')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}