
export enum DocType {
  FACTURE = 'Facture',
  DEVIS = 'Devis',
  BC = 'Bon de Commande',
  BL = 'Bon de Livraison'
}

export interface UIVisibility {
  headers: boolean;
  stats: boolean;
  search: boolean;
  actions: boolean;
  history: boolean;
}

export interface DailySale {
  id: string;
  date: string;
  productId: string;
  productName: string;
  quantity: number;
  salePrice: number;
  costPrice: number;
  profit: number;
}

export type PaymentMethod = 'Cash' | 'Cheque' | 'Transfer' | 'Credit';

export interface DebtTransaction {
  id: string;
  clientId: string;
  date: string;
  dueDate?: string;
  type: 'DEBT' | 'PAYMENT';
  amount: number;
  method?: PaymentMethod;
  note: string;
  balanceAfter: number;
  referenceDoc?: string;
}

export interface InvoiceCustomization {
  template: 'corporate' | 'modern' | 'minimal';
  showBankDetails: boolean;
  showSignature: boolean;
  showIce: boolean;
  accentColor: string;
  footerNote: string;
}

export interface AppSettings {
  companyName: string;
  primaryColor: string;
  sidebarColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: 'Inter' | 'Roboto' | 'Serif' | 'Mono';
  logoUrl: string;
  currency: string;
  address: string;
  phone: string;
  email: string;
  ice: string;
  rc: string;
  if: string;
  patent: string;
  bankName: string;
  rib: string;
  borderRadius: '0px' | '4px' | '8px' | '16px' | '24px';
  showCharts: boolean;
  showAiAnalysis: boolean;
  isSidebarCollapsed: boolean;
  uiVisibility: UIVisibility;
  invoiceCustomization: InvoiceCustomization;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  creditLimit: number;
  currentBalance: number;
  paymentTerms?: string;
  ice?: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  price: number;
  costPrice: number;
  stock: number;
  minStock: number;
  supplier: string;
  category: string;
  imageUrl: string;
}

export interface DocumentItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Document {
  id: string;
  type: DocType;
  clientId: string;
  clientName: string;
  date: string;
  dueDate?: string;
  items: DocumentItem[];
  total: number;
  status: 'Draft' | 'Sent' | 'Paid' | 'Cancelled' | 'Delivered';
  notes?: string;
}

export interface Cheque {
  id: string;
  number: string;
  bank: string;
  amount: number;
  dueDate: string;
  clientId: string;
  status: 'Pending' | 'Deposited' | 'Returned' | 'Cancelled';
}
