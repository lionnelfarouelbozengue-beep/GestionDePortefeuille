import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WalletApiService } from '../../services/wallet-api.service';
import { Wallet } from '../../models/wallet.model';
import { XofPipe } from '../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-wallets-list',
  standalone: true,
  imports: [CommonModule, RouterLink, XofPipe],
  template: `
    <div class="page">

      <div class="header">
        <h2>Portefeuilles</h2>
        <a routerLink="/admin/wallets/create" class="btn-primary">
          + Nouveau
        </a>
      </div>

      <p *ngIf="loading">Chargement...</p>

      <ng-container *ngIf="!loading">

        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Téléphone</th>
              <th>Solde</th>
            </tr>
          </thead>

          <tbody>
            <tr *ngFor="let w of wallets; trackBy: trackById">
              <td>{{ w.name }}</td>
              <td>{{ w.phone }}</td>
              <td>{{ w.balance | xof }}</td>
            </tr>
          </tbody>
        </table>

        <div class="pagination">
          <button (click)="prev()" [disabled]="page === 0">
            ‹ Précédent
          </button>

          <span>Page {{ page + 1 }} / {{ totalPages }}</span>

          <button (click)="next()" [disabled]="page >= totalPages - 1">
            Suivant ›
          </button>
        </div>

      </ng-container>

    </div>
  `,
  styles: [`
    .page { padding: 2rem; }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    .btn-primary {
      padding: .6rem 1.2rem;
      background: #4f46e5;
      color: white;
      border-radius: 8px;
      text-decoration: none;
      font-size: .9rem;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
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
    .pagination {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-top: 1rem;
      justify-content: center;
    }
    button {
      padding: .5rem 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      cursor: pointer;
    }
    button:disabled {
      opacity: .4;
      cursor: not-allowed;
    }
  `]
})
export class WalletsListComponent implements OnInit {
  private api = inject(WalletApiService);

  wallets: Wallet[] = [];
  page = 0;
  totalPages = 1;
  loading = true;

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;

    this.api.getWallets(this.page).subscribe({
      next: res => {
        this.wallets = res.content;
        this.totalPages = res.totalPages;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  prev() {
    if (this.page > 0) {
      this.page--;
      this.load();
    }
  }

  next() {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.load();
    }
  }

  trackById(index: number, w: Wallet) {
    return w.id;
  }
}