import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Carro } from '../models/Carro';
import { Colecionador } from '../models/Colecionador';

@Injectable({
  providedIn: 'root',
})
export class CarroService {
  private http = inject(HttpClient);

  private url = "/api/carro";

  create(carro: Carro) {

    carro.cpf = carro.cpf.replace(/\D/g, '');
    carro.placa = carro.placa.replace(/[^A-Za-z0-9]/g, '');

    return this.http.post<Carro>(
      this.url, carro
    )
  }

  update(carro: Carro) {

    carro.cpf = carro.cpf.replace(/\D/g, '');
    carro.placa = carro.placa.replace(/[^A-Za-z0-9]/g, '').toUpperCase();

    return this.http.put<Carro>(this.url, carro);
  }

  delete(id: number) {

    return this.http.delete<Colecionador>(`${this.url}/${id}`);
  }

  pesquisar(cpf: string, placa: string) {
    console.log('cheguei aq');
    
    cpf = cpf.replace(/\D/g, '');
    placa = placa.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    return this.http.get<Carro[]>(`${this.url}/buscar?cpf=${cpf}&placa=${placa}`);

  }

  listar() {
    return this.http.get<Carro[]>(this.url);
  }

}
