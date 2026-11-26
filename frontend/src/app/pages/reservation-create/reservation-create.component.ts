import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdherentService } from '../../services/adherent.service';
import { CoursService } from '../../services/cours.service';
import { ReservationService } from '../../services/reservation.service';
import { ReservationRequest } from '../../models/reservation.model';
import { ReservationFormComponent } from '../../shared/reservation-form/reservation-form.component';
import { extraireMessage } from '../../shared/utils/erreur-http';

@Component({
  selector: 'app-reservation-create',
  imports: [ReservationFormComponent],
  templateUrl: './reservation-create.component.html'
})
export class ReservationCreateComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private adherentService = inject(AdherentService);
  private coursService = inject(CoursService);
  private reservationService = inject(ReservationService);

  adherents = this.adherentService.adherents;

  // Seuls les cours à venir sont proposés, triés par date
  coursAVenir = computed(() =>
    this.coursService.cours()
      .filter((c) => new Date(c.dateHeure).getTime() > Date.now())
      .sort((a, b) => a.dateHeure.localeCompare(b.dateHeure))
  );

  coursIdInitial: number | null = null;
  erreur = signal('');
  enCours = signal(false);

  ngOnInit(): void {
    this.adherentService.loadAll();
    this.coursService.loadAll();

    // /reservations/nouveau?coursId=3  (lien « Réserver » du planning)
    const param = this.route.snapshot.queryParamMap.get('coursId');
    this.coursIdInitial = param ? Number(param) : null;
  }

  sauvegarder(data: ReservationRequest): void {
    this.enCours.set(true);
    this.erreur.set('');

    this.reservationService.create(data).subscribe({
      next: () => this.router.navigate(['/reservations']),
      error: (err) => {
        this.enCours.set(false);
        this.erreur.set(extraireMessage(err)); // « Ce cours est complet », « déjà réservé »...
        this.coursService.loadAll();           // rafraîchit les places affichées
      }
    });
  }

  retour(): void {
    this.router.navigate(['/reservations']);
  }
}