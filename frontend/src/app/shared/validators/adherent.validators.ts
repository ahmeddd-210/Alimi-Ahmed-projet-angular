import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** La date de naissance doit correspondre à un âge d'au moins `ans` ans. */
export function ageMinimum(ans: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = control.value;
    if (!valeur) return null; // champ facultatif : "required" n'est pas appliqué

    const [annee, mois, jour] = String(valeur).split('-').map(Number);
    const naissance = new Date(annee, mois - 1, jour);

    const limite = new Date();
    limite.setFullYear(limite.getFullYear() - ans);

    return naissance <= limite ? null : { ageMinimum: { ans } };
  };
}