export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'kepala_sekolah';
}

export interface IncomingLetter {
  id: number;
  sender: string;
  letter_number: string;
  date: string;
  subject: string;
  status: 'baru' | 'didisposisi';
  document_url?: string;
  created_at: string;
  updated_at: string;
}

export interface OutgoingLetter {
  id: number;
  letter_number: string;
  date: string;
  recipient: string;
  subject: string;
  content: string;
  document_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Employee {
  id: number;
  name: string;
  nip: string;
  position: string;
  work_unit: string;
  phone?: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

export interface Archive {
  id: number;
  title: string;
  category: string;
  description?: string;
  document_url: string;
  file_type: string;
  created_at: string;
  updated_at: string;
}