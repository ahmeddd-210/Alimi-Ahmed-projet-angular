import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'joursRestants' })
export class JoursRestantsPipe implements PipeTransform {
  /**
   * @param dateInscription "2026-11-25" (format renvoyé par l'API)
   * @param dureeMois durée de l'abonnement
   * @returns nombre de jours restants (négatif si expiré), ou null s'il n'y a pas d'abonnement
   */
  transform(dateInscription: string | null | undefined, dureeMois: number | null | undefined): number | null {
    if (!dateInscription || !dureeMois) return null;

    // On construit les dates en heure locale pour éviter les décalages de fuseau horaire
    const [annee, mois, jour] = dateInscription.split('-').map(Number);
    const fin = new Date(annee, mois - 1 + dureeMois, jour);

    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);

    return Math.round((fin.getTime() - aujourdhui.getTime()) / 86_400_000);
  }
}