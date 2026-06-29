import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TransferDto {
  senderPhone: string;
  receiverPhone: string;
  amount: number;
  description?: string;
}

export interface WalletDto {
  id: string;
  phone: string;
  name: string;
  balance: number;
}

export interface DepositDto {
  amount: number;
}

@Injectable({ providedIn: 'root' })
export class WalletApiService {
  private readonly BASE = 'http://localhost:8080/api/wallets';

  constructor(private http: HttpClient) {}

  getWallets(page = 0, size = 10): Observable<any> {
    return this.http.get<any>(`${this.BASE}?page=${page}&size=${size}`);
  }

  createWallet(data: any): Observable<WalletDto> {
    return this.http.post<WalletDto>(this.BASE, data);
  }

  getWalletByPhone(phone: string): Observable<WalletDto> {
    return this.http.get<WalletDto>(`${this.BASE}/${phone}`);
  }

  getBalance(phone: string): Observable<number> {
    return this.http.get<number>(`${this.BASE}/${phone}/balance`);
  }

  getTransactions(phone: string, filters?: any): Observable<any[]> {
    return this.http.get<any[]>(`${this.BASE}/${phone}/transactions`);
  }

  deposit(id: string, payload: DepositDto): Observable<void> {
    return this.http.post<void>(`${this.BASE}/${id}/deposit`, payload);
  }

  withdraw(payload: any): Observable<void> {
    return this.http.post<void>(`${this.BASE}/withdraw`, payload);
  }

  transfer(payload: TransferDto): Observable<void> {
    return this.http.post<void>(`${this.BASE}/transfer`, payload);
  }

  payFactures(payload: any): Observable<void> {
    return this.http.post<void>(`${this.BASE}/pay-factures`, payload);
  }
}