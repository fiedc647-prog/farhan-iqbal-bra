
export interface Area {
  id: string;
  name: string;
}

export interface Customer {
  id: string;
  name: string;
  cell: string;
  cnic: string;
  address: string;
  areaId: string; // Link to Area
  guarantorName: string;
  guarantorCell: string;
  guarantorAddress: string;
  comments: string;
  image?: string;
  isActive: boolean; // For filtering active/inactive
  createdAt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  details?: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  purchasePrice: number;
  comments: string;
  isLocked: boolean; // For "Out of Market"
  createdAt: string;
}

export type InstallmentFrequency = 'Monthly';

export interface Installment {
  id: string;
  dueDate: string;
  amount: number;
  status: 'Pending' | 'Paid' | 'Late' | 'Partial';
  paidDate?: string;
  paidAmount?: number; // Amount paid specifically for this installment
}

export interface Sale {
  id: string;
  saleSequence: number; // Unique incremental ID (e.g., 1001)
  customerId: string;
  productId: string;
  productName: string;
  purchasePrice: number;
  
  // Financials
  profitAmount: number; // 30%
  processingFee: number; // 1000
  totalSaleAmount: number; // Purchase + Profit + Fee
  
  downPayment: number;
  remainingAmount: number;
  
  startDate: string; // Date of Sale
  installmentStartDate: string; // First installment date
  endDate: string;
  
  months: number; // 6, 7, 8
  frequency: InstallmentFrequency;
  installments: Installment[];
  
  status: 'Active' | 'Completed';
  createdAt: string;
  details?: string;
}

// New Interface for tracking Recovery Transactions
export interface RecoveryLog {
  id: string;
  saleId: string;
  customerId: string;
  productName: string;
  amount: number;
  date: string; // ISO Date
  comments: string;
}

export interface ExpenseCategory {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: string;
}

export interface AppState {
  areas: Area[];
  customers: Customer[];
  products: Product[];
  categories: ProductCategory[];
  sales: Sale[];
  recoveries: RecoveryLog[]; 
  expenses: Expense[];
  expenseCategories: ExpenseCategory[]; 
}

// --- NEW SYSTEM LEVEL TYPES ---

export interface Branch {
  id: string;
  name: string;
  city: string;
  isActive: boolean;
  createdAt: string;
  isDummy?: boolean; // Flag for training branches
  expiresAt?: string; // Auto-delete date for dummy branches
}

export interface User {
  id: string;
  username: string;
  pin: string;
  role: 'SUPER_ADMIN' | 'BRANCH_MANAGER';
  branchId?: string; // Only for Managers
  isActive: boolean;
  createdAt: string; // System creation date
  
  // Extended Profile
  isPrimary?: boolean; // Can delete other admins
  fullName?: string;
  phone?: string;
  cnic?: string;
  address?: string;
  details?: string;
  image?: string; // Base64
  
  // HR Fields
  dateOfJoining?: string;
  salary?: number;
}

export interface SystemState {
  users: User[];
  branches: Branch[];
}
