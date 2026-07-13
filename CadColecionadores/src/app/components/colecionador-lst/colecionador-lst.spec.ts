import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColecionadorLst } from './colecionador-lst';

describe('ColecionadorLst', () => {
  let component: ColecionadorLst;
  let fixture: ComponentFixture<ColecionadorLst>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColecionadorLst],
    }).compileComponents();

    fixture = TestBed.createComponent(ColecionadorLst);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
