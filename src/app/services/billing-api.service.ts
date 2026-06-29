import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Facture } from '../models/wallet.model';

@Injectable({ providedIn: 'root' })
export class BillingApiService {
  private readonly BASE = 'http://localhost:8080/api/external/factures';

  constructor(private http: HttpClient) {}

  getFactures(provider?: string): Observable<Facture[]> {
    const url = provider ? `${this.BASE}?provider=${provider}` : this.BASE;
    return this.http.get<Facture[]>(url);
  }

  getFacturesHistory(): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.BASE}/history`);
  }
}