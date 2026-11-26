import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CoursService } from '../../services/cours.service';
import { Cours, Niveau } from '../../models/cours.model';
import { CourseCardComponent } from '../../shared/course-card/course-card.component';

@Component({
  selector: 'app-cours-list',
  imports: [RouterLink, CourseCardComponent],
  templateUrl: './cours-list.component.html',
  styleUrl: './cours-list.component.css'
})
export class CoursListComponent implements OnInit {
  private service = inject(CoursService);

  niveaux: Niveau[] = ['DEBUTANT', 'INTERMEDIAIRE', 'AVANCE'];
  filtreNiveau = signal<Niveau | null>(null);
  masquerPasses = signal(true);

  liste = computed(() => {
    const niveau = this.filtreNiveau();
    const maintenant = Date.now();
    return this.service.cours()
      .filter((c) => !niveau || c.niveau === niveau)
      .filter((c) => !this.masquerPasses() || new Date(c.dateHeure).getTime() >= maintenant)
      .sort((a, b) => a.dateHeure.localeCompare(b.dateHeure));
  });

  ngOnInit(): void {
    this.service.loadAll();
  }

  supprimer(c: Cours): void {
    if (confirm(`Supprimer le cours « ${c.titre} » ?`)) this.service.delete(c.id);
  }
}