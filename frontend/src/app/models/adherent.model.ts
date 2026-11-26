export interface Adherent { /*AdherentResponse*/
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string | null;
  dateNaissance?: string | null;
  dateInscription: string;
  abonnementId?: number | null;
  abonnementNom?: string | null;
}

export interface AdherentRequest {
  nom: string;
  prenom: string;
  email: string;
  telephone: string | null;
  dateNaissance: string | null;
  abonnementId: number | null;
}