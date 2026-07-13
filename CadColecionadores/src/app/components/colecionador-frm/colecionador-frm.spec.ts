import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColecionadorFrm } from './colecionador-frm';

describe('ColecionadorFrm', () => {
  let component: ColecionadorFrm;
  let fixture: ComponentFixture<ColecionadorFrm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColecionadorFrm],
    }).compileComponents();

    fixture = TestBed.createComponent(ColecionadorFrm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
