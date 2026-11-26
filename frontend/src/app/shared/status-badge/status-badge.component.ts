import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  template: `<span class="badge" [class]="classe">{{ libelle }}</span>`
})
export class StatusBadgeComponent {
  /** Jours restants de l'abonnement (null = pas d'abonnement) */
  @Input() jours: number | null = null;

  get libelle(): string {
    if (this.jours === null) return 'Sans abonnement';
    if (this.jours < 0) return 'Expiré';
    if (this.jours <= 7) return 'Expire bientôt';
    return 'Actif';
  }

  get classe(): string {
    if (this.jours === null) return 'badge-muted';
    if (this.jours < 0) return 'badge-danger';
    if (this.jours <= 7) return 'badge-warn';
    return 'badge-success';
  }
}