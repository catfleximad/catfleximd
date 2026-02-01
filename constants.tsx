
import { Client, Product, Document, DocType, Cheque, AppSettings, DebtTransaction, DailySale } from './types';

export const DEFAULT_SETTINGS: AppSettings = {
  companyName: 'STE CATFLEX',
  primaryColor: '#2563eb',
  sidebarColor: '#0f172a',
  backgroundColor: '#f8fafc',
  textColor: '#0f172a',
  fontFamily: 'Inter',
  logoUrl: 'https://cdn-icons-png.flaticon.com/512/5968/5968260.png',
  currency: 'MAD',
  address: 'Casablanca, Quartier Oasis, Résidence Fleurs 42',
  phone: '+212 522 88 99 00',
  email: 'contact@catflex.ma',
  ice: '001299388000042',
  rc: '442190',
  if: '8827361',
  patent: '3219800',
  bankName: 'CIH BANK - Agence Ghandi',
  rib: '230 780 001299388000042 55',
  borderRadius: '16px',
  showCharts: true,
  showAiAnalysis: true,
  isSidebarCollapsed: false,
  uiVisibility: {
    headers: true,
    stats: true,
    search: true,
    actions: true,
    history: true
  },
  invoiceCustomization: {
    template: 'modern',
    showBankDetails: true,
    showSignature: true,
    showIce: true,
    accentColor: '#2563eb',
    footerNote: 'Merci pour votre confiance. En cas de retard de paiement, une pénalité légale sera appliquée selon les conditions générales.'
  }
};

export const MOCK_CLIENTS: Client[] = [
  { id: '1', name: 'Alami SARL', email: 'contact@alami.ma', phone: '0661223344', address: 'Casablanca, Oasis', creditLimit: 50000, currentBalance: 12500, paymentTerms: 'Net 30', ice: '001299388000042' },
  { id: '2', name: 'Bennis & Co', email: 'bennis@gmail.com', phone: '0522889900', address: 'Rabat, Agdal', creditLimit: 20000, currentBalance: 500, paymentTerms: 'CASH', ice: '003211992000015' },
  { id: '3', name: 'TechnoFlex S.A.', email: 'info@technoflex.ma', phone: '0655443322', address: 'Tanger, Zone Franche', creditLimit: 100000, currentBalance: 75000, paymentTerms: 'Net 60', ice: '001882377000088' },
];

export const MOCK_DEBTS: DebtTransaction[] = [
  { id: 't1', clientId: '1', date: '2024-02-01', dueDate: '2024-03-01', type: 'DEBT', amount: 15000, note: 'Facture INV-2024-001 - Matériel Électrique', balanceAfter: 15000, referenceDoc: 'INV-2024-001' },
  { id: 't2', clientId: '1', date: '2024-03-05', type: 'PAYMENT', amount: 2500, method: 'Cash', note: 'Acompte espèces - Reçu #442', balanceAfter: 12500 },
  { id: 't3', clientId: '3', date: '2024-01-10', dueDate: '2024-03-10', type: 'DEBT', amount: 80000, note: 'Vente gros matériel hydraulique', balanceAfter: 80000, referenceDoc: 'INV-2024-002' },
  { id: 't4', clientId: '3', date: '2024-03-12', type: 'PAYMENT', amount: 5000, method: 'Cheque', note: 'Chèque BMCE N°882910', balanceAfter: 75000 },
];

export const MOCK_PRODUCTS: Product[] = [
  { 
    id: 'p1', code: 'CF-001', name: 'Câble Flexible 2.5mm', price: 15, costPrice: 10, stock: 1500, minStock: 200, 
    supplier: 'Nexans Morocco', category: 'Câblage', imageUrl: 'https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&w=300&q=80' 
  },
  { 
    id: 'p2', code: 'CF-002', name: 'Connecteur Rapide XL', price: 45, costPrice: 32, stock: 45, minStock: 50, 
    supplier: 'Sider Maroc', category: 'Accessoires', imageUrl: 'https://images.unsplash.com/photo-1617333565734-83355a4c5a9b?auto=format&fit=crop&w=300&q=80' 
  },
  { 
    id: 'p3', code: 'CF-003', name: 'Gaine de Protection 20m', price: 120, costPrice: 85, stock: 12, minStock: 20, 
    supplier: 'PlastFlex', category: 'Isolation', imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=300&q=80' 
  },
];

export const MOCK_DAILY_SALES: DailySale[] = [
  { id: 'ds1', date: '2024-03-15', productId: 'p1', productName: 'Câble Flexible 2.5mm', quantity: 20, salePrice: 15, costPrice: 10, profit: 100 },
];

export const MOCK_DOCS: Document[] = [
  {
    id: 'FA-2024-001',
    type: DocType.FACTURE,
    clientId: '1',
    clientName: 'Alami SARL',
    date: '2024-03-01',
    dueDate: '2024-03-31',
    total: 3500,
    status: 'Paid',
    items: [
      { productId: 'p1', name: 'Câble Flexible 2.5mm', quantity: 100, price: 15 },
    ],
    notes: "Marchandise livrée sous réserve de propriété."
  },
];

export const MOCK_CHEQUES: Cheque[] = [
  { id: 'ch1', number: '0012589', bank: 'BMCE', amount: 5000, dueDate: '2024-04-15', clientId: '1', status: 'Pending' },
];
