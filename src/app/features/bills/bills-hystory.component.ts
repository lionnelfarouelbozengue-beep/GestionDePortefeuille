import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BillingApiService } from '../../services/billing-api.service';
import { Facture } from '../../models/wallet.model';
import { XofPipe } from '../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-bills-history',
  standalone: true,
  imports: [CommonModule, XofPipe],
  template: `
    <div class="page">
      <h2>Historique des paiements</h2>

      <p *ngIf="loading">Chargement...</p>

      <ng-container *ngIf="!loading">
        <table>
          <thead>
            <tr>
              <th>Fournisseur</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Statut</th>
            </tr>
          </thead>

          <tbody>
            <tr *ngFor="let f of history; trackBy: trackById">
              <td>{{ f.provider }}</td>
              <td>{{ f.amount | xof }}</td>
              <td>{{ f.dueDate | date:'dd/MM/yyyy' }}</td>
              <td><span class="badge paid">Payée</span></td>
            </tr>
          </tbody>
        </table>
      </ng-container>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; }
    table { width: 100%; border-collapse: collapse; }
    th {
      background: #f8fafc;
      padding: .75rem;
      text-align: left;
      border-bottom: 2px solid #e2e8f0;
    }
    td {
      padding: .75rem;
      border-bottom: 1px solid #f1f5f9;
    }
    .badge {
      padding: .25rem .75rem;
      border-radius: 999px;
      font-size: .8rem;
      font-weight: 600;
    }
    .paid {
      background: #dcfce7;
      color: #16a34a;
    }
  `]
})
export class BillsHistoryComponent implements OnInit {
  private billing = inject(BillingApiService);

  history: Facture[] = [];
  loading = true;

  ngOnInit() {
    this.billing.getFacturesHistory().subscribe({
      next: data => {
        this.history = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  trackById(index: number, item: Facture) {
    return item.id;
  }
}