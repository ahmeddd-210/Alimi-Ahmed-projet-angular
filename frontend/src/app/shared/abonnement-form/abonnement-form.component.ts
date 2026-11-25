import { Component, EventEmitter, inject, Input, OnChanges, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Abonnement } from '../../models/abonnement.model';
import { multipleDe, sansChiffres } from '../validators/abonnement.validators';

@Component({
  selector: 'app-abonnement-form',
  imports: [ReactiveFormsModule],
  templateUrl: './abonnement-form.component.html',
  styleUrl: './abonnement-form.component.css'
})
export class AbonnementFormComponent implements OnChanges {
  private fb = inject(FormBuilder);

  // Données qui ENTRENT dans le composant (parent -> enfant)
  @Input() abonnement: Abonnement | null = null;
  @Input() erreur = '';
  @Input() enCours = false;

  // Événements qui SORTENT du composant (enfant -> parent)
  @Output() enregistrer = new EventEmitter<Abonnement>();
  @Output() annuler = new EventEmitter<void>();

  form = this.fb.group({
    nom: ['', [Validators.required, Validators.maxLength(100), sansChiffres]],
    prix: [null as number | null, [Validators.required, Validators.min(0.5), multipleDe(0.5)]],
    dureeMois: [1, [Validators.required, Validators.min(1), Validators.max(36)]],
    description: ['', [Validators.maxLength(500)]]
  });

  get nom() { return this.form.controls.nom; }
  get prix() { return this.form.controls.prix; }
  get dureeMois() { return this.form.controls.dureeMois; }
  get description() { return this.form.controls.description; }

  ngOnChanges(): void {
    if (this.abonnement) {
      this.form.patchValue(this.abonnement);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // fait apparaître toutes les erreurs
      return;
    }
    this.enregistrer.emit(this.form.getRawValue() as Abonnement);
  }
}