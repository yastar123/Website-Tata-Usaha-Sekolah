import React from 'react';
import { 
  Mail, 
  Send, 
  Users, 
  Archive, 
  TrendingUp, 
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  Activity,
  FileText,
  BarChart3
} from 'lucide-react';
import { db } from '../lib/database';

interface DashboardProps {
  onPageChange: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onPageChange }) => {
  const incomingLetters = db.getIncomingLetters();
  const outgoingLetters = db.getOutgoingLetters();
  const employees = db.getEmployees();
  const archives = db.getArchives();

  const stats = [
    {
      title: 'Surat Masuk',
      value: incomingLetters.length,
      icon: Mail,
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      change: '+12%',
      changeType: 'increase',
      onClick: () => onPageChange('incoming-letters')
    },
    {
      title: 'Surat Keluar',
      value: outgoingLetters.length,
      icon: Send,
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-700',
      change: '+8%',
      changeType: 'increase',
      onClick: () => onPageChange('outgoing-letters')
    },
    {
      title: 'Data Pegawai',
      value: employees.length,
      icon: Users,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      change: '0%',
      changeType: 'stable',
      onClick: () => onPageChange('employees')
    },
    {
      title: 'Arsip Dokumen',
      value: archives.length,
      icon: Archive,
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-700',
      change: '+5%',
      changeType: 'increase',
      onClick: () => onPageChange('archives')
    }
  ];

  const recentIncoming = incomingLetters.slice(0, 3);
  const recentOutgoing = outgoingLetters.slice(0, 3);
  
  const pendingLetters = incomingLetters.filter(letter => letter.status === 'baru').length;
  const processedLetters = incomingLetters.filter(letter => letter.status === 'didisposisi').length;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl shadow-lg p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold mb-2">Selamat Datang!</h1>
            <p className="text-blue-100 text-lg">
              Sistem Tata Usaha SMA Negeri 1 - Dashboard Administrasi
            </p>
            <div className="flex items-center mt-3 text-blue-200">
              <Calendar className="h-5 w-5 mr-2" />
              <span className="text-sm">
                {new Date().toLocaleDateString('id-ID', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{pendingLetters}</div>
              <div className="text-xs text-blue-200">Surat Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{processedLetters}</div>
              <div className="text-xs text-blue-200">Sudah Diproses</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <button
              key={index}
              onClick={stat.onClick}
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 group-hover:text-gray-700">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                  <div className="flex items-center mt-2 space-x-1">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-green-600 font-medium">
                      {stat.change}
                    </span>
                    <span className="text-xs text-gray-500">dari bulan lalu</span>
                  </div>
                </div>
                <div className={`${stat.lightColor} p-3 rounded-lg group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className={`h-6 w-6 ${stat.textColor}`} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
      
      {/* Quick Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Status Surat Masuk</h3>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                    <span className="text-sm text-gray-600">Belum Diproses</span>
                  </div>
                  <span className="text-sm font-semibold text-red-600">{pendingLetters}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    <span className="text-sm text-gray-600">Sudah Diproses</span>
                  </div>
                  <span className="text-sm font-semibold text-green-600">{processedLetters}</span>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Activity className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Aktivitas Hari Ini</h3>
              <div className="mt-4">
                <div className="text-3xl font-bold text-gray-900">
                  {incomingLetters.filter(l => l.date === new Date().toISOString().split('T')[0]).length + 
                   outgoingLetters.filter(l => l.date === new Date().toISOString().split('T')[0]).length}
                </div>
                <p className="text-sm text-gray-600">Total surat hari ini</p>
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Pegawai</h3>
              <div className="mt-4">
                <div className="text-3xl font-bold text-gray-900">{employees.length}</div>
                <p className="text-sm text-gray-600">Pegawai aktif</p>
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Incoming Letters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Surat Masuk Terbaru</h3>
              <button
                onClick={() => onPageChange('incoming-letters')}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-blue-50 px-3 py-1 rounded-lg transition-colors duration-200"
              >
                Lihat Semua
              </button>
            </div>
          </div>
          <div className="p-6">
            {recentIncoming.length > 0 ? (
              <div className="space-y-4">
                {recentIncoming.map((letter) => (
                  <div key={letter.id} className="flex items-start space-x-3 group p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Mail className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                        {letter.subject}
                      </p>
                      <p className="text-sm text-gray-500">
                        dari {letter.sender}
                      </p>
                      <div className="flex items-center mt-1 space-x-2">
                        <span className="text-xs text-gray-400">
                          {formatDate(letter.date)}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          letter.status === 'baru'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {letter.status === 'baru' ? 'Baru' : 'Didisposisi'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Belum ada surat masuk</p>
            )}
          </div>
        </div>

        {/* Recent Outgoing Letters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Surat Keluar Terbaru</h3>
              <button
                onClick={() => onPageChange('outgoing-letters')}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium hover:bg-blue-50 px-3 py-1 rounded-lg transition-colors duration-200"
              >
                Lihat Semua
              </button>
            </div>
          </div>
          <div className="p-6">
            {recentOutgoing.length > 0 ? (
              <div className="space-y-4">
                {recentOutgoing.map((letter) => (
                  <div key={letter.id} className="flex items-start space-x-3 group p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Send className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-green-600">
                        {letter.subject}
                      </p>
                      <p className="text-sm text-gray-500">
                        kepada {letter.recipient}
                      </p>
                      <div className="flex items-center mt-1 space-x-2">
                        <span className="text-xs text-gray-400">
                          {formatDate(letter.date)}
                        </span>
                        <span className="text-xs text-gray-500">
                          No. {letter.letter_number}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Belum ada surat keluar</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Akses Cepat</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => onPageChange('incoming-letters')}
            className="p-4 text-center border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
          >
            <Mail className="h-8 w-8 mx-auto text-blue-600 mb-2 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Surat Masuk</span>
          </button>
          <button
            onClick={() => onPageChange('outgoing-letters')}
            className="p-4 text-center border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 hover:shadow-md transition-all duration-200 group"
          >
            <Send className="h-8 w-8 mx-auto text-green-600 mb-2 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-sm font-medium text-gray-700 group-hover:text-green-700">Surat Keluar</span>
          </button>
          <button
            onClick={() => onPageChange('employees')}
            className="p-4 text-center border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 hover:shadow-md transition-all duration-200 group"
          >
            <Users className="h-8 w-8 mx-auto text-purple-600 mb-2 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-sm font-medium text-gray-700 group-hover:text-purple-700">Data Pegawai</span>
          </button>
          <button
            onClick={() => onPageChange('reports')}
            className="p-4 text-center border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 hover:shadow-md transition-all duration-200 group"
          >
            <BarChart3 className="h-8 w-8 mx-auto text-orange-600 mb-2 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-sm font-medium text-gray-700 group-hover:text-orange-700">Laporan</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;