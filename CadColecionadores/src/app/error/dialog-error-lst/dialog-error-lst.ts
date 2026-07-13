import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-dialog-error-lst',
  imports: [],
  templateUrl: './dialog-error-lst.html',
  styleUrl: './dialog-error-lst.css',
})
export class DialogErrorLst {
  @Input() erroLst: 'notFound' | 'outroErro' = 'notFound';
  @Output() fechar = new EventEmitter<void>();
  fecharError() {
    this.fechar.emit();
  }
}
