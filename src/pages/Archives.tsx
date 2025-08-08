import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Archive, 
  Edit, 
  Trash2, 
  Eye,
  Download,
  FileText,
  Filter,
  FolderOpen
} from 'lucide-react';
import { db } from '../lib/database';
import { useAuth } from '../contexts/AuthContext';
import { Archive as ArchiveType } from '../types';

const Archives: React.FC = () => {
  const { isAdmin } = useAuth();
  const [archives, setArchives] = useState(db.getArchives());
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArchive, setEditingArchive] = useState<ArchiveType | null>(null);
  const [viewingArchive, setViewingArchive] = useState<ArchiveType | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    file_type: 'PDF'
  });

  const categories = ['Surat Keputusan', 'Kurikulum', 'Data Siswa', 'Keuangan', 'Kepegawaian', 'Lainnya'];
  
  // Add new categories based on dummy data
  const allCategories = ['Surat Keputusan', 'Kurikulum', 'Data Siswa', 'Keuangan', 'Kepegawaian', 'Inventaris', 'Akademik', 'Akreditasi', 'Dokumentasi', 'Lainnya'];

  const filteredArchives = archives.filter(archive => {
    const matchesSearch = 
      archive.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      archive.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (archive.description && archive.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = categoryFilter === 'all' || archive.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const submitData = {
      ...formData,
      document_url: '#' // Simulated URL
    };
    
    if (editingArchive) {
      const updatedArchive = db.updateArchive(editingArchive.id, submitData);
      if (updatedArchive) {
        setArchives(db.getArchives());
      }
    } else {
      db.addArchive(submitData);
      setArchives(db.getArchives());
    }
    
    resetForm();
  };

  const handleEdit = (archive: ArchiveType) => {
    setEditingArchive(archive);
    setFormData({
      title: archive.title,
      category: archive.category,
      description: archive.description || '',
      file_type: archive.file_type
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus arsip ini?')) {
      db.deleteArchive(id);
      setArchives(db.getArchives());
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: '',
      description: '',
      file_type: 'PDF'
    });
    setEditingArchive(null);
    setIsModalOpen(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getFileIcon = (fileType: string) => {
    return <FileText className="h-8 w-8 text-orange-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Arsip Dokumen</h1>
          <p className="text-gray-600">Kelola arsip dan dokumen penting sekolah</p>
        </div>
        
        {isAdmin && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-200"
          >
            <Plus className="h-5 w-5 mr-2" />
            Tambah Arsip
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Cari berdasarkan judul, kategori, atau deskripsi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="all">Semua Kategori</option>
                {allCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Archives Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredArchives.length > 0 ? (
          filteredArchives.map((archive) => (
            <div key={archive.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getFileIcon(archive.file_type)}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 line-clamp-2">{archive.title}</h3>
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-800 mt-1">
                      {archive.category}
                    </span>
                  </div>
                </div>
              </div>

              {archive.description && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{archive.description}</p>
              )}

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>File: {archive.file_type}</span>
                <span>{formatDate(archive.created_at)}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewingArchive(archive)}
                    className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded-lg"
                    title="Lihat Detail"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  
                  <button
                    onClick={() => alert('Fitur download akan diimplementasikan')}
                    className="text-green-600 hover:text-green-900 p-2 hover:bg-green-50 rounded-lg"
                    title="Download"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </div>

                {isAdmin && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEdit(archive)}
                      className="text-indigo-600 hover:text-indigo-900 p-2 hover:bg-indigo-50 rounded-lg"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(archive.id)}
                      className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-lg"
                      title="Hapus"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <FolderOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Tidak ada arsip</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || categoryFilter !== 'all' 
                ? 'Tidak ada arsip yang sesuai dengan filter yang dipilih.'
                : 'Mulai dengan menambahkan arsip dokumen baru.'
              }
            </p>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && isAdmin && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-lg shadow-lg rounded-lg bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingArchive ? 'Edit Arsip' : 'Tambah Arsip'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Judul Dokumen
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Kategori
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="">Pilih Kategori</option>
                    {allCategories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tipe File
                  </label>
                  <select
                    value={formData.file_type}
                    onChange={(e) => setFormData({ ...formData, file_type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="PDF">PDF</option>
                    <option value="Word">Word</option>
                    <option value="Excel">Excel</option>
                    <option value="Image">Gambar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Deskripsi (Opsional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Deskripsi singkat tentang dokumen..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload File
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Archive className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">Klik untuk memilih file atau drag & drop</p>
                    <p className="text-xs text-gray-500 mt-1">PDF, Word, Excel (max 10MB)</p>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700"
                  >
                    {editingArchive ? 'Update' : 'Simpan'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewingArchive && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-lg shadow-lg rounded-lg bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Detail Arsip
              </h3>
              
              <div className="space-y-4">
                <div className="text-center">
                  {getFileIcon(viewingArchive.file_type)}
                  <h4 className="text-lg font-semibold text-gray-900 mt-2">{viewingArchive.title}</h4>
                  <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-orange-100 text-orange-800 mt-2">
                    {viewingArchive.category}
                  </span>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Tipe File</label>
                  <p className="mt-1 text-sm text-gray-900">{viewingArchive.file_type}</p>
                </div>

                {viewingArchive.description && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
                    <p className="mt-1 text-sm text-gray-900">{viewingArchive.description}</p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700">Tanggal Upload</label>
                  <p className="mt-1 text-sm text-gray-900">{formatDate(viewingArchive.created_at)}</p>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => alert('Fitur download akan diimplementasikan')}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </button>
                  <button
                    onClick={() => setViewingArchive(null)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Archives;