import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbonnementEditComponent } from './abonnement-edit.component';

describe('AbonnementEditComponent', () => {
  let component: AbonnementEditComponent;
  let fixture: ComponentFixture<AbonnementEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbonnementEditComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AbonnementEditComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
