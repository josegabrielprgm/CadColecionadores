import { TableModule } from "primeng/table";
import { CarroFrm } from "../carro-frm/carro-frm";
import { CarroService } from '../../Services/carro-service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PrimeNGModules } from '../../shared/imports-primeNG';
import { Carro } from "../../models/Carro";
import { ChangeDetectorRef } from '@angular/core';
import { DialogErrorCarroLst } from "../../error/dialog-error-carro-lst/dialog-error-carro-lst";
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-carro-lst',
  imports: [TableModule, CarroFrm, PrimeNGModules, DialogErrorCarroLst, FormsModule],
  templateUrl: './carro-lst.html',
  styleUrl: './carro-lst.css',
})
export class CarroLst {
  constructor(private router: Router, private service: CarroService, private cdr: ChangeDetectorRef) { }
  erroLst: 'notFound' | 'outroErro' = 'notFound';
  error: boolean = false;
  modoModal: 'novo' | 'editar' = 'novo';
  modal: boolean = false;
  cpf: string = '';
  placa: string = '';
  carroSelecionado!: Carro;
  carros: Carro[] = [];

  carregarLista() {
    this.service.listar().subscribe({
      next: lista => {
        this.carros = [...lista];

        setTimeout(() => {
          this.cdr.detectChanges();
        });
        console.log(this.carros);
      }
    });
  }

  ngOnInit() {
    this.carregarLista();
  }

  novoModal() {
    this.modal = true;
    this.modoModal = 'novo';
  }


  editarModal(carro: Carro) {
    this.modoModal = 'editar';
    this.modal = true;
    this.carroSelecionado = carro;

  }

  fecharModal() {
    this.modal = false;
  }

  pesquisar() {
    this.cpf = this.cpf.replace(/\D/g, '');
    if (this.cpf === '' && this.placa === '') {
      this.carregarLista()
    } else {
      this.service.pesquisar(this.cpf, this.placa).subscribe({
        next: lista => {
          if (lista == null) {
            setTimeout(() => {
              this.cdr.detectChanges();
            })
            this.erroLst = 'notFound';
            this.error = true;
          } else {
            this.carros = [...lista];
            setTimeout(() => {
              this.cdr.detectChanges();
            })
          }
        }
      });
    }
  }

  okError() {
    this.error = false
  }

  goToHome() {
    this.router.navigate(['/']);
  }
  goToColecionadores() {
    this.router.navigate(['/colecionador'])
  }

  mascaraPlaca(event: Event) {
    const input = event.target as HTMLInputElement;

    let valor = input.value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');

    if (valor.length <= 7) {
      input.value = valor;
    }
  }

}
