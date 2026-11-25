import { Component, inject, OnInit } from '@angular/core';
import { AbonnementService } from '../../services/abonnement.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-abonnement-list',
  imports: [RouterLink],
  templateUrl: './abonnement-list.component.html',
  styleUrl: './abonnement-list.component.css'
})
export class AbonnementListComponent implements OnInit {
  private service = inject(AbonnementService);

  abonnements = this.service.abonnements;
  total = this.service.total;

  ngOnInit(): void {
    this.service.loadAll();
  }

  supprimer(id: number | undefined): void {
    if (id === undefined || !confirm('Supprimer cet abonnement ?')) return;
    this.service.delete(id);
  }
}