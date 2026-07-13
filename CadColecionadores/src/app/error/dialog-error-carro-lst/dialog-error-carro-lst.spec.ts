import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogErrorCarroLst } from './dialog-error-carro-lst';

describe('DialogErrorCarroLst', () => {
  let component: DialogErrorCarroLst;
  let fixture: ComponentFixture<DialogErrorCarroLst>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogErrorCarroLst],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogErrorCarroLst);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
