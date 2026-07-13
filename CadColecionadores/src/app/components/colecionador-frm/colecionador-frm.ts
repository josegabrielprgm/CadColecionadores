import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { ColecionadorService } from '../../Services/colecionador-service';
import { DialogError } from "../../error/dialog-error/dialog-error";
import { Colecionador } from '../../models/Colecionador';
import { PrimeNGModules } from '../../shared/imports-primeNG';

@Component({
  selector: 'app-colecionador-frm',
  standalone: true,
  imports: [PrimeNGModules, ɵInternalFormsSharedModule, ReactiveFormsModule, DialogError],
  templateUrl: './colecionador-frm.html',
  styleUrl: './colecionador-frm.css',
})
export class ColecionadorFrm {
  @Output() close = new EventEmitter<void>();
  @Input() modo: 'novo' | 'editar' = 'novo';
  @Input() colecionador!: Colecionador;
  @Output() salvou = new EventEmitter<void>();
  erro: 'cadastrado' | 'invalido' = 'cadastrado';
  controle: boolean = true;
  error: boolean = false;

  constructor(private service: ColecionadorService, private cd: ChangeDetectorRef) { }

  colecionadorFrm = new FormGroup({
    cpf: new FormControl('', [Validators.required, Validators.minLength(11), Validators.maxLength(14)]),
    nome: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]),
    idade: new FormControl('', [Validators.required, Validators.min(18), Validators.max(120)]),
    telefone: new FormControl('', [Validators.required, Validators.minLength(9), Validators.maxLength(15)])
  })

  fecharModal() {
    this.close.emit();
  }

  ngOnInit() {
    if (this.modo === 'novo') {
      this.controle = false
    } else {
      this.colecionadorFrm.patchValue({
        cpf: this.formatarCpf(this.colecionador.cpf),
        nome: this.colecionador.nome,
        idade: this.colecionador.idade.toString(),
        telefone: this.formatarTelefone(this.colecionador.telefone)
      });
      this.controle = true;
    }
  }

  novo() {
    this.colecionadorFrm.reset();
    this.controle = false;
    this.modo = 'novo';
  }

  alterar() {
    this.controle = false;
    this.modo = 'editar';
  }

  salvar() {

    if (this.modo === 'novo') {
      if (this.colecionadorFrm.valid) {

        const colecionador = this.colecionadorFrm.value;

        this.service.create(colecionador as unknown as Colecionador)
          .subscribe({
            next: (resposta) => {
              console.log(resposta);

              if (resposta != null) {
                this.fecharModal();
                this.salvou.emit();

              } else {
                this.error = true;
                this.cd.detectChanges()
              }
            }
          });

      } else {
        this.erro = 'invalido';
        this.error = true;
      }

    } else {
      if (this.colecionadorFrm.valid) {

        const colecionador = this.colecionadorFrm.value;
        this.service.update(colecionador as unknown as Colecionador).subscribe({
          next: (resposta) => {
            console.log(resposta);
            this.salvou.emit();
          }
        });
        this.controle = true;
      } else {
        this.erro = 'invalido';
        this.error = true;
      }

    }
  }

  cancelar() {
    if (this.modo === 'novo') {
      this.fecharModal();
    } else {
      this.colecionadorFrm.patchValue({
        cpf: this.formatarCpf(this.colecionador.cpf),
        nome: this.colecionador.nome,
        idade: this.colecionador.idade.toString(),
        telefone: this.formatarTelefone(this.colecionador.telefone)
      });
      this.controle = true;
    }
  }

  exclui() {
    const cpf = this.colecionadorFrm.value.cpf;
    this.service.delete(cpf as string).subscribe({
      next: (resposta) => {
        setTimeout(() => {
          this.cd.detectChanges();
        })
        console.log(resposta);
        this.salvou.emit();
        this.fecharModal();
      }
    });

  }

  fecharError() {
    this.error = false;
  }

  formatarCpf(cpf: string): string {
    return cpf.replace(
      /(\d{3})(\d{3})(\d{3})(\d{2})/,
      '$1.$2.$3-$4'
    );
  }

  formatarTelefone(telefone: string): string {
    return telefone.replace(
      /(\d{2})(\d{5})(\d{4})/,
      '($1) $2-$3'
    );
  }

}
