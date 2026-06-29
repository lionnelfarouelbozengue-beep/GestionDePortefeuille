export interface Wallet {
  id: string;
  phone: string;
  name: string;
  balance: number;
  createdAt?: string;
}

export interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER' | 'PAYMENT';
  amount: number;
  description?: string;
  date: string;
  senderPhone?: string;
  receiverPhone?: string;
}

export interface Facture {
  id: string;
  provider: string;
  amount: number;
  dueDate: string;
  status: 'UNPAID' | 'PAID';
}

export interface TransferDto {
  senderPhone: string;
  receiverPhone: string;
  amount: number;
  description?: string;
}

export interface DepositDto {
  amount: number;
}

export interface WithdrawDto {
  phone: string;
  amount: number;
}

export interface PayFacturesDto {
  phone: string;
  bills: Facture[];
}

export interface CreateWalletDto {
  name: string;
  phone: string;
  email?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}