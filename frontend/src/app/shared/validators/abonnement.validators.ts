import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Refuse tout nom contenant un chiffre. */
export const sansChiffres: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valeur: string = control.value ?? '';
  return /\d/.test(valeur) ? { chiffres: true } : null;
};

/** Refuse un nombre qui n'est pas un multiple de `pas` (ex. 0.5). */
export function multipleDe(pas: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = control.value;
    if (valeur === null || valeur === '') return null; // "required" s'en charge
    const quotient = Math.round((Number(valeur) / pas) * 1e6) / 1e6;
    return Number.isInteger(quotient) ? null : { multiple: { pas } };
  };
}