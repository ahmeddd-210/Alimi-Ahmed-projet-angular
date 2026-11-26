import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cours, CoursRequest, Niveau } from '../../models/cours.model';
import { dateFuture } from '../validators/cours.validators';

@Component({
  selector: 'app-cours-form',
  imports: [ReactiveFormsModule],
  templateUrl: './cours-form.component.html',
  styleUrl: './cours-form.component.css'
})
export class CoursFormComponent implements OnChanges {
  private fb = inject(FormBuilder);

  @Input() cours: Cours | null = null;
  @Input() erreur = '';
  @Input() enCours = false;

  @Output() enregistrer = new EventEmitter<CoursRequest>();
  @Output() annuler = new EventEmitter<void>();

  niveaux: Niveau[] = ['DEBUTANT', 'INTERMEDIAIRE', 'AVANCE'];

  form = this.fb.group({
    titre: ['', [Validators.required, Validators.maxLength(100)]],
    coach: ['', [Validators.required, Validators.maxLength(100)]],
    salle: ['', [Validators.maxLength(50)]],
    dateHeure: ['', [Validators.required, dateFuture]],
    dureeMinutes: [60, [Validators.required, Validators.min(15), Validators.max(240)]],
    capaciteMax: [20, [Validators.required, Validators.min(1)]],
    niveau: [null as Niveau | null]
  });

  get titre() { return this.form.controls.titre; }
  get coach() { return this.form.controls.coach; }
  get dateHeure() { return this.form.controls.dateHeure; }
  get dureeMinutes() { return this.form.controls.dureeMinutes; }
  get capaciteMax() { return this.form.controls.capaciteMax; }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cours'] && this.cours) {
      this.form.patchValue({
        ...this.cours,
        dateHeure: this.cours.dateHeure.substring(0, 16) // "2030-06-15T18:00"
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.enregistrer.emit({
      titre: v.titre!,
      coach: v.coach!,
      salle: v.salle || null,
      dateHeure: v.dateHeure!.length === 16 ? v.dateHeure + ':00' : v.dateHeure!,
      dureeMinutes: Number(v.dureeMinutes),
      capaciteMax: Number(v.capaciteMax),
      niveau: v.niveau
    });
  }
}