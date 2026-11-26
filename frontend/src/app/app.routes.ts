import { Routes } from '@angular/router';
import { AbonnementListComponent } from './pages/abonnement-list/abonnement-list.component';
import { AbonnementEditComponent } from './pages/abonnement-edit/abonnement-edit.component';
import { AdherentListComponent } from './pages/adherent-list/adherent-list.component';
import { AdherentEditComponent } from './pages/adherent-edit/adherent-edit.component';


export const routes: Routes = [
  { path: 'adherents', component: AdherentListComponent },
  { path: 'adherents/nouveau', component: AdherentEditComponent },
  { path: 'adherents/:id/modifier', component: AdherentEditComponent },
  { path: '', redirectTo: 'abonnements', pathMatch: 'full' },
  { path: 'abonnements', component: AbonnementListComponent },
  { path: 'abonnements/nouveau', component: AbonnementEditComponent },
  { path: 'abonnements/:id/modifier', component: AbonnementEditComponent },
  { path: '**', redirectTo: 'abonnements' }
];