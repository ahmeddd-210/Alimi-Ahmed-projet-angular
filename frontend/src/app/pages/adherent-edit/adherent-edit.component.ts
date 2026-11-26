import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdherentService } from '../../services/adherent.service';
import { AbonnementService } from '../../services/abonnement.service';
import { Adherent, AdherentRequest } from '../../models/adherent.model';
import { AdherentFormComponent } from '../../shared/adherent-form/adherent-form.component';
import { extraireMessage } from '../../shared/utils/erreur-http';

@Component({
  selector: 'app-adherent-edit',
  imports: [AdherentFormComponent],
  templateUrl: './adherent-edit.component.html'
})
export class AdherentEditComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private adherentService = inject(AdherentService);
  private abonnementService = inject(AbonnementService);

  id: number | null = null;
  adherent = signal<Adherent | null>(null);
  abonnements = this.abonnementService.abonnements;
  erreur = signal('');
  enCours = signal(false);

  ngOnInit(): void {
    this.abonnementService.loadAll(); // pour remplir le menu déroulant

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.adherentService.getById(this.id).subscribe({
        next: (a) => this.adherent.set(a),
        error: () => this.router.navigate(['/adherents'])
      });
    }
  }

  sauvegarder(data: AdherentRequest): void {
    this.enCours.set(true);
    this.erreur.set('');

    const requete = this.id === null
      ? this.adherentService.create(data)
      : this.adherentService.update(this.id, data);

    requete.subscribe({
      next: () => this.retour(),
      error: (err) => {
        this.enCours.set(false);
        this.erreur.set(extraireMessage(err));
      }
    });
  }

  retour(): void {
    this.router.navigate(['/adherents']);
  }
}