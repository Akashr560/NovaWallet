export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
  TRANSFER = 'TRANSFER'
}

export enum TransactionCategory {
  FOOD = 'Food & Dining',
  TRANSPORT = 'Transportation',
  SHOPPING = 'Shopping',
  UTILITIES = 'Utilities',
  ENTERTAINMENT = 'Entertainment',
  TRANSFER = 'Transfer',
  SALARY = 'Salary',
  MERCHANT = 'Merchant Payment',
  BILL = 'Bill Payment'
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  description: string;
  merchant?: string;
  recipient?: string;
}

export interface Card {
  id: string;
  last4: string;
  expiry: string;
  type: 'visa' | 'mastercard';
  balance: number;
  color: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  pin?: string;
  password?: string;
}

export type ViewState = 'DASHBOARD' | 'TRANSACTIONS' | 'TRANSFER' | 'ADVISOR' | 'SETTINGS' | 'STOCKS';

// Payment System Specific Types
export type PaymentMethodType = 'WALLET' | 'CARD' | 'BANK';

export interface PaymentSource {
  id: string;
  type: PaymentMethodType;
  name: string;
  detail: string; // "Balance" or "**** 4242"
  balance?: number; // Available funds
  icon?: string;
}

export interface Merchant {
  id: string;
  name: string;
  logo: string;
  category: string;
}

export interface Stock {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  isUp: boolean;
  // Details for the drill-down view
  details: {
    open: number;
    high: number;
    low: number;
    marketCap: string;
    peRatio: number;
    volume: string;
  }
}

export type Language = 'EN' | 'HI' | 'ES' | 'FR' | 'TA';
