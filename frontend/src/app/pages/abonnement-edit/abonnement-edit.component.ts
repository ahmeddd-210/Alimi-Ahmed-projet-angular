import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AbonnementService } from '../../services/abonnement.service';
import { Abonnement } from '../../models/abonnement.model';
import { AbonnementFormComponent } from '../../shared/abonnement-form/abonnement-form.component';

@Component({
  selector: 'app-abonnement-edit',
  imports: [AbonnementFormComponent],
  templateUrl: './abonnement-edit.component.html'
})
export class AbonnementEditComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(AbonnementService);

  id: number | null = null;
  abonnement = signal<Abonnement | null>(null);
  erreur = signal('');
  enCours = signal(false);

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id'); // paramètre de route
    if (idParam) {
      this.id = Number(idParam);
      this.service.getById(this.id).subscribe({
        next: (a) => this.abonnement.set(a),
        error: () => this.router.navigate(['/abonnements'])
      });
    }
  }

  sauvegarder(data: Abonnement): void {
    this.enCours.set(true);
    this.erreur.set(''); 

    const requete = this.id === null
      ? this.service.create(data)
      : this.service.update(this.id, data);

    requete.subscribe({
      next: () => this.retour(),
      error: (err) => {
        this.enCours.set(false);
        this.erreur.set(this.extraireMessage(err));
      }
    });
  }

  retour(): void {
    this.router.navigate(['/abonnements']);
  }

  // Le backend renvoie {message: "..."} (404/409) ou {champ: "message"} (400)
  private extraireMessage(err: any): string {
    if (err.status === 0) return 'Impossible de joindre le serveur.';
    const corps = err.error;
    if (corps?.message) return corps.message;
    if (corps && typeof corps === 'object') return Object.values(corps).join(' · ');
    return 'Une erreur est survenue.';
  }
}