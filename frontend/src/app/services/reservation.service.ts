import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Reservation, ReservationRequest } from '../models/reservation.model';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/reservations`;

  private _reservations = signal<Reservation[]>([]);
  readonly reservations = this._reservations.asReadonly();
  readonly confirmees = computed(
    () => this._reservations().filter((r) => r.statut === 'CONFIRMEE').length
  );

  loadAll(): void {
    this.http.get<Reservation[]>(this.url).subscribe({
      next: (data) => this._reservations.set(data),
      error: (err) => console.error('Erreur de chargement', err)
    });
  }

  create(r: ReservationRequest): Observable<Reservation> {
    return this.http.post<Reservation>(this.url, r).pipe(
      tap((created) => this._reservations.update((list) => [...list, created]))
    );
  }

  /** Annule : la réservation reste dans la liste avec le statut ANNULEE. */
  cancel(id: number): void {
    this.http.put<Reservation>(`${this.url}/${id}/cancel`, {}).subscribe({
      next: (updated) =>
        this._reservations.update((list) => list.map((x) => (x.id === id ? updated : x))),
      error: (err) => alert(err.error?.message || 'Annulation impossible')
    });
  }

  delete(id: number): void {
    this.http.delete<void>(`${this.url}/${id}`).subscribe({
      next: () => this._reservations.update((list) => list.filter((x) => x.id !== id)),
      error: (err) => alert(err.error?.message || 'Suppression impossible')
    });
  }
}