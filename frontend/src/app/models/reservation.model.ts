export type StatutReservation = 'CONFIRMEE' | 'ANNULEE';

export interface Reservation {
  id: number;
  adherentId: number;
  adherentNom: string;
  coursId: number;
  coursTitre: string;
  coursDateHeure: string;
  dateReservation: string;
  statut: StatutReservation;
}

export interface ReservationRequest {
  adherentId: number;
  coursId: number;
}