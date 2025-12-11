import { Transaction, TransactionType, TransactionCategory, Card, User, PaymentSource, Merchant, Stock, Language } from './types';

export const CURRENT_USER: User = {
  id: 'u_1',
  name: 'Alex Morgan',
  email: 'alex.morgan@novawallet.com',
  avatar: 'https://picsum.photos/200/200',
  pin: '1234',
  password: 'password123'
};

// Converted generic values to realistic INR values
export const MOCK_CARDS: Card[] = [
  {
    id: 'c_1',
    last4: '4242',
    expiry: '12/26',
    type: 'visa',
    balance: 45000.50,
    color: 'from-blue-600 to-blue-800'
  },
  {
    id: 'c_2',
    last4: '8831',
    expiry: '09/25',
    type: 'mastercard',
    balance: 12400.00,
    color: 'from-purple-600 to-purple-800'
  }
];

export const PAYMENT_SOURCES: PaymentSource[] = [
  {
    id: 'src_wallet',
    type: 'WALLET',
    name: 'Nova Balance',
    detail: 'Available',
    balance: 25000.00
  },
  {
    id: 'c_1',
    type: 'CARD',
    name: 'Visa Platinum',
    detail: '**** 4242',
    balance: 45000.50
  },
  {
    id: 'c_2',
    type: 'CARD',
    name: 'Mastercard Gold',
    detail: '**** 8831',
    balance: 12400.00
  },
  {
    id: 'src_bank',
    type: 'BANK',
    name: 'HDFC Bank',
    detail: '**** 9921',
    balance: 150000.00
  }
];

export const POPULAR_MERCHANTS: Merchant[] = [
  { id: 'm_1', name: 'Starbucks', category: 'Food & Drink', logo: '☕' },
  { id: 'm_2', name: 'Uber', category: 'Transport', logo: '🚗' },
  { id: 'm_3', name: 'Apple Store', category: 'Electronics', logo: '🍎' },
  { id: 'm_4', name: 'Zomato', category: 'Food Delivery', logo: '🍱' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 't_1',
    date: '2023-10-25',
    amount: 8500.00,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.SHOPPING,
    description: 'Nike Store',
    merchant: 'Nike'
  },
  {
    id: 't_2',
    date: '2023-10-24',
    amount: 450.00,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.FOOD,
    description: 'Starbucks Coffee',
    merchant: 'Starbucks'
  },
  {
    id: 't_3',
    date: '2023-10-22',
    amount: 125000.00,
    type: TransactionType.INCOME,
    category: TransactionCategory.SALARY,
    description: 'Monthly Salary',
    merchant: 'Tech Corp Inc.'
  },
  {
    id: 't_4',
    date: '2023-10-20',
    amount: 350.00,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.TRANSPORT,
    description: 'Uber Ride',
    merchant: 'Uber'
  },
  {
    id: 't_5',
    date: '2023-10-19',
    amount: 2000.00,
    type: TransactionType.TRANSFER,
    category: TransactionCategory.TRANSFER,
    description: 'Transfer to Sarah',
    recipient: 'Sarah Jones'
  },
    {
    id: 't_6',
    date: '2023-10-18',
    amount: 1200.00,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.UTILITIES,
    description: 'Electric Bill',
    merchant: 'City Power'
  },
  {
    id: 't_7',
    date: '2023-10-15',
    amount: 800.00,
    type: TransactionType.EXPENSE,
    category: TransactionCategory.ENTERTAINMENT,
    description: 'Cinema Tickets',
    merchant: 'PVR Cinemas'
  }
];

export const MOCK_STOCKS: Stock[] = [
  { 
    id: 's_1', 
    symbol: 'NIFTY50', 
    name: 'Nifty 50', 
    price: 22145.65, 
    change: 120.50, 
    changePercent: 0.55, 
    isUp: true,
    details: { open: 22010.00, high: 22180.50, low: 22005.10, marketCap: 'N/A', peRatio: 22.5, volume: '12.5M' }
  },
  { 
    id: 's_2', 
    symbol: 'SENSEX', 
    name: 'BSE Sensex', 
    price: 73050.40, 
    change: -150.20, 
    changePercent: -0.21, 
    isUp: false,
    details: { open: 73210.00, high: 73300.20, low: 72950.50, marketCap: 'N/A', peRatio: 24.1, volume: '8.2M' }
  },
  { 
    id: 's_3', 
    symbol: 'RELIANCE', 
    name: 'Reliance Ind.', 
    price: 2950.00, 
    change: 45.00, 
    changePercent: 1.55, 
    isUp: true,
    details: { open: 2910.00, high: 2965.00, low: 2905.00, marketCap: '19.8T', peRatio: 28.5, volume: '5.6M' }
  },
  { 
    id: 's_4', 
    symbol: 'TCS', 
    name: 'Tata Consultancy', 
    price: 4120.10, 
    change: -12.50, 
    changePercent: -0.30, 
    isUp: false,
    details: { open: 4135.00, high: 4150.00, low: 4105.50, marketCap: '14.5T', peRatio: 31.2, volume: '2.1M' }
  },
  { 
    id: 's_5', 
    symbol: 'HDFCBANK', 
    name: 'HDFC Bank', 
    price: 1450.75, 
    change: 10.25, 
    changePercent: 0.71, 
    isUp: true,
    details: { open: 1442.00, high: 1455.00, low: 1438.00, marketCap: '11.2T', peRatio: 18.9, volume: '15.4M' }
  },
  { 
    id: 's_6', 
    symbol: 'INFY', 
    name: 'Infosys', 
    price: 1680.00, 
    change: 25.00, 
    changePercent: 1.51, 
    isUp: true,
    details: { open: 1658.00, high: 1685.00, low: 1655.00, marketCap: '6.8T', peRatio: 25.4, volume: '4.8M' }
  },
];

export const NAV_ITEMS = [
  { id: 'DASHBOARD', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'TRANSACTIONS', label: 'Transactions', icon: 'List' },
  { id: 'TRANSFER', label: 'Payments', icon: 'Send' },
  { id: 'STOCKS', label: 'Stocks', icon: 'TrendingUp' },
  { id: 'ADVISOR', label: 'AI Advisor', icon: 'Sparkles' },
  { id: 'SETTINGS', label: 'Settings', icon: 'Settings' },
];

export const APP_TRANSLATIONS: Record<Language, any> = {
  EN: {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    payments: 'Payments',
    stocks: 'Stocks',
    advisor: 'AI Advisor',
    settings: 'Settings',
    balance: 'Total Balance',
    income: 'Income',
    expense: 'Expenses',
    recent_trx: 'Recent Transactions',
    view_details: 'Click for details',
    send_friend: 'Send to Friend',
    pay_merchant: 'Pay Merchant',
    pay_bill: 'Pay Bills',
    scan_qr: 'Scan QR',
    payment_source: 'Payment Source',
    download_invoice: 'Download Invoice',
    close: 'Close',
    statement: 'Account Statement',
    search: 'Search...',
    all: 'All',
    in: 'In',
    out: 'Out',
    pay: 'Pay',
    cancel: 'Cancel',
    confirm: 'Confirm'
  },
  HI: {
    dashboard: 'डैशबोर्ड',
    transactions: 'लेनदेन',
    payments: 'भुगतान',
    stocks: 'शेयर बाज़ार',
    advisor: 'एआई सलाहकार',
    settings: 'सेटिंग्स',
    balance: 'कुल शेष',
    income: 'आय',
    expense: 'खर्च',
    recent_trx: 'हाल के लेनदेन',
    view_details: 'विवरण देखें',
    send_friend: 'मित्र को भेजें',
    pay_merchant: 'मर्चेंट भुगतान',
    pay_bill: 'बिल भुगतान',
    scan_qr: 'QR स्कैन करें',
    payment_source: 'भुगतान स्रोत',
    download_invoice: 'चालान डाउनलोड',
    close: 'बंद करें',
    statement: 'खाता विवरण',
    search: 'खोजें...',
    all: 'सभी',
    in: 'आवक',
    out: 'जावक',
    pay: 'भुगतान करें',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें'
  },
  ES: {
    dashboard: 'Tablero',
    transactions: 'Transacciones',
    payments: 'Pagos',
    stocks: 'Acciones',
    advisor: 'Asesor IA',
    settings: 'Ajustes',
    balance: 'Saldo Total',
    income: 'Ingresos',
    expense: 'Gastos',
    recent_trx: 'Transacciones Recientes',
    view_details: 'Ver detalles',
    send_friend: 'Enviar a Amigo',
    pay_merchant: 'Pagar a Comerciante',
    pay_bill: 'Pagar Facturas',
    scan_qr: 'Escanear QR',
    payment_source: 'Fuente de Pago',
    download_invoice: 'Descargar Factura',
    close: 'Cerrar',
    statement: 'Estado de Cuenta',
    search: 'Buscar...',
    all: 'Todos',
    in: 'Entrada',
    out: 'Salida',
    pay: 'Pagar',
    cancel: 'Cancelar',
    confirm: 'Confirmar'
  },
  FR: {
    dashboard: 'Tableau de bord',
    transactions: 'Transactions',
    payments: 'Paiements',
    stocks: 'Bourse',
    advisor: 'Conseiller IA',
    settings: 'Paramètres',
    balance: 'Solde Total',
    income: 'Revenus',
    expense: 'Dépenses',
    recent_trx: 'Transactions Récentes',
    view_details: 'Voir détails',
    send_friend: 'Envoyer à un ami',
    pay_merchant: 'Payer Commerçant',
    pay_bill: 'Payer Factures',
    scan_qr: 'Scanner QR',
    payment_source: 'Source de paiement',
    download_invoice: 'Télécharger Facture',
    close: 'Fermer',
    statement: 'Relevé de compte',
    search: 'Rechercher...',
    all: 'Tout',
    in: 'Entrée',
    out: 'Sortie',
    pay: 'Payer',
    cancel: 'Annuler',
    confirm: 'Confirmer'
  },
  TA: {
    dashboard: 'டாஷ்போர்டு',
    transactions: 'பரிவர்த்தனைகள்',
    payments: 'கட்டணங்கள்',
    stocks: 'பங்குச் சந்தை',
    advisor: 'AI ஆலோசகர்',
    settings: 'அமைப்புகள்',
    balance: 'மொத்த இருப்பு',
    income: 'வருமானம்',
    expense: 'செலவுகள்',
    recent_trx: 'சமீபத்திய பரிவர்த்தனைகள்',
    view_details: 'விவரங்களை பார்க்க',
    send_friend: 'நண்பருக்கு அனுப்பவும்',
    pay_merchant: 'வணிகருக்கு செலுத்தவும்',
    pay_bill: 'பில் செலுத்தவும்',
    scan_qr: 'QR ஸ்கேன்',
    payment_source: 'கட்டண ஆதாரம்',
    download_invoice: 'விலைப்பட்டியலைப் பதிவிறக்கவும்',
    close: 'மூடு',
    statement: 'கணக்கு அறிக்கை',
    search: 'தேடு...',
    all: 'அனைத்தும்',
    in: 'உள்',
    out: 'வெளி',
    pay: 'செலுத்தவும்',
    cancel: 'ரத்துசெய்',
    confirm: 'உறுதிசெய்'
  }
};
