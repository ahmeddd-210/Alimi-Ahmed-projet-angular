import { Component, computed, EventEmitter, inject, input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cours } from '../../models/cours.model';
import { ReservationService } from '../../services/reservation.service';

@Component({
  selector: 'app-course-card',
  imports: [DatePipe, RouterLink],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css'
})
export class CourseCardComponent {
  cours = input.required<Cours>();
  private reservationService = inject(ReservationService);

  nbReservees = computed(() =>
  this.reservationService.reservations()
    .filter(r => r.coursId === this.cours().id && r.statut === 'CONFIRMEE')
    .length
  );
  
  @Output() supprimer = new EventEmitter<Cours>();

  complet = computed(() => this.cours().placesRestantes === 0);
  passe = computed(() => new Date(this.cours().dateHeure).getTime() < Date.now());
  remplissage = computed(() => {
    const c = this.cours();
    return c.capaciteMax ? Math.round((c.placesReservees / c.capaciteMax) * 100) : 0;
  });
}