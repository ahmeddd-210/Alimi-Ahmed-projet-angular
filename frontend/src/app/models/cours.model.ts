export type Niveau = 'DEBUTANT' | 'INTERMEDIAIRE' | 'AVANCE';

export interface Cours {
  id: number;
  titre: string;
  coach: string;
  salle?: string | null;
  dateHeure: string;          // "2030-06-15T18:00:00"
  dureeMinutes: number;
  capaciteMax: number;
  niveau?: Niveau | null;
  placesReservees: number;
  placesRestantes: number;
}

export interface CoursRequest {
  titre: string;
  coach: string;
  salle: string | null;
  dateHeure: string;
  dureeMinutes: number;
  capaciteMax: number;
  niveau: Niveau | null;
}