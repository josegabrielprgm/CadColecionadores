import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogErrorCarro } from './dialog-error-carro';

describe('DialogErrorCarro', () => {
  let component: DialogErrorCarro;
  let fixture: ComponentFixture<DialogErrorCarro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogErrorCarro],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogErrorCarro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
