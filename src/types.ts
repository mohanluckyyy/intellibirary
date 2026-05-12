import { Timestamp } from 'firebase/firestore';

export type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  coverUrl?: string;
  description?: string;
  publishedYear?: number;
};

export type Student = {
  id: string;
  userId: string;
  studentId: string;
  name: string;
  email: string;
  membershipType: 'standard' | 'premium' | 'staff';
  fineAmount: number;
  joinedAt: Timestamp;
};

export type Transaction = {
  id: string;
  bookId: string;
  bookTitle?: string;
  studentId: string;
  studentName?: string;
  issueDate: Timestamp;
  dueDate: Timestamp;
  returnDate?: Timestamp | null;
  status: 'issued' | 'returned' | 'overdue';
  fine: number;
};

export type UserRole = 'admin' | 'student';

export type UserProfile = {
  uid: string;
  email: string;
  role: UserRole;
  name?: string;
};
