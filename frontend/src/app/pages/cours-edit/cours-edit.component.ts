import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursService } from '../../services/cours.service';
import { Cours, CoursRequest } from '../../models/cours.model';
import { CoursFormComponent } from '../../shared/cours-form/cours-form.component';
import { extraireMessage } from '../../shared/utils/erreur-http';

@Component({
  selector: 'app-cours-edit',
  imports: [CoursFormComponent],
  templateUrl: './cours-edit.component.html'
})
export class CoursEditComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(CoursService);

  id: number | null = null;
  cours = signal<Cours | null>(null);
  erreur = signal('');
  enCours = signal(false);

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.service.getById(this.id).subscribe({
        next: (c) => this.cours.set(c),
        error: () => this.router.navigate(['/cours'])
      });
    }
  }

  sauvegarder(data: CoursRequest): void {
    this.enCours.set(true);
    this.erreur.set('');
    const requete = this.id === null ? this.service.create(data) : this.service.update(this.id, data);
    requete.subscribe({
      next: () => this.router.navigate(['/cours']),
      error: (err) => {
        this.enCours.set(false);
        this.erreur.set(extraireMessage(err));
      }
    });
  }

  retour(): void {
    this.router.navigate(['/cours']);
  }
}