import type { User } from 'firebase/auth';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'veg' | 'spicy' | 'normal' | 'Juices' | 'Drinks' | 'Quick Bites' | 'Non-Veg' | 'Main Course' | 'South Indian' | 'Sandwich & Egg';
  inStock: boolean;
  image: string;
  imageHint: string;
};

export type OrderItem = {
  menuItem: MenuItem;
  quantity: number;
};

export type Order = {
  id: string;
  studentName: string;
  studentId: string;
  isFaculty: boolean;
  items: OrderItem[];
  total: number;
  status: 'new' | 'preparing' | 'ready' | 'completed';
  estimatedTime?: number; // in minutes
  createdAt: number; // timestamp
  targetArrivalTime?: string;
};

export type CartItem = {
  menuItemId: string;
  quantity: number;
};

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}
