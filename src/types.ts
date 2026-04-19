export type UserRole = 'admin' | 'user';

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  createdAt: any;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  phoneNumber: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  status: 'pending' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: any;
  updatedAt: any;
}
