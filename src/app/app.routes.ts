import { Routes } from '@angular/router';
import { clientGuard } from './core/guards/client.guard';
import { agentGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    canActivate: [clientGuard],
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'transactions',
    canActivate: [clientGuard],
    loadComponent: () => import('./features/transactions/tra').then(m => m.TransactionsComponent)
  },
  {
    path: 'transfer',
    canActivate: [clientGuard],
    loadComponent: () => import('./features/transfer/transfer.component').then(m => m.TransferComponent)
  },
  {
    path: 'bills',
    canActivate: [clientGuard],
    children: [
      { path: '', redirectTo: 'current', pathMatch: 'full' },
      {
        path: 'current',
        loadComponent: () => import('./features/bills/bills-current.component').then(m => m.BillsCurrentComponent)
      },
      {
        path: 'history',
        loadComponent: () => import('./features/bills/bills-history.component').then(m => m.BillsHistoryComponent)
      }
    ]
  },
  {
    path: 'admin',
    canActivate: [agentGuard],
    children: [
      {
        path: 'wallets',
        loadComponent: () => import('./features/admin/wallets-list.component').then(m => m.WalletsListComponent)
      },
      {
        path: 'wallets/create',
        loadComponent: () => import('./features/admin/wallet-create.component').then(m => m.WalletCreateComponent)
      },
      {
        path: 'wallets/search',
        loadComponent: () => import('./features/admin/wallet-search.component').then(m => m.WalletSearchComponent)
      },
      {
        path: 'deposit',
        loadComponent: () => import('./features/admin/deposit.component').then(m => m.DepositComponent)
      },
      {
        path: 'withdraw',
        loadComponent: () => import('./features/admin/withdraw.component').then(m => m.WithdrawComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];