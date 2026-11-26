import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Abonnement } from '../../models/abonnement.model';
import { Adherent, AdherentRequest } from '../../models/adherent.model';
import { ageMinimum } from '../validators/adherent.validators';

@Component({
  selector: 'app-adherent-form',
  imports: [ReactiveFormsModule],
  templateUrl: './adherent-form.component.html',
  styleUrl: './adherent-form.component.css'
})
export class AdherentFormComponent implements OnChanges {
  private fb = inject(FormBuilder);

  @Input() adherent: Adherent | null = null;
  @Input() abonnements: Abonnement[] = [];
  @Input() erreur = '';
  @Input() enCours = false;

  @Output() enregistrer = new EventEmitter<AdherentRequest>();
  @Output() annuler = new EventEmitter<void>();

  form = this.fb.group({
    nom: ['', [Validators.required, Validators.maxLength(100)]],
    prenom: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    telephone: ['', [Validators.pattern(/^\d{8}$/)]],
    dateNaissance: [null as string | null, [ageMinimum(16)]],
    abonnementId: [null as number | null]
  });

  get nom() { return this.form.controls.nom; }
  get prenom() { return this.form.controls.prenom; }
  get email() { return this.form.controls.email; }
  get telephone() { return this.form.controls.telephone; }
  get dateNaissance() { return this.form.controls.dateNaissance; }

  ngOnChanges(changes: SimpleChanges): void {
    // On ne remplit le formulaire que quand l'adhérent change (mode modification)
    if (changes['adherent'] && this.adherent) {
      this.form.patchValue(this.adherent);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.enregistrer.emit({
      nom: v.nom!,
      prenom: v.prenom!,
      email: v.email!,
      telephone: v.telephone || null,       // '' devient null
      dateNaissance: v.dateNaissance || null,
      abonnementId: v.abonnementId
    });
  }
}