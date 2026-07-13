import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarroFrm } from './carro-frm';

describe('CarroFrm', () => {
  let component: CarroFrm;
  let fixture: ComponentFixture<CarroFrm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarroFrm],
    }).compileComponents();

    fixture = TestBed.createComponent(CarroFrm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
