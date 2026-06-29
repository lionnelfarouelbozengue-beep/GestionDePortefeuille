import { Injectable, signal } from '@angular/core';
import { WalletApiService } from '../services/wallet-api.service';

@Injectable({ providedIn: 'root' })
export class BalanceStore {
  readonly balance = signal<number>(0);
  readonly currentPhone = signal<string>('');
  readonly currentRole = signal<'CLIENT' | 'AGENT' | null>(null);

  constructor(private api: WalletApiService) {}

  setSession(phone: string, role: 'CLIENT' | 'AGENT') {
    this.currentPhone.set(phone);
    this.currentRole.set(role);
    if (role === 'CLIENT') this.refresh();
  }

  refresh() {
    const phone = this.currentPhone();
    if (phone) {
      this.api.getBalance(phone).subscribe(b => this.balance.set(b));
    }
  }

  clear() {
    this.balance.set(0);
    this.currentPhone.set('');
    this.currentRole.set(null);
  }
}