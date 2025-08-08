import React, { useState } from 'react';
import { Bell, X, Mail, Send, Users, Clock } from 'lucide-react';
import { db } from '../lib/database';

const NotificationBell: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const incomingLetters = db.getIncomingLetters();
  const newLetters = incomingLetters.filter(letter => letter.status === 'baru');
  const recentLetters = incomingLetters.slice(0, 5);
  
  const notifications = [
    ...newLetters.map(letter => ({
      id: `incoming-${letter.id}`,
      type: 'incoming',
      title: 'Surat Masuk Baru',
      message: `${letter.subject} dari ${letter.sender}`,
      time: new Date(letter.created_at).toLocaleDateString('id-ID'),
      icon: Mail,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    })),
    {
      id: 'system-1',
      type: 'system',
      title: 'Sistem Update',
      message: 'Sistem telah diperbarui dengan fitur baru',
      time: 'Hari ini',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-lg transition-colors duration-200"
      >
        <Bell className="h-6 w-6" />
        {notifications.length > 0 && (
          <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-400 animate-pulse"></span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Notifikasi</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="max-h-64 overflow-y-auto">
              {notifications.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {notifications.map((notification) => {
                    const Icon = notification.icon;
                    return (
                      <div key={notification.id} className="p-4 hover:bg-gray-50 transition-colors duration-200">
                        <div className="flex items-start space-x-3">
                          <div className={`${notification.bgColor} p-2 rounded-lg`}>
                            <Icon className={`h-4 w-4 ${notification.color}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900">
                              {notification.title}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                              {notification.message}
                            </p>
                            <div className="flex items-center mt-2 text-xs text-gray-400">
                              <Clock className="h-3 w-3 mr-1" />
                              {notification.time}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <Bell className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">Tidak ada notifikasi baru</p>
                </div>
              )}
            </div>
            
            {notifications.length > 0 && (
              <div className="p-4 border-t border-gray-200">
                <button className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Tandai semua sudah dibaca
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationBell;