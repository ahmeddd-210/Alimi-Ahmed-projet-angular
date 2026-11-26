import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdherentService } from '../../services/adherent.service';
import { AbonnementService } from '../../services/abonnement.service';
import { Adherent } from '../../models/adherent.model';
import { JoursRestantsPipe } from '../../shared/pipes/jours-restants.pipe';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge.component';

/** Un adhérent enrichi de la durée de son abonnement (nécessaire au pipe) */
type AdherentLigne = Adherent & { dureeMois: number | null };

@Component({
  selector: 'app-adherent-list',
  imports: [RouterLink, JoursRestantsPipe, StatusBadgeComponent],
  templateUrl: './adherent-list.component.html',
  styleUrl: './adherent-list.component.css'
})
export class AdherentListComponent implements OnInit {
  private adherentService = inject(AdherentService);
  private abonnementService = inject(AbonnementService);

  recherche = signal('');
  total = this.adherentService.total;

  // Recalculé automatiquement quand la recherche, les adhérents ou les abonnements changent
  lignes = computed<AdherentLigne[]>(() => {
    const q = this.recherche().trim().toLowerCase();
    const durees = new Map(
      this.abonnementService.abonnements().map((a) => [a.id!, a.dureeMois] as [number, number])
    );

    return this.adherentService.adherents()
      .filter((a) => !q || `${a.prenom} ${a.nom} ${a.email}`.toLowerCase().includes(q))
      .map((a) => ({
        ...a,
        dureeMois: a.abonnementId ? (durees.get(a.abonnementId) ?? null) : null
      }));
  });

  ngOnInit(): void {
    this.adherentService.loadAll();
    this.abonnementService.loadAll();
  }

  onRecherche(event: Event): void {
    this.recherche.set((event.target as HTMLInputElement).value);
  }

  supprimer(a: Adherent): void {
    if (!confirm(`Supprimer ${a.prenom} ${a.nom} ?`)) return;
    this.adherentService.delete(a.id);
  }
}