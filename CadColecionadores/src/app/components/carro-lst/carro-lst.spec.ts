import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarroLst } from './carro-lst';

describe('CarroLst', () => {
  let component: CarroLst;
  let fixture: ComponentFixture<CarroLst>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarroLst],
    }).compileComponents();

    fixture = TestBed.createComponent(CarroLst);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
