import type { Timestamp } from 'firebase/firestore';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
  createdAt?: Timestamp;
  origin?: string;
  isNew?: boolean;
  discount?: number;
  sku?: string;
  stock?: number;
  unit?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  author: string;
  createdAt: Timestamp | Date;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: Timestamp | Date;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  notes?: string;
  productSummary: string;
  totalPrice: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Completed' | 'Cancelled';
  createdAt: Timestamp | Date;
}
