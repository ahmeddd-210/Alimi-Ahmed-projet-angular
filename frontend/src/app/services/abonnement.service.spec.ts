import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AbonnementService } from './abonnement.service';
import { Abonnement } from '../models/abonnement.model';
import { environment } from '../../environments/environment';

describe('AbonnementService', () => {
  let service: AbonnementService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/abonnements`;

  const mensuel: Abonnement = { id: 1, nom: 'Mensuel', prix: 50, dureeMois: 1 };
  const annuel: Abonnement = { id: 2, nom: 'Annuel', prix: 500, dureeMois: 12 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(AbonnementService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  function chargerListe(): void {
    service.loadAll();
    http.expectOne(url).flush([mensuel, annuel]);
  }

  it('commence avec une liste vide', () => {
    expect(service.abonnements()).toEqual([]);
    expect(service.total()).toBe(0);
  });

  it('loadAll() envoie un GET et remplit le signal', () => {
    service.loadAll();

    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([mensuel, annuel]);

    expect(service.abonnements()).toEqual([mensuel, annuel]);
    expect(service.total()).toBe(2);
  });

  it('getById() appelle /abonnements/{id}', () => {
    let resultat: Abonnement | undefined;
    service.getById(1).subscribe((a) => (resultat = a));

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mensuel);

    expect(resultat).toEqual(mensuel);
  });

  it('create() envoie un POST et ajoute l\'abonnement au signal', () => {
    const data: Abonnement = { nom: 'Mensuel', prix: 50, dureeMois: 1 };
    service.create(data).subscribe();

    const req = http.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(data);
    req.flush(mensuel);

    expect(service.abonnements()).toEqual([mensuel]);
  });

  it('create() propage l\'erreur 400 sans modifier le signal', () => {
    let statut = 0;
    service.create({ nom: 'X', prix: -5, dureeMois: 1 })
      .subscribe({ error: (err) => (statut = err.status) });

    http.expectOne(url).flush(
      { prix: 'Le prix doit être positif' },
      { status: 400, statusText: 'Bad Request' }
    );

    expect(statut).toBe(400);
    expect(service.abonnements()).toEqual([]);
  });

  it('update() envoie un PUT et remplace l\'abonnement dans le signal', () => {
    chargerListe();

    service.update(1, { nom: 'Mensuel', prix: 60, dureeMois: 1 }).subscribe();

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush({ ...mensuel, prix: 60 });

    expect(service.abonnements()[0].prix).toBe(60);
    expect(service.abonnements().length).toBe(2);
  });

  it('delete() envoie un DELETE et retire l\'abonnement du signal', () => {
    chargerListe();

    service.delete(1);

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);

    expect(service.abonnements()).toEqual([annuel]);
    expect(service.total()).toBe(1);
  });

  it('delete() garde la liste intacte si l\'API répond 409', () => {
    chargerListe();

    const alertOriginal = window.alert;
    window.alert = () => {};

    service.delete(1);
    http.expectOne(`${url}/1`).flush(
      { message: 'Impossible de supprimer : des adhérents utilisent cet abonnement' },
      { status: 409, statusText: 'Conflict' }
    );

    window.alert = alertOriginal;
    expect(service.total()).toBe(2);
  });
});