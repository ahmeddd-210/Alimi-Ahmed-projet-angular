import { Pipe, PipeTransform } from '@angular/core';
import { calculerJoursRestants } from '../utils/jours';

@Pipe({ name: 'joursRestants' })
export class JoursRestantsPipe implements PipeTransform {
  transform(dateInscription: string | null | undefined, dureeMois: number | null | undefined): number | null {
    return calculerJoursRestants(dateInscription, dureeMois);
  }
}