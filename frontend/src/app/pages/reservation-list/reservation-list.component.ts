import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdherentService } from '../../services/adherent.service';
import { ReservationService } from '../../services/reservation.service';
import { Reservation, StatutReservation } from '../../models/reservation.model';

@Component({
  selector: 'app-reservation-list',
  imports: [RouterLink, DatePipe],
  templateUrl: './reservation-list.component.html',
  styleUrl: './reservation-list.component.css'
})
export class ReservationListComponent implements OnInit {
  private service = inject(ReservationService);
  private adherentService = inject(AdherentService);

  adherents = this.adherentService.adherents;
  confirmees = this.service.confirmees;

  filtreAdherent = signal<number | null>(null);
  filtreStatut = signal<StatutReservation | null>(null);

  liste = computed(() =>
    this.service.reservations()
      .filter((r) => this.filtreAdherent() === null || r.adherentId === this.filtreAdherent())
      .filter((r) => this.filtreStatut() === null || r.statut === this.filtreStatut())
      .sort((a, b) => b.dateReservation.localeCompare(a.dateReservation)) // plus récentes d'abord
  );

  ngOnInit(): void {
    this.service.loadAll();
    this.adherentService.loadAll();
  }

  onAdherent(event: Event): void {
    const valeur = (event.target as HTMLSelectElement).value;
    this.filtreAdherent.set(valeur ? Number(valeur) : null);
  }

  annuler(r: Reservation): void {
    if (confirm(`Annuler la réservation de ${r.adherentNom} pour « ${r.coursTitre} » ?`)) {
      this.service.cancel(r.id);
    }
  }

  supprimer(r: Reservation): void {
    if (confirm('Supprimer définitivement cette réservation ?')) {
      this.service.delete(r.id);
    }
  }
}