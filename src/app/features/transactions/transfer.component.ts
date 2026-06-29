import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletApiService } from '../../services/wallet-api.service';
import { BalanceStore } from '../../core/services/balance.store';
import { XofPipe } from '../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, XofPipe],
  template: `
    <h2>Historique des transactions</h2>

    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Montant</th>
          <th>Description</th>
        </tr>
      </thead>

      <tbody>
        <tr *ngFor="let tx of transactions; trackBy: trackById">
          <td>{{ tx.date | date:'short' }}</td>
          <td>{{ tx.type }}</td>
          <td>{{ tx.amount | xof }}</td>
          <td>{{ tx.description }}</td>
        </tr>
      </tbody>
    </table>
  `
})
export class TransactionsComponent implements OnInit {
  private api = inject(WalletApiService);
  private store = inject(BalanceStore);

  transactions: any[] = [];

  ngOnInit() {
    this.api.getTransactions(this.store.currentPhone()).subscribe(data => {
      this.transactions = data;
    });
  }

  trackById(index: number, tx: any) {
    return tx.id;
  }
}