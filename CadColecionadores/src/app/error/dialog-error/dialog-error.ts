import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-dialog-error',
  standalone: true,
  imports: [],
  templateUrl: './dialog-error.html',
  styleUrl: './dialog-error.css',
})
export class DialogError {
  @Output() fechar = new EventEmitter<void>();
  @Input() erro: 'cadastrado' | 'invalido' | 'i' = 'i';

  fecharError(){
    this.fechar.emit();
  }

}
