import { HttpErrorResponse } from '@angular/common/http';

/** Le backend renvoie {message: "..."} (404/409) ou {champ: "message"} (400). */
export function extraireMessage(err: HttpErrorResponse): string {
  if (err.status === 0) return 'Impossible de joindre le serveur.';
  const corps = err.error;
  if (corps?.message) return corps.message;
  if (corps && typeof corps === 'object') return Object.values(corps).join(' · ');
  return 'Une erreur est survenue.';
}