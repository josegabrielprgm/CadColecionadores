import { Component, EventEmitter, Input, Output } from '@angular/core';
@Component({
  selector: 'app-dialog-error-carro',
  imports: [],
  templateUrl: './dialog-error-carro.html',
  styleUrl: './dialog-error-carro.css',
})
export class DialogErrorCarro {
  @Output() fechar = new EventEmitter<void>();
  @Input() erro: 'cadastrado' | 'invalido' | 'i' = 'i';

  fecharError() {
    this.fechar.emit();
  }

}

