import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, BookOpen, FileText, Users, TrendingUp } from 'lucide-react';

interface CategoriesPageProps {
  onNavigate: (page: string) => void;
}

interface Category {
  id: string;
  name: string;
  description: string;
  documentCount: number;
  subcategories: string[];
  recentGrowth: number;
  popularTags: string[];
  icon: string;
}

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const categories: Category[] = [
    {
      id: '1',
      name: 'Teknologi Informasi',
      description: 'Penelitian dalam bidang komputer, software, AI, machine learning, dan teknologi digital.',
      documentCount: 2547,
      subcategories: ['Artificial Intelligence', 'Software Engineering', 'Cybersecurity', 'Data Science', 'Web Development'],
      recentGrowth: 23,
      popularTags: ['Machine Learning', 'AI', 'Big Data', 'Cloud Computing'],
      icon: '💻'
    },
    {
      id: '2',
      name: 'Kedokteran',
      description: 'Jurnal medis, penelitian klinis, farmakologi, dan inovasi dalam bidang kesehatan.',
      documentCount: 1892,
      subcategories: ['Kardiologi', 'Neurologi', 'Farmakologi', 'Kesehatan Masyarakat', 'Bedah'],
      recentGrowth: 18,
      popularTags: ['Clinical Trial', 'Public Health', 'Medical Innovation', 'Healthcare'],
      icon: '🏥'
    },
    {
      id: '3',
      name: 'Ekonomi',
      description: 'Analisis ekonomi, manajemen bisnis, keuangan, dan kebijakan ekonomi.',
      documentCount: 1543,
      subcategories: ['Makroekonomi', 'Manajemen', 'Keuangan', 'Ekonomi Digital', 'UMKM'],
      recentGrowth: 15,
      popularTags: ['Economic Policy', 'Financial Analysis', 'Digital Economy', 'SME'],
      icon: '📊'
    },
    {
      id: '4',
      name: 'Pendidikan',
      description: 'Metodologi pembelajaran, kurikulum, teknologi pendidikan, dan psikologi pendidikan.',
      documentCount: 1234,
      subcategories: ['Metodologi', 'Kurikulum', 'E-Learning', 'Psikologi Pendidikan', 'Evaluasi'],
      recentGrowth: 12,
      popularTags: ['Learning Method', 'Curriculum', 'Educational Technology', 'Assessment'],
      icon: '📚'
    },
    {
      id: '5',
      name: 'Teknik',
      description: 'Penelitian dalam rekayasa, konstruksi, material, dan teknologi industri.',
      documentCount: 987,
      subcategories: ['Teknik Sipil', 'Teknik Mesin', 'Teknik Elektro', 'Material', 'Industri'],
      recentGrowth: 8,
      popularTags: ['Engineering Design', 'Construction', 'Materials Science', 'Industry 4.0'],
      icon: '⚙️'
    },
    {
      id: '6',
      name: 'Sosial',
      description: 'Studi sosial, antropologi, sosiologi, komunikasi, dan budaya.',
      documentCount: 756,
      subcategories: ['Sosiologi', 'Antropologi', 'Komunikasi', 'Budaya', 'Politik'],
      recentGrowth: 10,
      popularTags: ['Social Research', 'Cultural Studies', 'Communication', 'Politics'],
      icon: '👥'
    },
    {
      id: '7',
      name: 'Lingkungan',
      description: 'Penelitian lingkungan, ekologi, perubahan iklim, dan keberlanjutan.',
      documentCount: 543,
      subcategories: ['Ekologi', 'Perubahan Iklim', 'Konservasi', 'Energi Terbarukan', 'Biodiversitas'],
      recentGrowth: 28,
      popularTags: ['Climate Change', 'Sustainability', 'Conservation', 'Renewable Energy'],
      icon: '🌱'
    },
    {
      id: '8',
      name: 'Pertanian',
      description: 'Agronomi, peternakan, teknologi pangan, dan inovasi pertanian.',
      documentCount: 432,
      subcategories: ['Agronomi', 'Peternakan', 'Teknologi Pangan', 'Hortikultura', 'Kehutanan'],
      recentGrowth: 6,
      popularTags: ['Agricultural Technology', 'Food Science', 'Livestock', 'Sustainable Farming'],
      icon: '🌾'
    }
  ];

  const filteredCategories = categories.filter(category => 
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.subcategories.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const totalDocuments = categories.reduce((sum, cat) => sum + cat.documentCount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl mb-4">Kategori Penelitian</h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Jelajahi {totalDocuments.toLocaleString()} dokumen penelitian yang tersebar dalam {categories.length} kategori utama
          </p>
          
          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Cari kategori..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardHeader className="pb-3">
              <FileText className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-2xl">{totalDocuments.toLocaleString()}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Total Dokumen</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-3">
              <BookOpen className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-2xl">{categories.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Kategori Utama</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-3">
              <Users className="h-8 w-8 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-2xl">45+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Sub Kategori</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-3">
              <TrendingUp className="h-8 w-8 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-2xl">15%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Pertumbuhan Rata-rata</p>
            </CardContent>
          </Card>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Card 
              key={category.id} 
              className="hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => onNavigate('collection')}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-3xl">{category.icon}</div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={category.recentGrowth > 20 ? "default" : "secondary"}
                      className="text-xs"
                    >
                      +{category.recentGrowth}%
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {category.documentCount.toLocaleString()}
                    </Badge>
                  </div>
                </div>
                
                <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                  {category.name}
                </CardTitle>
                <CardDescription className="text-sm">
                  {category.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                {/* Subcategories */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">Sub Kategori:</h4>
                  <div className="flex flex-wrap gap-1">
                    {category.subcategories.slice(0, 3).map((sub, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {sub}
                      </Badge>
                    ))}
                    {category.subcategories.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{category.subcategories.length - 3} lainnya
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Popular Tags */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">Tag Populer:</h4>
                  <div className="flex flex-wrap gap-1">
                    {category.popularTags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate('collection');
                  }}
                >
                  Jelajahi Kategori
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg mb-2">Tidak ada kategori ditemukan</h3>
            <p className="text-gray-600 mb-4">
              Coba gunakan kata kunci yang berbeda untuk pencarian
            </p>
            <Button 
              variant="outline"
              onClick={() => setSearchQuery('')}
            >
              Reset Pencarian
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-lg p-8">
          <h2 className="text-2xl mb-4">Tidak menemukan kategori yang sesuai?</h2>
          <p className="mb-6 opacity-90">
            Tim admin kami terus menambah kategori baru berdasarkan kebutuhan penelitian terkini
          </p>
          <Button 
            variant="secondary"
            size="lg"
            onClick={() => onNavigate('admin')}
          >
            Hubungi Admin
          </Button>
        </div>
      </div>
    </div>
  );
}