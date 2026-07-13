import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from "@angular/forms";
import { Router } from '@angular/router';
import { ColecionadorService } from '../../Services/colecionador-service';
import { Colecionador } from '../../models/Colecionador';
import { PrimeNGModules } from '../../shared/imports-primeNG';
import { ColecionadorFrm } from "../colecionador-frm/colecionador-frm";
import { DialogErrorLst } from '../../error/dialog-error-lst/dialog-error-lst';
@Component({
  selector: 'app-colecionador-lst',
  standalone: true,
  imports: [PrimeNGModules, ColecionadorFrm, FormsModule, DialogErrorLst],
  templateUrl: './colecionador-lst.html',
  styleUrl: './colecionador-lst.css',
})
export class ColecionadorLst {
  constructor(private router: Router, private service: ColecionadorService, private cdr: ChangeDetectorRef) { }
  erroLst: 'notFound' | 'outroErro' = 'notFound';
  error: boolean = false;
  modoModal: 'novo' | 'editar' = 'novo';
  modal: boolean = false;
  colecionadorSelecionado!: Colecionador;
  colecionadores: Colecionador[] = [];
  cpf: string = '';
  nome: string = '';

  carregarLista() {
    this.service.listar().subscribe({
      next: lista => {
        this.colecionadores = [...lista];

        setTimeout(() => {
          this.cdr.detectChanges();
        });
        console.log(this.colecionadores);
      }
    });
  }

  pesquisar() {
    this.cpf = this.cpf.replace(/\D/g, '');
    if (this.cpf === '' && this.nome === '') {
      this.carregarLista()
    } else {
      this.service.pesquisar(this.cpf, this.nome).subscribe({
        next: lista => {
          if (lista == null) {
            setTimeout(() => {
              this.cdr.detectChanges();
            })
            this.erroLst = 'notFound';
            this.error = true;
          } else {
            this.colecionadores = [...lista];
            setTimeout(() => {
              this.cdr.detectChanges();
            })
          }
        }
      });
    }
  }

  ngOnInit() {
    this.carregarLista();
  }

  goToHome() {
    this.router.navigate(['/'])
  }

  goToCarros() {
    this.router.navigate(['/carro']);
  }

  novoModal() {
    this.modoModal = 'novo';
    this.modal = true;
  }

  editarModal(colecionador: Colecionador) {
    this.modoModal = 'editar';
    this.modal = true;
    this.colecionadorSelecionado = colecionador;

  }

  fecharModal() {
    this.modal = false;
  }

  okError() {
    this.error = false;
  }

  formatarCpf(cpf: string): string {
    if (!cpf) return '';

    return cpf.replace(
      /^(\d{3})(\d{3})(\d{3})(\d{2})$/,
      '$1.$2.$3-$4'
    );
  }

  formatarTelefone(telefone: string): string {
    if (!telefone) return '';

    const tel = telefone.replace(/\D/g, '');

    if (tel.length === 11) {
      return tel.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    }

    if (tel.length === 10) {
      return tel.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
    }

    return telefone;
  }

}
