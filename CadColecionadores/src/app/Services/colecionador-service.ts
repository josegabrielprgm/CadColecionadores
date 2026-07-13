import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Colecionador } from '../models/Colecionador';

@Injectable({
  providedIn: 'root',
})
export class ColecionadorService {
  private http = inject(HttpClient);

  private url = "/api/colecionador";

  create(colecionador: Colecionador) {

    colecionador.cpf = colecionador.cpf.replace(/\D/g, '');
    colecionador.telefone = colecionador.telefone.replace(/\D/g, '');

    return this.http.post<Colecionador>(
      this.url, colecionador
    )
  }

  update(colecionador: Colecionador) {

    colecionador.cpf = colecionador.cpf.replace(/\D/g, '');
    colecionador.telefone = colecionador.telefone.replace(/\D/g, '');

    return this.http.put<Colecionador>(this.url, colecionador);
  }

  delete(cpf: string) {
    cpf = cpf.replace(/\D/g, '');
    return this.http.delete<Colecionador>(`${this.url}/${cpf}`);
  }

  pesquisar(cpf: string, nome: string) {
    cpf = cpf.replace(/\D/g, '');

    return this.http.get<Colecionador[]>(`${this.url}/buscar?nome=${nome}&cpf=${cpf}`);

  }

  listar() {
    return this.http.get<Colecionador[]>(this.url);
  }

}
