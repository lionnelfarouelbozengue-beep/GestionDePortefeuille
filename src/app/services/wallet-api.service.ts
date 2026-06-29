import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Wallet,
  Transaction,
  TransferDto,
  DepositDto,
  WithdrawDto,
  PayFacturesDto,
  CreateWalletDto,
  PageResponse
} from '../models/wallet.model';

@Injectable({ providedIn: 'root' })
export class WalletApiService {
  private readonly BASE = 'http://localhost:8080/api/wallets';

  constructor(private http: HttpClient) {}

  getWallets(page = 0, size = 10): Observable<PageResponse<Wallet>> {
    return this.http.get<PageResponse<Wallet>>(`${this.BASE}?page=${page}&size=${size}`);
  }

  createWallet(data: CreateWalletDto): Observable<Wallet> {
    return this.http.post<Wallet>(this.BASE, data);
  }

  getWalletByPhone(phone: string): Observable<Wallet> {
    return this.http.get<Wallet>(`${this.BASE}/${phone}`);
  }

  getBalance(phone: string): Observable<number> {
    return this.http.get<number>(`${this.BASE}/${phone}/balance`);
  }

  getTransactions(phone: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.BASE}/${phone}/transactions`);
  }

  deposit(id: string, payload: DepositDto): Observable<void> {
    return this.http.post<void>(`${this.BASE}/${id}/deposit`, payload);
  }

  withdraw(payload: WithdrawDto): Observable<void> {
    return this.http.post<void>(`${this.BASE}/withdraw`, payload);
  }

  transfer(payload: TransferDto): Observable<void> {
    return this.http.post<void>(`${this.BASE}/transfer`, payload);
  }

  payFactures(payload: PayFacturesDto): Observable<void> {
    return this.http.post<void>(`${this.BASE}/pay-factures`, payload);
  }
}