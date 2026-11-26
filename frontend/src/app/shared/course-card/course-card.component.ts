import { Component, computed, EventEmitter, input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cours } from '../../models/cours.model';

@Component({
  selector: 'app-course-card',
  imports: [DatePipe, RouterLink],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css'
})
export class CourseCardComponent {
  cours = input.required<Cours>();

  @Output() supprimer = new EventEmitter<Cours>();

  complet = computed(() => this.cours().placesRestantes === 0);
  passe = computed(() => new Date(this.cours().dateHeure).getTime() < Date.now());
  remplissage = computed(() => {
    const c = this.cours();
    return c.capaciteMax ? Math.round((c.placesReservees / c.capaciteMax) * 100) : 0;
  });
}