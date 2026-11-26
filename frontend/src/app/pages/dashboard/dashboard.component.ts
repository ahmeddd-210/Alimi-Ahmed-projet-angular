import { Component, computed, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdherentService } from '../../services/adherent.service';
import { AbonnementService } from '../../services/abonnement.service';
import { CoursService } from '../../services/cours.service';
import { ReservationService } from '../../services/reservation.service';
import { StatCardComponent } from '../../shared/stat-card/stat-card.component';
import { calculerJoursRestants } from '../../shared/utils/jours';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink, StatCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private adherentService = inject(AdherentService);
  private abonnementService = inject(AbonnementService);
  private coursService = inject(CoursService);
  private reservationService = inject(ReservationService);

  aujourdhui = new Date();

  // ---------- Adhérents ----------
  private durees = computed(
    () => new Map(this.abonnementService.abonnements().map((a) => [a.id!, a.dureeMois] as [number, number]))
  );

  /** Chaque adhérent enrichi de ses jours restants (null = sans abonnement) */
  private adherentsAvecJours = computed(() =>
    this.adherentService.adherents().map((a) => ({
      ...a,
      jours: a.abonnementId
        ? calculerJoursRestants(a.dateInscription, this.durees().get(a.abonnementId) ?? null)
        : null
    }))
  );

  totalAdherents = this.adherentService.total;

  actifs = computed(() => this.adherentsAvecJours().filter((a) => a.jours !== null && a.jours >= 0).length);
  expires = computed(() => this.adherentsAvecJours().filter((a) => a.jours !== null && a.jours < 0).length);
  sansAbonnement = computed(() => this.adherentsAvecJours().filter((a) => a.jours === null).length);

  /** Adhérents dont l'abonnement se termine dans les 7 jours, les plus urgents d'abord */
  aRelancer = computed(() =>
    this.adherentsAvecJours()
      .filter((a) => a.jours !== null && a.jours >= 0 && a.jours <= 7)
      .sort((a, b) => a.jours! - b.jours!)
  );

  // ---------- Cours ----------
  private coursAVenir = computed(() =>
    this.coursService.cours()
      .filter((c) => new Date(c.dateHeure).getTime() > Date.now())
      .sort((a, b) => a.dateHeure.localeCompare(b.dateHeure))
  );

  nbCoursAVenir = computed(() => this.coursAVenir().length);
  prochainsCours = computed(() => this.coursAVenir().slice(0, 5));


  nbplaces = computed(() => this.coursAVenir().reduce((s, c) => s + c.capaciteMax, 0));
/** Pourcentage de places réservées sur l'ensemble des cours à venir */
  tauxRemplissage = computed(() => {
    const cours = this.coursAVenir();
    const capacite = cours.reduce((s, c) => s + (c.capaciteMax || 0), 0);
    if (!capacite) return 0;

    // On récupère les IDs des cours à venir
    const idsCoursAVenir = new Set(cours.map((c) => c.id));

    // On compte les réservations confirmées qui concernent ces cours à venir
    const reservees = this.reservationService.reservations()
      .filter((r) => r.statut === 'CONFIRMEE' && idsCoursAVenir.has(r.coursId))
      .length;

    return Math.round((reservees / capacite) * 100);
  });

  // ---------- Réservations ----------
  reservationsConfirmees = this.reservationService.confirmees;

  // ---------- Répartition par abonnement ----------
  repartition = computed(() => {
    const adherents = this.adherentService.adherents();
    const max = Math.max(1, adherents.length);
    return this.abonnementService.abonnements().map((a) => {
      const nb = adherents.filter((x) => x.abonnementId === a.id).length;
      return { nom: a.nom, nb, pourcentage: Math.round((nb / max) * 100) };
    });
  });

  ngOnInit(): void {
    this.adherentService.loadAll();
    this.abonnementService.loadAll();
    this.coursService.loadAll();
    this.reservationService.loadAll();
  }
}