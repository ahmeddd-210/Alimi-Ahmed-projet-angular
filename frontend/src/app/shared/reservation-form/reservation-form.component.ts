import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Adherent } from '../../models/adherent.model';
import { Cours } from '../../models/cours.model';
import { ReservationRequest } from '../../models/reservation.model';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './reservation-form.component.html',
  styleUrl: './reservation-form.component.css'
})
export class ReservationFormComponent implements OnChanges {
  private fb = inject(FormBuilder);

  @Input() adherents: Adherent[] = [];
  @Input() cours: Cours[] = [];
  @Input() coursIdInitial: number | null = null; // pré-sélection depuis le planning
  @Input() erreur = '';
  @Input() enCours = false;

  @Output() enregistrer = new EventEmitter<ReservationRequest>();
  @Output() annuler = new EventEmitter<void>();

  form = this.fb.group({
    adherentId: [null as number | null, [Validators.required]],
    coursId: [null as number | null, [Validators.required]]
  });

  get adherentId() { return this.form.controls.adherentId; }
  get coursId() { return this.form.controls.coursId; }

  /** Le cours actuellement choisi, pour afficher ses détails */
  get coursChoisi(): Cours | undefined {
    return this.cours.find((c) => c.id === this.form.controls.coursId.value);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['coursIdInitial'] && this.coursIdInitial !== null) {
      this.form.patchValue({ coursId: this.coursIdInitial });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.enregistrer.emit({ adherentId: v.adherentId!, coursId: v.coursId! });
  }
}