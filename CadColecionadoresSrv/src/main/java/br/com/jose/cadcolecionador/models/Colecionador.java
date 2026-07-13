package br.com.jose.cadcolecionador.models;

import javax.persistence.Entity;
import javax.persistence.Id;

@Entity
public class Colecionador {

	@Id
	private String cpf;

	private String nome;
	private String telefone;
	private int idade;

	public Colecionador() {
	}

	public String getCpf() {
		return cpf;
	}

	public void setCpf(String cpf) {
		this.cpf = cpf;
	}

	public String getNome() {
		return nome;
	}

	public void setNome(String nome) {
		this.nome = nome;
	}

	public String getTelefone() {
		return telefone;
	}

	public void setTelefone(String telefone) {
		this.telefone = telefone;
	}

	public int getIdade() {
		return idade;
	}

	public void setIdade(int idade) {
		this.idade = idade;
	}

}