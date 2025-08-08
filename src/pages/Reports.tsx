import React, { useState } from 'react';
import { 
  Download, 
  FileText, 
  Calendar,
  BarChart3,
  TrendingUp,
  Users,
  Mail,
  Send,
  Archive
} from 'lucide-react';
import { db } from '../lib/database';
import * as XLSX from 'xlsx';

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  const [selectedReport, setSelectedReport] = useState('all');

  const incomingLetters = db.getIncomingLetters();
  const outgoingLetters = db.getOutgoingLetters();
  const employees = db.getEmployees();
  const archives = db.getArchives();

  const reportTypes = [
    { value: 'all', label: 'Semua Data', icon: BarChart3 },
    { value: 'incoming', label: 'Surat Masuk', icon: Mail },
    { value: 'outgoing', label: 'Surat Keluar', icon: Send },
    { value: 'employees', label: 'Data Pegawai', icon: Users },
    { value: 'archives', label: 'Arsip Dokumen', icon: Archive },
  ];

  const stats = [
    {
      title: 'Total Surat Masuk',
      value: incomingLetters.length,
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Total Surat Keluar',
      value: outgoingLetters.length,
      icon: Send,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Total Pegawai',
      value: employees.length,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Total Arsip',
      value: archives.length,
      icon: Archive,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const filterByDate = (data: any[], dateField: string = 'date') => {
    if (!dateRange.start || !dateRange.end) return data;
    
    return data.filter(item => {
      const itemDate = new Date(item[dateField]);
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      return itemDate >= startDate && itemDate <= endDate;
    });
  };

  const exportToExcel = () => {
    const wb = XLSX.utils.book_new();

    // Prepare data based on selected report type
    if (selectedReport === 'all' || selectedReport === 'incoming') {
      const incomingData = filterByDate(incomingLetters).map(letter => ({
        'No': letter.id,
        'Pengirim': letter.sender,
        'Nomor Surat': letter.letter_number,
        'Tanggal': letter.date,
        'Subjek': letter.subject,
        'Status': letter.status,
        'Dibuat': new Date(letter.created_at).toLocaleDateString('id-ID')
      }));
      const incomingWS = XLSX.utils.json_to_sheet(incomingData);
      XLSX.utils.book_append_sheet(wb, incomingWS, 'Surat Masuk');
    }

    if (selectedReport === 'all' || selectedReport === 'outgoing') {
      const outgoingData = filterByDate(outgoingLetters).map(letter => ({
        'No': letter.id,
        'Nomor Surat': letter.letter_number,
        'Tanggal': letter.date,
        'Penerima': letter.recipient,
        'Subjek': letter.subject,
        'Dibuat': new Date(letter.created_at).toLocaleDateString('id-ID')
      }));
      const outgoingWS = XLSX.utils.json_to_sheet(outgoingData);
      XLSX.utils.book_append_sheet(wb, outgoingWS, 'Surat Keluar');
    }

    if (selectedReport === 'all' || selectedReport === 'employees') {
      const employeeData = employees.map(emp => ({
        'No': emp.id,
        'Nama': emp.name,
        'NIP': emp.nip,
        'Jabatan': emp.position,
        'Unit Kerja': emp.work_unit,
        'No. Telepon': emp.phone || '-',
        'Email': emp.email || '-',
        'Dibuat': new Date(emp.created_at).toLocaleDateString('id-ID')
      }));
      const employeeWS = XLSX.utils.json_to_sheet(employeeData);
      XLSX.utils.book_append_sheet(wb, employeeWS, 'Data Pegawai');
    }

    if (selectedReport === 'all' || selectedReport === 'archives') {
      const archiveData = archives.map(archive => ({
        'No': archive.id,
        'Judul': archive.title,
        'Kategori': archive.category,
        'Tipe File': archive.file_type,
        'Deskripsi': archive.description || '-',
        'Dibuat': new Date(archive.created_at).toLocaleDateString('id-ID')
      }));
      const archiveWS = XLSX.utils.json_to_sheet(archiveData);
      XLSX.utils.book_append_sheet(wb, archiveWS, 'Arsip Dokumen');
    }

    // Generate filename
    const timestamp = new Date().toISOString().split('T')[0];
    const reportName = reportTypes.find(type => type.value === selectedReport)?.label || 'Semua Data';
    const filename = `Laporan_${reportName.replace(/\s+/g, '_')}_${timestamp}.xlsx`;

    XLSX.writeFile(wb, filename);
  };

  const getFilteredStats = () => {
    return {
      incomingCount: filterByDate(incomingLetters).length,
      outgoingCount: filterByDate(outgoingLetters).length,
      newIncomingCount: filterByDate(incomingLetters.filter(l => l.status === 'baru')).length,
      disposedIncomingCount: filterByDate(incomingLetters.filter(l => l.status === 'didisposisi')).length,
    };
  };

  const filteredStats = getFilteredStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Laporan</h1>
          <p className="text-gray-600">Generate dan export laporan sistem tata usaha</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Generation */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Generate Laporan</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Report Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Jenis Laporan
            </label>
            <div className="space-y-2">
              {reportTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <label key={type.value} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="reportType"
                      value={type.value}
                      checked={selectedReport === type.value}
                      onChange={(e) => setSelectedReport(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <div className="flex items-center space-x-2">
                      <Icon className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-700">{type.label}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Rentang Tanggal (Opsional)
            </label>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Tanggal Mulai</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Tanggal Selesai</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Export Action */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Export
            </label>
            <div className="space-y-3">
              <button
                onClick={exportToExcel}
                className="w-full inline-flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
              >
                <Download className="h-5 w-5 mr-2" />
                Export ke Excel
              </button>
              <p className="text-xs text-gray-500">
                File akan didownload dalam format Excel (.xlsx)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats with Date Filter */}
      {(dateRange.start && dateRange.end) && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Statistik Periode: {new Date(dateRange.start).toLocaleDateString('id-ID')} - {new Date(dateRange.end).toLocaleDateString('id-ID')}
            </h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Mail className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-900">{filteredStats.incomingCount}</p>
              <p className="text-sm text-blue-700">Surat Masuk</p>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Send className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-900">{filteredStats.outgoingCount}</p>
              <p className="text-sm text-green-700">Surat Keluar</p>
            </div>
            
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <TrendingUp className="h-8 w-8 text-red-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-red-900">{filteredStats.newIncomingCount}</p>
              <p className="text-sm text-red-700">Surat Baru</p>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-900">{filteredStats.disposedIncomingCount}</p>
              <p className="text-sm text-purple-700">Sudah Disposisi</p>
            </div>
          </div>
        </div>
      )}

      {/* Info Panel */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <BarChart3 className="h-6 w-6 text-blue-600 mt-1" />
          <div>
            <h4 className="text-sm font-semibold text-blue-900 mb-1">
              Informasi Laporan
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Pilih jenis laporan yang ingin digenerate</li>
              <li>• Gunakan filter tanggal untuk data dalam periode tertentu</li>
              <li>• Laporan akan diexport dalam format Excel yang dapat diedit</li>
              <li>• Semua timestamp menggunakan zona waktu Indonesia (WIB)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;