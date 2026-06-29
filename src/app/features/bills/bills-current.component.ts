import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BillingApiService } from '../../services/billing-api.service';
import { WalletApiService } from '../../services/wallet-api.service';
import { BalanceStore } from '../../core/services/balance.store';
import { ToastService } from '../../shared/components/toast/toast.service';
import { Facture } from '../../models/wallet.model';
import { XofPipe } from '../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-bills-current',
  standalone: true,
  imports: [CommonModule, XofPipe],
  template: `
    <div class="page">
      <h2>Factures du mois</h2>

      <select (change)="filterByProvider($event)">
        <option value="">Tous les fournisseurs</option>
        <option value="WOYAFAL">WOYAFAL</option>
        <option value="ISM">ISM</option>
      </select>

      <p *ngIf="loading">Chargement...</p>

      <ng-container *ngIf="!loading">
        <div class="bills-list">

          <div
            class="bill-item"
            *ngFor="let bill of bills; trackBy: trackById"
            [class.selected]="isSelected(bill)"
          >
            <input
              type="checkbox"
              (change)="toggleBill(bill)"
              [checked]="isSelected(bill)"
            />

            <div class="bill-info">
              <span class="provider">{{ bill.provider }}</span>
              <span class="amount">{{ bill.amount | xof }}</span>
            </div>
          </div>

        </div>

        <div class="footer">
          <span>{{ selected.length }} sélectionnée(s)</span>

          <button
            (click)="paySelected()"
            [disabled]="selected.length === 0 || paying"
          >
            {{ paying ? 'Paiement...' : 'Payer la sélection' }}
          </button>
        </div>
      </ng-container>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 600px; margin: 0 auto; }
    select {
      padding: .5rem;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      margin-bottom: 1rem;
    }
    .bill-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      margin-bottom: .5rem;
    }
    .bill-item.selected {
      border-color: #4f46e5;
      background: #eef2ff;
    }
    .bill-info {
      display: flex;
      justify-content: space-between;
      flex: 1;
    }
    .provider { font-weight: 600; }
    .amount { color: #ef4444; }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1rem;
    }
    button {
      padding: .75rem 1.5rem;
      background: #4f46e5;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }
    button:disabled {
      background: #a5b4fc;
    }
  `]
})
export class BillsCurrentComponent implements OnInit {
  private billing = inject(BillingApiService);
  private wallet = inject(WalletApiService);
  private store = inject(BalanceStore);
  private toast = inject(ToastService);

  bills: Facture[] = [];
  selected: Facture[] = [];
  loading = true;
  paying = false;

  ngOnInit() {
    this.load();
  }

  load(provider?: string) {
    this.loading = true;
    this.billing.getFactures(provider).subscribe({
      next: data => {
        this.bills = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  filterByProvider(event: Event) {
    const val = (event.target as HTMLSelectElement).value;
    this.selected = [];
    this.load(val || undefined);
  }

  isSelected(bill: Facture): boolean {
    return this.selected.some(b => b.id === bill.id);
  }

  toggleBill(bill: Facture) {
    if (this.isSelected(bill)) {
      this.selected = this.selected.filter(b => b.id !== bill.id);
    } else {
      this.selected.push(bill);
    }
  }

  paySelected() {
    this.paying = true;

    this.wallet.payFactures({
      phone: this.store.currentPhone(),
      bills: this.selected
    }).subscribe({
      next: () => {
        this.toast.success('Factures payées avec succès !');
        this.store.refresh();
        this.selected = [];
        this.load();
        this.paying = false;
      },
      error: () => {
        this.paying = false;
      }
    });
  }

  trackById(index: number, bill: Facture) {
    return bill.id;
  }
}