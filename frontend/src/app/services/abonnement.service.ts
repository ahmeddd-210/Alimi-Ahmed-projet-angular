import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable,tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Abonnement } from '../models/abonnement.model';

@Injectable({ providedIn: 'root' })
export class AbonnementService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/abonnements`;

  // État : un signal privé modifiable, exposé en lecture seule
  private _abonnements = signal<Abonnement[]>([]);
  readonly abonnements = this._abonnements.asReadonly();
  readonly total = computed(() => this._abonnements().length);

  loadAll(): void {
    this.http.get<Abonnement[]>(this.url).subscribe({
      next: (data) => this._abonnements.set(data),
      error: (err) => console.error('Erreur de chargement', err)
    });
  }

  getById(id: number): Observable<Abonnement> {
    return this.http.get<Abonnement>(`${this.url}/${id}`);
  }

  create(a: Abonnement): Observable<Abonnement> {
    return this.http.post<Abonnement>(this.url, a).pipe(
      tap((created) => this._abonnements.update((list) => [...list, created]))
    );
  }

  update(id: number, a: Abonnement): Observable<Abonnement> {
    return this.http.put<Abonnement>(`${this.url}/${id}`, a).pipe(
      tap((updated) =>
        this._abonnements.update((list) => list.map((x) => (x.id === id ? updated : x)))
      )
    );
  }

  delete(id: number): void {
    this.http.delete<void>(`${this.url}/${id}`).subscribe({
      next: () => this._abonnements.update((list) => list.filter((x) => x.id !== id)),
      error: (err) => alert(err.error?.message || 'Impossible de supprimer cet abonnement (utilisé par un adhérent)')
    });
  }
}