import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AbonnementListComponent } from './abonnement-list.component';
import { Abonnement } from '../../models/abonnement.model';
import { environment } from '../../../environments/environment';

describe('AbonnementListComponent', () => {
  let fixture: ComponentFixture<AbonnementListComponent>;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/abonnements`;

  const mensuel: Abonnement = { id: 1, nom: 'Mensuel', prix: 50, dureeMois: 1, description: 'Accès illimité' };
  const annuel: Abonnement = { id: 2, nom: 'Annuel', prix: 500, dureeMois: 12 };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbonnementListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(AbonnementListComponent);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  /** Lance le composant (ngOnInit), simule la réponse de l'API et met l'écran à jour */
  function afficher(data: Abonnement[]): HTMLElement {
    fixture.detectChanges();
    http.expectOne(url).flush(data);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('charge les abonnements au démarrage avec un GET', () => {
    fixture.detectChanges();

    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('affiche l\'état vide quand il n\'y a aucun abonnement', () => {
    const el = afficher([]);

    expect(el.querySelector('.empty')).toBeTruthy();
    expect(el.textContent).toContain('Aucun abonnement');
    expect(el.querySelectorAll('article.abo').length).toBe(0);
  });

  it('affiche une carte par abonnement', () => {
    const el = afficher([mensuel, annuel]);

    const cartes = el.querySelectorAll('article.abo');
    expect(cartes.length).toBe(2);
    expect(cartes[0].querySelector('h3')?.textContent).toContain('Mensuel');
    expect(cartes[1].querySelector('h3')?.textContent).toContain('Annuel');
    expect(el.querySelector('.empty')).toBeNull();
  });

  it('affiche le prix et la durée', () => {
    const el = afficher([mensuel]);
    const carte = el.querySelector('article.abo')!;

    expect(carte.querySelector('.prix')?.textContent).toContain('50');
    expect(carte.querySelector('.badge')?.textContent).toContain('1 mois');
  });

  it('affiche le nombre d\'abonnements dans l\'en-tête', () => {
    const el = afficher([mensuel, annuel]);

    expect(el.querySelector('.page-header p')?.textContent).toContain('2 formule(s)');
  });

  it('affiche un texte par défaut quand la description est absente', () => {
    const el = afficher([annuel]);

    expect(el.querySelector('.desc')?.textContent).toContain('Aucune description');
  });

  it('propose un lien de modification vers la bonne route', () => {
    const el = afficher([mensuel]);
    const lien = el.querySelector('article.abo a.btn-ghost') as HTMLAnchorElement;

    expect(lien.getAttribute('href')).toBe('/abonnements/1/modifier');
  });

  it('supprime un abonnement après confirmation', () => {
    const el = afficher([mensuel, annuel]);
    const confirmOriginal = window.confirm;
    window.confirm = () => true;

    (el.querySelector('article.abo .btn-danger') as HTMLButtonElement).click();

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
    fixture.detectChanges();

    window.confirm = confirmOriginal;
    expect(el.querySelectorAll('article.abo').length).toBe(1);
    expect(el.querySelector('h3')?.textContent).toContain('Annuel');
  });

  it('n\'envoie aucune requête si la suppression est refusée', () => {
    const el = afficher([mensuel]);
    const confirmOriginal = window.confirm;
    window.confirm = () => false;

    (el.querySelector('article.abo .btn-danger') as HTMLButtonElement).click();

    window.confirm = confirmOriginal;
    http.expectNone(`${url}/1`);
    expect(el.querySelectorAll('article.abo').length).toBe(1);
  });
});