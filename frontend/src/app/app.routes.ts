import { Routes } from '@angular/router';
import { AbonnementListComponent } from './pages/abonnement-list/abonnement-list.component';
import { AbonnementEditComponent } from './pages/abonnement-edit/abonnement-edit.component';

export const routes: Routes = [
  { path: '', redirectTo: 'abonnements', pathMatch: 'full' },
  { path: 'abonnements', component: AbonnementListComponent },
  { path: 'abonnements/nouveau', component: AbonnementEditComponent },
  { path: 'abonnements/:id/modifier', component: AbonnementEditComponent },
  { path: '**', redirectTo: 'abonnements' }
];