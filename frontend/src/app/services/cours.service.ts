import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cours, CoursRequest } from '../models/cours.model';

@Injectable({ providedIn: 'root' })
export class CoursService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/cours`;

  private _cours = signal<Cours[]>([]);
  readonly cours = this._cours.asReadonly();
  readonly total = computed(() => this._cours().length);

  loadAll(): void {
    this.http.get<Cours[]>(this.url).subscribe({
      next: (data) => this._cours.set(data),
      error: (err) => console.error('Erreur de chargement', err)
    });
  }

  getById(id: number): Observable<Cours> {
    return this.http.get<Cours>(`${this.url}/${id}`);
  }

  create(c: CoursRequest): Observable<Cours> {
    return this.http.post<Cours>(this.url, c).pipe(
      tap((created) => this._cours.update((list) => [...list, created]))
    );
  }

  update(id: number, c: CoursRequest): Observable<Cours> {
    return this.http.put<Cours>(`${this.url}/${id}`, c).pipe(
      tap((updated) => this._cours.update((list) => list.map((x) => (x.id === id ? updated : x))))
    );
  }

  delete(id: number): void {
    this.http.delete<void>(`${this.url}/${id}`).subscribe({
      next: () => this._cours.update((list) => list.filter((x) => x.id !== id)),
      error: (err) => alert(err.error?.message || 'Suppression impossible')
    });
  }
}