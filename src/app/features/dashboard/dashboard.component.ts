import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BalanceStore } from '../../core/services/balance.store';
import { XofPipe } from '../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, XofPipe],
  template: `
    <div class="dashboard">
      <div class="balance-card">
        <p>Solde actuel</p>
        <h2>{{ balanceStore.balance() | xof }}</h2>
      </div>
      <div class="shortcuts">
        <a routerLink="/transfer" class="shortcut-btn">💸 Transfert</a>
        <a routerLink="/bills/current" class="shortcut-btn">🧾 Factures</a>
        <a routerLink="/transactions" class="shortcut-btn">📋 Historique</a>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 2rem; }
    .balance-card {
      background: #4f46e5; color: white; border-radius: 16px;
      padding: 2rem; margin-bottom: 2rem; text-align: center;
    }
    .balance-card p { margin: 0; opacity: .8; }
    .balance-card h2 { margin: .5rem 0 0; font-size: 2rem; }
    .shortcuts { display: flex; gap: 1rem; flex-wrap: wrap; }
    .shortcut-btn {
      flex: 1; min-width: 120px; padding: 1.25rem;
      background: white; border-radius: 12px; text-align: center;
      text-decoration: none; color: #1e293b; font-weight: 500;
      box-shadow: 0 2px 8px rgba(0,0,0,.08);
    }
  `]
})
export class DashboardComponent implements OnInit {
  balanceStore = inject(BalanceStore);
  ngOnInit() { this.balanceStore.refresh(); }
}