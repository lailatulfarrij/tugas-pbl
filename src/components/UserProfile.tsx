import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Alert, AlertDescription } from './ui/alert';
import { 
  User, 
  Mail, 
  Building, 
  Calendar, 
  Download, 
  Bookmark, 
  History, 
  Settings,
  Save,
  Eye,
  FileText,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

interface UserProfileProps {
  user: {
    email: string;
    name: string;
    role: 'user' | 'admin';
  };
  onNavigate: (page: string, itemId?: string) => void;
}

export function UserProfile({ user, onNavigate }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [profileForm, setProfileForm] = useState({
    name: user.name,
    email: user.email,
    institution: 'Universitas Indonesia',
    department: 'Fakultas Teknik',
    position: 'Mahasiswa S2',
    phone: '+62 812-3456-7890',
    bio: 'Peneliti di bidang Machine Learning dan Data Science dengan fokus pada aplikasi AI dalam healthcare.'
  });

  // Mock data for user activity
  const downloadHistory = [
    {
      id: '1',
      title: 'Implementasi Machine Learning dalam Analisis Data Kesehatan',
      author: 'Dr. Ahmad Hidayat',
      date: '2024-03-15',
      type: 'journal'
    },
    {
      id: '2',
      title: 'Strategi Pengembangan UMKM di Era Digital',
      author: 'Prof. Sari Wijayanti',
      date: '2024-03-10',
      type: 'book'
    },
    {
      id: '3',
      title: 'Pengaruh Metode Pembelajaran Blended Learning',
      author: 'Dr. Maya Sari',
      date: '2024-03-08',
      type: 'thesis'
    }
  ];

  const bookmarks = [
    {
      id: '4',
      title: 'Analisis Struktur Bangunan Tahan Gempa',
      author: 'Ir. Budi Santoso',
      category: 'Teknik'
    },
    {
      id: '5',
      title: 'Terapi Gen untuk Pengobatan Kanker',
      author: 'Dr. dr. Lisa Permata',
      category: 'Kedokteran'
    },
    {
      id: '6',
      title: 'Dampak Media Sosial terhadap Perilaku Konsumen',
      author: 'Drs. Eko Prasetyo',
      category: 'Sosial'
    }
  ];

  const stats = [
    { label: 'Total Download', value: '47', icon: Download },
    { label: 'Bookmark', value: '23', icon: Bookmark },
    { label: 'Dokumen Dilihat', value: '156', icon: Eye },
    { label: 'Bulan Bergabung', value: '8', icon: Calendar }
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'journal': return 'bg-blue-100 text-blue-800';
      case 'book': return 'bg-green-100 text-green-800';
      case 'thesis': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'journal': return 'Jurnal';
      case 'book': return 'Buku';
      case 'thesis': return 'Tesis';
      default: return type;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Profil Pengguna</h1>
          <p className="text-gray-600">
            Kelola profil dan lihat aktivitas Anda di platform
          </p>
        </div>

        {/* Success Alert */}
        {showSuccess && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Profil berhasil diperbarui!
            </AlertDescription>
          </Alert>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm">{stat.label}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Informasi Profil
                </CardTitle>
                <CardDescription>
                  Kelola informasi personal Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm">Nama Lengkap</Label>
                      <p className="mt-1">{profileForm.name}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm">Email</Label>
                      <p className="mt-1">{profileForm.email}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm">Institusi</Label>
                      <p className="mt-1">{profileForm.institution}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm">Departemen</Label>
                      <p className="mt-1">{profileForm.department}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm">Posisi</Label>
                      <p className="mt-1">{profileForm.position}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm">Telepon</Label>
                      <p className="mt-1">{profileForm.phone}</p>
                    </div>
                    
                    <div>
                      <Label className="text-sm">Bio</Label>
                      <p className="mt-1 text-sm text-gray-600">{profileForm.bio}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-4">
                      <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                        {user.role === 'admin' ? 'Administrator' : 'Pengguna'}
                      </Badge>
                    </div>
                    
                    <Button 
                      onClick={() => setIsEditing(true)}
                      className="w-full"
                      variant="outline"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Edit Profil
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input
                        id="name"
                        value={profileForm.name}
                        onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="institution">Institusi</Label>
                      <Input
                        id="institution"
                        value={profileForm.institution}
                        onChange={(e) => setProfileForm({...profileForm, institution: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="department">Departemen</Label>
                      <Input
                        id="department"
                        value={profileForm.department}
                        onChange={(e) => setProfileForm({...profileForm, department: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="position">Posisi</Label>
                      <Input
                        id="position"
                        value={profileForm.position}
                        onChange={(e) => setProfileForm({...profileForm, position: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telepon</Label>
                      <Input
                        id="phone"
                        value={profileForm.phone}
                        onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                      />
                    </div>
                    
                    <div className="flex gap-2">
                      <Button type="submit" className="flex-1">
                        <Save className="h-4 w-4 mr-2" />
                        Simpan
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className="flex-1"
                      >
                        Batal
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Activity Section */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="downloads" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="downloads" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Riwayat Download
                </TabsTrigger>
                <TabsTrigger value="bookmarks" className="flex items-center gap-2">
                  <Bookmark className="h-4 w-4" />
                  Bookmark
                </TabsTrigger>
              </TabsList>

              {/* Downloads Tab */}
              <TabsContent value="downloads">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <History className="h-5 w-5" />
                      Riwayat Download
                    </CardTitle>
                    <CardDescription>
                      Dokumen yang telah Anda download
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {downloadHistory.map((item, index) => (
                        <div key={item.id}>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={getTypeColor(item.type)}>
                                  {getTypeLabel(item.type)}
                                </Badge>
                              </div>
                              <h4 
                                className="cursor-pointer hover:text-blue-600 transition-colors"
                                onClick={() => onNavigate('detail', item.id)}
                              >
                                {item.title}
                              </h4>
                              <p className="text-sm text-gray-600">{item.author}</p>
                              <p className="text-xs text-gray-500">
                                Download: {new Date(item.date).toLocaleDateString('id-ID')}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onNavigate('detail', item.id)}
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                Lihat
                              </Button>
                              <Button size="sm">
                                <Download className="h-3 w-3 mr-1" />
                                Download
                              </Button>
                            </div>
                          </div>
                          {index < downloadHistory.length - 1 && <Separator className="mt-4" />}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Bookmarks Tab */}
              <TabsContent value="bookmarks">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bookmark className="h-5 w-5" />
                      Bookmark Saya
                    </CardTitle>
                    <CardDescription>
                      Dokumen yang telah Anda bookmark
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {bookmarks.map((item, index) => (
                        <div key={item.id}>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant="outline">{item.category}</Badge>
                              </div>
                              <h4 
                                className="cursor-pointer hover:text-blue-600 transition-colors"
                                onClick={() => onNavigate('detail', item.id)}
                              >
                                {item.title}
                              </h4>
                              <p className="text-sm text-gray-600">{item.author}</p>
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => onNavigate('detail', item.id)}
                              >
                                <Eye className="h-3 w-3 mr-1" />
                                Lihat
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                              >
                                <Bookmark className="h-3 w-3 mr-1" />
                                Hapus
                              </Button>
                            </div>
                          </div>
                          {index < bookmarks.length - 1 && <Separator className="mt-4" />}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}