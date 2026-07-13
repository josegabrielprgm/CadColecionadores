import { ChangeDetectorRef, Component } from '@angular/core';
import { Output, Input, EventEmitter } from '@angular/core';
import { FormGroup, Validators, ReactiveFormsModule, FormControl, FormsModule } from '@angular/forms';
import { InputMaskDirective } from "primeng/inputmask";
import { CarroService } from '../../Services/carro-service';
import { Carro } from '../../models/Carro';
import { DialogErrorCarro } from "../../error/dialog-error-carro/dialog-error-carro";
@Component({
  selector: 'app-carro-frm',
  imports: [ReactiveFormsModule, InputMaskDirective, DialogErrorCarro],
  templateUrl: './carro-frm.html',
  styleUrl: './carro-frm.css',
})
export class CarroFrm {

  fecharError() {
    this.error = false;
  }

  @Output() salvou = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();
  @Input() carro!: Carro;
  @Input() modo: 'novo' | 'editar' = 'novo';
  erro: 'cadastrado' | 'invalido' = 'cadastrado';
  error: boolean = false;
  controle: boolean = true;


  constructor(private service: CarroService, private cd: ChangeDetectorRef) { }

  carroFrm = new FormGroup({
    id: new FormControl<number | null>(null),
    cpf: new FormControl('', [Validators.required, Validators.minLength(11), Validators.maxLength(14)]),
    apelido: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(150)]),
    anoFab: new FormControl('', [Validators.required, Validators.min(1900), Validators.max(2027)]),
    placa: new FormControl('', [Validators.required])
  })

  fecharModal() {
    this.close.emit();
  }

  ngOnInit() {
    if (this.modo === 'novo') {
      this.controle = false
    } else {
      this.carroFrm.patchValue({
        id: this.carro.id,
        cpf: this.formatarCpf(this.carro.cpf),
        apelido: this.carro.apelido,
        anoFab: this.carro.anoFab.toString(),
        placa: this.formatarPlaca(this.carro.placa)
      });
      this.controle = true;
    }
  }
  novo() {
    this.carroFrm.reset();
    this.controle = false;
    this.modo = 'novo';
  }

  alterar() {
    this.controle = false;
    this.modo = 'editar';
  }

  salvar() {

    if (this.modo === 'novo') {
      if (this.carroFrm.valid) {
        console.log('cheguei aq');

        const carro = this.carroFrm.value;

        this.service.create(carro as unknown as Carro)
          .subscribe({
            next: (resposta) => {
              console.log(resposta);

              if (resposta != null) {
                this.fecharModal();
                this.salvou.emit();

              } else {
                this.erro = 'cadastrado';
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

      if (this.carroFrm.valid) {
        console.log(this.carroFrm.value);


        const carro = this.carroFrm.value;

        this.service.update(carro as unknown as Carro).subscribe({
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
      console.log('cheguei aq');

      this.carroFrm.patchValue({
        id: this.carro.id,
        cpf: this.formatarCpf(this.carro.cpf as string),
        apelido: this.carro.apelido,
        anoFab: this.carro.anoFab?.toString(),
        placa: this.formatarPlaca(this.carro.placa as string)
      })
      this.controle = true;
    }
  }

  excluir() {

    const id = this.carroFrm.value.id;

    this.service.delete(id as number).subscribe({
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
  mascaraPlaca(event: Event) {
    const input = event.target as HTMLInputElement;

    let valor = input.value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');

    if (valor.length <= 7) {
      input.value = valor;
    }
  }

  formatarCpf(cpf: string): string {
    return cpf.replace(
      /(\d{3})(\d{3})(\d{3})(\d{2})/,
      '$1.$2.$3-$4'
    );
  }

  formatarPlaca(placa: string): string {
    if (!placa) {
      return '';
    }

    placa = placa.replace(/[^A-Za-z0-9]/g, '').toUpperCase();

    if (placa.length === 7) {
      return placa.substring(0, 3) + '-' + placa.substring(3);
    }

    return placa;
  }
}
