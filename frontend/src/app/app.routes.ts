import { Routes } from '@angular/router';
import { AbonnementListComponent } from './pages/abonnement-list/abonnement-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'abonnements', pathMatch: 'full' },
  { path: 'abonnements', component: AbonnementListComponent },
  { path: '**', redirectTo: 'abonnements' }
];