import { AbstractControl, ValidationErrors } from '@angular/forms';

/** La date/heure (format datetime-local) doit être postérieure à maintenant. */
export function dateFuture(control: AbstractControl): ValidationErrors | null {
  const valeur = control.value;
  if (!valeur) return null;
  return new Date(valeur).getTime() > Date.now() ? null : { dateFuture: true };
}