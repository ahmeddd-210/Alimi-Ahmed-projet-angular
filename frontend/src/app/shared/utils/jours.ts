/**
 * Jours restants avant la fin d'un abonnement (négatif si expiré).
 * Retourne null s'il n'y a pas d'abonnement.
 */
export function calculerJoursRestants(
  dateInscription: string | null | undefined,
  dureeMois: number | null | undefined
): number | null {
  if (!dateInscription || !dureeMois) return null;

  // Dates construites en heure locale pour éviter le décalage UTC
  const [annee, mois, jour] = dateInscription.split('-').map(Number);
  const fin = new Date(annee, mois - 1 + dureeMois, jour);

  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);

  return Math.round((fin.getTime() - aujourdhui.getTime()) / 86_400_000);
}