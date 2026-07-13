import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogErrorLst } from './dialog-error-lst';

describe('DialogErrorLst', () => {
  let component: DialogErrorLst;
  let fixture: ComponentFixture<DialogErrorLst>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogErrorLst],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogErrorLst);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
