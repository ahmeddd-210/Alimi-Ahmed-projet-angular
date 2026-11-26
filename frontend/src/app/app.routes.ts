import { Routes } from '@angular/router';
import { AbonnementListComponent } from './pages/abonnement-list/abonnement-list.component';
import { AbonnementEditComponent } from './pages/abonnement-edit/abonnement-edit.component';
import { AdherentListComponent } from './pages/adherent-list/adherent-list.component';
import { AdherentEditComponent } from './pages/adherent-edit/adherent-edit.component';
import { CoursListComponent } from './pages/cours-list/cours-list.component';
import { CoursEditComponent } from './pages/cours-edit/cours-edit.component';
import { ReservationListComponent } from './pages/reservation-list/reservation-list.component';
import { ReservationCreateComponent } from './pages/reservation-create/reservation-create.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'adherents', component: AdherentListComponent },
  { path: 'adherents/nouveau', component: AdherentEditComponent },
  { path: 'adherents/:id/modifier', component: AdherentEditComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'abonnements', component: AbonnementListComponent },
  { path: 'abonnements/nouveau', component: AbonnementEditComponent },
  { path: 'abonnements/:id/modifier', component: AbonnementEditComponent },
  { path: 'cours', component: CoursListComponent },
  { path: 'cours/nouveau', component: CoursEditComponent },
  { path: 'cours/:id/modifier', component: CoursEditComponent },
  { path: 'reservations', component: ReservationListComponent },
  { path: 'reservations/nouveau', component: ReservationCreateComponent },
  { path: '**', redirectTo: 'dashboard' }
];