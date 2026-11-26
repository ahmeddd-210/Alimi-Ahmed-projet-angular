import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  template: `
    <div class="card stat">
      <div class="icone" [class]="couleur()">{{ icone() }}</div>
      <div>
        <p class="valeur">{{ valeur() }}</p>
        <p class="libelle">{{ libelle() }}</p>
        @if (detail()) {
          <small>{{ detail() }}</small>
        }
      </div>
    </div>
  `,
  styles: `
    .stat { display: flex; align-items: center; gap: 16px; }
    .icone { display: grid; place-items: center; width: 52px; height: 52px;
             border-radius: 14px; font-size: 1.5rem; flex-shrink: 0; }
    .violet { background: var(--primary-soft); }
    .vert { background: var(--success-soft); }
    .orange { background: #fffbeb; }
    .rouge { background: var(--danger-soft); }
    p { margin: 0; }
    .valeur { font-size: 1.9rem; font-weight: 700; line-height: 1.1; }
    .libelle { color: var(--muted); font-weight: 500; font-size: 0.9rem; }
    small { color: var(--muted); font-size: 0.78rem; }
  `
})
export class StatCardComponent {
  icone = input.required<string>();
  libelle = input.required<string>();
  valeur = input.required<string | number>();
  detail = input<string>('');
  couleur = input<'violet' | 'vert' | 'orange' | 'rouge'>('violet');
}