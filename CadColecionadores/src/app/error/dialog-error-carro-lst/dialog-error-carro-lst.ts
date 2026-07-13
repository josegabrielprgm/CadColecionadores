import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-dialog-error-carro-lst',
  imports: [],
  templateUrl: './dialog-error-carro-lst.html',
  styleUrl: './dialog-error-carro-lst.css',
})
export class DialogErrorCarroLst {
  @Input() erroLst: 'notFound' | 'outroErro' = 'notFound';
  @Output() fechar = new EventEmitter<void>();
  fecharError() {
    this.fechar.emit();
  }
}
