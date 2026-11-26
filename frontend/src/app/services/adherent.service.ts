import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Adherent, AdherentRequest } from '../models/adherent.model';

@Injectable({ providedIn: 'root' })
export class AdherentService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/adherents`;

  private _adherents = signal<Adherent[]>([]);
  readonly adherents = this._adherents.asReadonly();
  readonly total = computed(() => this._adherents().length);

  loadAll(): void {
    this.http.get<Adherent[]>(this.url).subscribe({
      next: (data) => this._adherents.set(data),
      error: (err) => console.error('Erreur de chargement', err)
    });
  }

  getById(id: number): Observable<Adherent> {
    return this.http.get<Adherent>(`${this.url}/${id}`);
  }

  create(a: AdherentRequest): Observable<Adherent> {
    return this.http.post<Adherent>(this.url, a).pipe(
      tap((created) => this._adherents.update((list) => [...list, created]))
    );
  }

  update(id: number, a: AdherentRequest): Observable<Adherent> {
    return this.http.put<Adherent>(`${this.url}/${id}`, a).pipe(
      tap((updated) =>
        this._adherents.update((list) => list.map((x) => (x.id === id ? updated : x)))
      )
    );
  }

  delete(id: number): void {
    this.http.delete<void>(`${this.url}/${id}`).subscribe({
      next: () => this._adherents.update((list) => list.filter((x) => x.id !== id)),
      error: (err) => alert(err.error?.message || 'Suppression impossible')
    });
  }
}