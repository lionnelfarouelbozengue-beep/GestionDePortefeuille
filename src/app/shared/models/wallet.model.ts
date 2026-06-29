export interface Wallet {
  id: number;
  phone: string;
  firstName: string;
  lastName: string;
  balance: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: number;
  type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER' | 'PAYMENT';
  amount: number;
  description: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  createdAt: Date;
  sourceWalletId?: number;
  destinationWalletId?: number;
}

export interface TransferDto {
  sourcePhone: string;
  destinationPhone: string;
  amount: number;
  description?: string;
}