// Simulated database with localStorage
// In a real application, you would use SQLite with better-sqlite3

interface DatabaseTable {
  users: any[];
  incoming_letters: any[];
  outgoing_letters: any[];
  employees: any[];
  archives: any[];
}

class Database {
  private getTable(tableName: keyof DatabaseTable): any[] {
    const data = localStorage.getItem(`db_${tableName}`);
    return data ? JSON.parse(data) : [];
  }

  private setTable(tableName: keyof DatabaseTable, data: any[]): void {
    localStorage.setItem(`db_${tableName}`, JSON.stringify(data));
  }

  private getNextId(tableName: keyof DatabaseTable): number {
    const data = this.getTable(tableName);
    return data.length > 0 ? Math.max(...data.map(item => item.id)) + 1 : 1;
  }

  // Users
  getUsers() {
    return this.getTable('users');
  }

  getUserByEmail(email: string) {
    const users = this.getUsers();
    return users.find(user => user.email === email);
  }

  // Incoming Letters
  getIncomingLetters() {
    return this.getTable('incoming_letters');
  }

  addIncomingLetter(data: any) {
    const letters = this.getIncomingLetters();
    const newLetter = {
      ...data,
      id: this.getNextId('incoming_letters'),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    letters.push(newLetter);
    this.setTable('incoming_letters', letters);
    return newLetter;
  }

  updateIncomingLetter(id: number, data: any) {
    const letters = this.getIncomingLetters();
    const index = letters.findIndex(letter => letter.id === id);
    if (index !== -1) {
      letters[index] = { ...letters[index], ...data, updated_at: new Date().toISOString() };
      this.setTable('incoming_letters', letters);
      return letters[index];
    }
    return null;
  }

  deleteIncomingLetter(id: number) {
    const letters = this.getIncomingLetters();
    const filtered = letters.filter(letter => letter.id !== id);
    this.setTable('incoming_letters', filtered);
  }

  // Outgoing Letters
  getOutgoingLetters() {
    return this.getTable('outgoing_letters');
  }

  addOutgoingLetter(data: any) {
    const letters = this.getOutgoingLetters();
    const newLetter = {
      ...data,
      id: this.getNextId('outgoing_letters'),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    letters.push(newLetter);
    this.setTable('outgoing_letters', letters);
    return newLetter;
  }

  updateOutgoingLetter(id: number, data: any) {
    const letters = this.getOutgoingLetters();
    const index = letters.findIndex(letter => letter.id === id);
    if (index !== -1) {
      letters[index] = { ...letters[index], ...data, updated_at: new Date().toISOString() };
      this.setTable('outgoing_letters', letters);
      return letters[index];
    }
    return null;
  }

  deleteOutgoingLetter(id: number) {
    const letters = this.getOutgoingLetters();
    const filtered = letters.filter(letter => letter.id !== id);
    this.setTable('outgoing_letters', filtered);
  }

  // Employees
  getEmployees() {
    return this.getTable('employees');
  }

  addEmployee(data: any) {
    const employees = this.getEmployees();
    const newEmployee = {
      ...data,
      id: this.getNextId('employees'),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    employees.push(newEmployee);
    this.setTable('employees', employees);
    return newEmployee;
  }

  updateEmployee(id: number, data: any) {
    const employees = this.getEmployees();
    const index = employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      employees[index] = { ...employees[index], ...data, updated_at: new Date().toISOString() };
      this.setTable('employees', employees);
      return employees[index];
    }
    return null;
  }

  deleteEmployee(id: number) {
    const employees = this.getEmployees();
    const filtered = employees.filter(emp => emp.id !== id);
    this.setTable('employees', filtered);
  }

  // Archives
  getArchives() {
    return this.getTable('archives');
  }

  addArchive(data: any) {
    const archives = this.getArchives();
    const newArchive = {
      ...data,
      id: this.getNextId('archives'),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    archives.push(newArchive);
    this.setTable('archives', archives);
    return newArchive;
  }

  updateArchive(id: number, data: any) {
    const archives = this.getArchives();
    const index = archives.findIndex(arch => arch.id === id);
    if (index !== -1) {
      archives[index] = { ...archives[index], ...data, updated_at: new Date().toISOString() };
      this.setTable('archives', archives);
      return archives[index];
    }
    return null;
  }

  deleteArchive(id: number) {
    const archives = this.getArchives();
    const filtered = archives.filter(arch => arch.id !== id);
    this.setTable('archives', filtered);
  }

  // Initialize with dummy data
  initializeDummyData() {
    // Check if data already exists
    if (this.getUsers().length > 0) return;

    // Users
    const users = [
      {
        id: 1,
        email: 'admin@sekolah.edu',
        password: 'admin123',
        name: 'Administrator TU',
        role: 'admin'
      },
      {
        id: 2,
        email: 'kepala@sekolah.edu',
        password: 'kepala123',
        name: 'Dr. Siti Aminah, M.Pd',
        role: 'kepala_sekolah'
      }
    ];
    this.setTable('users', users);

    // Employees
    const employees = [
      {
        id: 1,
        name: 'Ahmad Hidayat, S.Pd',
        nip: '198501012010011001',
        position: 'Guru Matematika',
        work_unit: 'SMA',
        phone: '081234567890',
        email: 'ahmad@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        name: 'Sari Dewi, S.Pd',
        nip: '198703152011012002',
        position: 'Guru Bahasa Indonesia',
        work_unit: 'SMA',
        phone: '081234567891',
        email: 'sari@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 3,
        name: 'Budi Santoso, S.Kom',
        nip: '199205202015031001',
        position: 'Staff IT',
        work_unit: 'Tata Usaha',
        phone: '081234567892',
        email: 'budi@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 4,
        name: 'Maya Sari, S.E',
        nip: '199108122016022001',
        position: 'Bendahara',
        work_unit: 'Tata Usaha',
        phone: '081234567893',
        email: 'maya@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 5,
        name: 'Rina Kartika, S.Pd',
        nip: '198912252012012003',
        position: 'Guru Bahasa Inggris',
        work_unit: 'SMA',
        phone: '081234567894',
        email: 'rina@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 6,
        name: 'Dedi Kurniawan, S.Pd',
        nip: '198706182010011002',
        position: 'Guru Fisika',
        work_unit: 'SMA',
        phone: '081234567895',
        email: 'dedi@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 7,
        name: 'Lina Marlina, S.Pd',
        nip: '199002142014012001',
        position: 'Guru Kimia',
        work_unit: 'SMA',
        phone: '081234567896',
        email: 'lina@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 8,
        name: 'Agus Prasetyo, S.Pd',
        nip: '198804102011011001',
        position: 'Guru Sejarah',
        work_unit: 'SMA',
        phone: '081234567897',
        email: 'agus@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 9,
        name: 'Fitri Handayani, S.Psi',
        nip: '199105152015022001',
        position: 'Guru BK',
        work_unit: 'BK',
        phone: '081234567898',
        email: 'fitri@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 10,
        name: 'Hendra Wijaya, S.Pd',
        nip: '198603082009011001',
        position: 'Guru Olahraga',
        work_unit: 'SMA',
        phone: '081234567899',
        email: 'hendra@sekolah.edu',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    this.setTable('employees', employees);

    // Incoming Letters
    const incomingLetters = [
      {
        id: 1,
        sender: 'Dinas Pendidikan Kota',
        letter_number: '800/DP/2024',
        date: '2024-01-15',
        subject: 'Undangan Rapat Koordinasi Kepala Sekolah',
        status: 'didisposisi',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        sender: 'Komite Sekolah',
        letter_number: '001/KS/2024',
        date: '2024-01-20',
        subject: 'Proposal Kegiatan Bakti Sosial',
        status: 'baru',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 3,
        sender: 'LPMP Jawa Tengah',
        letter_number: '045/LPMP/2024',
        date: '2024-01-25',
        subject: 'Undangan Workshop Kurikulum Merdeka',
        status: 'baru',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 4,
        sender: 'Kementerian Pendidikan',
        letter_number: '123/KEMENDIKBUD/2024',
        date: '2024-02-01',
        subject: 'Panduan Implementasi Kurikulum Merdeka Tahap 2',
        status: 'baru',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 5,
        sender: 'Dinas Kesehatan',
        letter_number: '456/DINKES/2024',
        date: '2024-02-05',
        subject: 'Program Vaksinasi Siswa dan Tenaga Pendidik',
        status: 'didisposisi',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 6,
        sender: 'Yayasan Pendidikan',
        letter_number: '789/YP/2024',
        date: '2024-02-10',
        subject: 'Bantuan Beasiswa untuk Siswa Berprestasi',
        status: 'baru',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 7,
        sender: 'Polres Setempat',
        letter_number: '321/POLRES/2024',
        date: '2024-02-12',
        subject: 'Sosialisasi Keamanan Berlalu Lintas untuk Siswa',
        status: 'didisposisi',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    this.setTable('incoming_letters', incomingLetters);

    // Outgoing Letters
    const outgoingLetters = [
      {
        id: 1,
        letter_number: '001/SMAN1/2024',
        date: '2024-01-10',
        recipient: 'Dinas Pendidikan Kota',
        subject: 'Laporan Kegiatan Semester Ganjil',
        content: 'Dengan hormat, kami sampaikan laporan kegiatan pembelajaran semester ganjil...',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        letter_number: '002/SMAN1/2024',
        date: '2024-01-18',
        recipient: 'Orang Tua/Wali Siswa',
        subject: 'Undangan Rapat Wali Murid',
        content: 'Dalam rangka persiapan ujian semester, kami mengundang Bapak/Ibu untuk menghadiri rapat...',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 3,
        letter_number: '003/SMAN1/2024',
        date: '2024-01-25',
        recipient: 'Komite Sekolah',
        subject: 'Permohonan Persetujuan Kegiatan Ekstrakurikuler',
        content: 'Dengan hormat, kami mengajukan permohonan persetujuan untuk pelaksanaan kegiatan ekstrakurikuler...',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 4,
        letter_number: '004/SMAN1/2024',
        date: '2024-02-02',
        recipient: 'Dinas Pendidikan Provinsi',
        subject: 'Laporan Pelaksanaan Ujian Tengah Semester',
        content: 'Bersama ini kami sampaikan laporan pelaksanaan ujian tengah semester genap tahun ajaran 2023/2024...',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 5,
        letter_number: '005/SMAN1/2024',
        date: '2024-02-08',
        recipient: 'Seluruh Guru dan Staf',
        subject: 'Pemberitahuan Jadwal Rapat Koordinasi Bulanan',
        content: 'Dalam rangka koordinasi kegiatan pembelajaran bulan Februari, kami mengundang seluruh guru dan staf...',
        document_url: '#',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    this.setTable('outgoing_letters', outgoingLetters);

    // Archives
    const archives = [
      {
        id: 1,
        title: 'SK Kepala Sekolah 2024',
        category: 'Surat Keputusan',
        description: 'Surat keputusan pengangkatan kepala sekolah periode 2024-2028',
        document_url: '#',
        file_type: 'PDF',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        title: 'Kurikulum Operasional Sekolah',
        category: 'Kurikulum',
        description: 'Dokumen kurikulum operasional sekolah tahun ajaran 2024/2025',
        document_url: '#',
        file_type: 'PDF',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 3,
        title: 'Data Siswa 2024',
        category: 'Data Siswa',
        description: 'Database siswa tahun ajaran 2024/2025',
        document_url: '#',
        file_type: 'Excel',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 4,
        title: 'Laporan Keuangan Semester 1',
        category: 'Keuangan',
        description: 'Laporan keuangan sekolah semester ganjil tahun ajaran 2024/2025',
        document_url: '#',
        file_type: 'PDF',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 5,
        title: 'Daftar Inventaris Sekolah',
        category: 'Inventaris',
        description: 'Daftar lengkap inventaris dan aset sekolah tahun 2024',
        document_url: '#',
        file_type: 'Excel',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 6,
        title: 'Jadwal Pelajaran Semester Genap',
        category: 'Akademik',
        description: 'Jadwal pelajaran semester genap tahun ajaran 2024/2025',
        document_url: '#',
        file_type: 'PDF',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 7,
        title: 'Sertifikat Akreditasi Sekolah',
        category: 'Akreditasi',
        description: 'Sertifikat akreditasi sekolah dari BAN-SM',
        document_url: '#',
        file_type: 'PDF',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 8,
        title: 'Dokumentasi Kegiatan Sekolah',
        category: 'Dokumentasi',
        description: 'Kumpulan foto dan video kegiatan sekolah tahun 2024',
        document_url: '#',
        file_type: 'Image',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    this.setTable('archives', archives);
  }
}

export const db = new Database();