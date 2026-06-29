import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { BalanceStore } from '../services/balance-store.service';

export const agentGuard: CanActivateFn = () => {
  const store = inject(BalanceStore);
  const router = inject(Router);
  if (store.currentPhone() && store.currentRole() === 'AGENT') {
    return true;
  }
  return router.createUrlTree(['/login']);
};